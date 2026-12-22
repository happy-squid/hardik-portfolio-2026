import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { RefObject } from 'react';
import { createPortal } from 'react-dom';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { MediaIcon } from './MediaIcon';
import { startVideo } from './videoPlayback';

interface ZoomableImageProps {
  src: string;
  alt: string;
  /** Optional caption rendered beneath the inline image. */
  caption?: string;
  /** Optional className forwarded to the inline trigger wrapper. */
  className?: string;
  /** Loads the image eagerly when true (e.g. above-the-fold media). */
  priority?: boolean;
  /** How the image fits its box. Defaults to 'contain' so diagrams aren't cropped. */
  objectFit?: 'contain' | 'cover';
  /**
   * Optional Tailwind max-height class for the inline image (e.g. 'max-h-[640px]').
   * Caps how tall a diagram renders in the page flow while object-contain keeps
   * it uncropped; full detail is still available via the zoom dialog.
   */
  maxHeightClass?: string;
  /**
   * Hint label shown over the image. Pass an explicit string to override,
   * or `false` to hide the hint entirely (e.g. on a subtle hero image).
   */
  zoomHint?: string | false;
}

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';

function subscribeFinePointer(update: () => void) {
  const pointer = window.matchMedia(FINE_POINTER_QUERY);
  pointer.addEventListener('change', update);
  return () => pointer.removeEventListener('change', update);
}

/** True on devices with a precise pointer (mouse/trackpad) that supports hover. */
function useIsFinePointer(): boolean {
  return useSyncExternalStore(subscribeFinePointer, () => window.matchMedia(FINE_POINTER_QUERY).matches, () => false);
}

/**
 * ZoomableImage renders an image inline and opens it in an accessible,
 * map-like zoom dialog powered by react-zoom-pan-pinch. The dialog supports
 * pinch-to-zoom and pan on touch, wheel/trackpad zoom on desktop, double-tap
 * to zoom, Escape / close button / backdrop tap to dismiss, and locks
 * background scrolling while open. Images use object-fit: contain so detailed
 * diagrams are never cropped.
 */
export function ZoomableImage({
  src,
  alt,
  caption,
  className,
  priority = false,
  objectFit = 'contain',
  maxHeightClass,
  zoomHint,
}: ZoomableImageProps) {
  const [open, setOpen] = useState(false);
  const isFinePointer = useIsFinePointer();
  const triggerRef = useRef<HTMLButtonElement>(null);

  const fitClass = objectFit === 'cover' ? 'object-cover' : 'object-contain';
  const showHint = zoomHint !== false;
  const hintLabel =
    typeof zoomHint === 'string'
      ? zoomHint
      : isFinePointer
        ? 'Click to zoom'
        : 'Tap to zoom';

  function handleClose() {
    setOpen(false);
    // Return focus to the trigger for keyboard users.
    triggerRef.current?.focus();
  }

  return (
    <figure className={['m-0', className ?? ''].join(' ')}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Zoom image: ${alt}`}
        aria-haspopup="dialog"
        className="group relative block w-full cursor-zoom-in overflow-hidden rounded-lg bg-neutral-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111]"
      >
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding={priority ? 'auto' : 'async'}
          className={['mx-auto h-auto w-full', fitClass, maxHeightClass ?? ''].join(' ')}
        />
        {showHint && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white"
          >
            {hintLabel}
          </span>
        )}
      </button>

      {caption && (
        <figcaption className="mt-2 text-sm text-neutral-500">
          {caption}
        </figcaption>
      )}

      {open && <ZoomDialog src={src} alt={alt} onClose={handleClose} />}
    </figure>
  );
}

interface ZoomDialogProps {
  src: string;
  alt: string;
  onClose: () => void;
  showControls?: boolean;
  article?: { title: string; href: string };
  video?: { poster: string; hasAudio: boolean; playerRef: RefObject<HTMLVideoElement | null>; onSoundChange: (enabled: boolean) => void };
  navigation?: { index: number; total: number; onStep: (direction: -1 | 1) => void };
}

/** Movement (px) above which a pointer interaction counts as a pan, not a tap. */
const TAP_THRESHOLD = 8;

export function ZoomDialog({ src, alt, onClose, showControls = false, article, video, navigation }: ZoomDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const pointerDown = useRef<{ x: number; y: number } | null>(null);
  const pinchStart = useRef(0);
  const pinchDismiss = useRef(false);
  const touchDistance = ({ touches: [first, second] }: TouchEvent) => first && second
    ? Math.hypot(first.clientX - second.clientX, first.clientY - second.clientY) : 0;
  const step = navigation?.onStep;
  const previous = Boolean(navigation && navigation.index > 0);
  const next = Boolean(navigation && navigation.index < navigation.total - 1);

  // Lock background scroll while the dialog is open; restore on close.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Escape closes; focus stays inside the modal until it closes.
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (step && !e.altKey && !e.ctrlKey && !e.metaKey) {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          if (e.key === 'ArrowLeft' && previous) step(-1);
          if (e.key === 'ArrowRight' && next) step(1);
          return;
        }
      }
      if (e.key !== 'Tab') return;

      const focusable = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      );
      if (focusable.length === 0) {
        e.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (!dialogRef.current?.contains(active)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [next, onClose, previous, step]);

  // Close on backdrop tap, but ignore taps that were actually a pan gesture
  // or that landed on the image itself (so panning/double-tap-zoom still work).
  function handlePointerDown(e: React.PointerEvent) {
    pointerDown.current = { x: e.clientX, y: e.clientY };
  }
  function dragDistance(e: React.MouseEvent) {
    const start = pointerDown.current;
    return start ? Math.hypot(e.clientX - start.x, e.clientY - start.y) : 0;
  }
  function handleClick(e: React.MouseEvent) {
    const clickedMedia = (e.target as Element).closest('img, video, button, a');
    if (!clickedMedia && dragDistance(e) < TAP_THRESHOLD) onClose();
  }
  const image = <img src={src} alt={article ? '' : alt} draggable={false} decoding="async"
    className={`${article ? 'max-h-[66dvh]' : showControls ? 'max-h-[84dvh]' : 'max-h-[92vh]'} max-w-[92vw] object-contain select-none`} />;

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
    >
      <button
        ref={closeButtonRef}
        type="button"
        onClick={event => { event.stopPropagation(); onClose(); }}
        aria-label="Close zoom"
        className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/15 p-0 text-white backdrop-blur-sm transition-colors hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <MediaIcon icon="close" />
      </button>

      {article && <a href={article.href} target="_blank" rel="noopener noreferrer"
        className="absolute inset-x-14 top-3 z-10 mx-auto grid max-w-xl gap-1 rounded-lg bg-black/75 px-4 py-2 text-center text-white hover:underline sm:top-4">
        <span className="text-sm font-medium leading-snug sm:text-base">{article.title}</span>
        <span className="text-xs text-white/80">Read on Medium ↗</span>
      </a>}
      {navigation && <>
        <span className="sr-only" role="status">{navigation.index + 1} of {navigation.total} · {alt}</span>
        <button type="button" aria-label="Previous item" disabled={!previous} onClick={() => step?.(-1)}
          className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/65 text-white focus-visible:outline-white disabled:opacity-35 sm:left-4">
          <GalleryChevron direction="left" />
        </button>
        <button type="button" aria-label="Next item" disabled={!next} onClick={() => step?.(1)}
          className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/65 text-white focus-visible:outline-white disabled:opacity-35 sm:right-4">
          <GalleryChevron direction="right" />
        </button>
      </>}
      {video ? <GalleryVideo key={src} src={src} alt={alt} {...video} /> : <TransformWrapper
        key={src}
        initialScale={1}
        minScale={1}
        maxScale={6}
        centerOnInit
        doubleClick={{ mode: 'zoomIn', step: 1, disabled: Boolean(article) }}
        wheel={{ step: 0.2 }}
        pinch={{ step: 5 }}
        onPinchStart={({ state }, event) => {
          pinchStart.current = showControls && state.scale <= 1.01 ? touchDistance(event) : 0;
          pinchDismiss.current = false;
        }}
        onPinch={(_, event) => {
          const distance = touchDistance(event);
          pinchDismiss.current = pinchStart.current > 0 && distance > 0 && distance < pinchStart.current * 0.72;
        }}
        onPinchStop={() => { if (pinchDismiss.current) onClose(); }}
      >
        {({ zoomIn, zoomOut, resetTransform }) => <>
        {showControls && <div role="group" aria-label="Image zoom controls" onClick={event => event.stopPropagation()}
          className="absolute bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 z-10 flex -translate-x-1/2 items-center rounded-full bg-black/75 text-white shadow-lg">
          <button type="button" className="h-11 w-11 text-lg" aria-label="Zoom out" onClick={() => zoomOut()}>−</button>
          <button type="button" className="h-11 px-3 text-xs" onClick={() => resetTransform()}>Fit</button>
          <button type="button" className="h-11 w-11 text-lg" aria-label="Zoom in" onClick={() => zoomIn()}>+</button>
        </div>}
        <TransformComponent
          wrapperStyle={{ width: '100vw', height: showControls ? '100dvh' : '100vh' }}
          contentStyle={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {article ? <a href={article.href} target="_blank" rel="noopener noreferrer" draggable={false}
            aria-label={`Read ${article.title} on Medium (opens in a new tab)`} className="block"
            onClick={event => { if (event.detail && dragDistance(event) >= TAP_THRESHOLD) event.preventDefault(); }}>
            {image}
          </a> : image}
        </TransformComponent>
        </>}
      </TransformWrapper>}
    </div>,
    document.body,
  );
}

function GalleryChevron({ direction }: { direction: 'left' | 'right' }) {
  return <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d={direction === 'left' ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6'} />
  </svg>;
}

function GalleryVideo({ src, alt, poster, hasAudio, playerRef, onSoundChange }: NonNullable<ZoomDialogProps['video']> & { src: string; alt: string }) {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(!hasAudio);
  const [error, setError] = useState(false);
  function togglePlayback() {
    const video = playerRef.current;
    if (!video) return;
    if (!video.paused) {
      video.pause();
      return;
    }
    setError(false);
    startVideo(video, hasAudio && !video.muted);
  }
  function toggleSound() {
    const video = playerRef.current;
    if (!video) return;
    onSoundChange(video.muted);
    video.muted = !video.muted;
    setMuted(video.muted);
  }

  return <>
    <video ref={playerRef} src={src} poster={poster} aria-label={alt} muted={muted} playsInline loop
      preload="metadata" disablePictureInPicture
      onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)}
      onVolumeChange={event => setMuted(event.currentTarget.muted)}
      onError={() => setError(true)}
      className="max-h-[84dvh] max-w-[92vw] object-contain" />
    <div role="group" aria-label="Video controls"
      className="absolute bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 z-10 flex -translate-x-1/2 items-center rounded-full bg-black/75 text-sm text-white shadow-lg">
      <button type="button" className="grid h-11 w-12 place-items-center" onClick={togglePlayback}
        aria-label={playing ? 'Pause' : 'Play'} title={playing ? 'Pause' : 'Play'}>
        <MediaIcon icon={playing ? 'pause' : 'play'} />
      </button>
      <button type="button" className="grid h-11 w-12 place-items-center disabled:opacity-45" disabled={!hasAudio}
        aria-label={!hasAudio ? 'Unmute (no audio)' : muted ? 'Unmute' : 'Mute'}
        title={!hasAudio ? 'No audio' : muted ? 'Unmute' : 'Mute'} onClick={toggleSound}>
        <MediaIcon icon={muted ? 'muted' : 'volume'} />
      </button>
    </div>
    {error && <p role="status" className="absolute bottom-16 text-sm text-white">This video couldn’t play.</p>}
  </>;
}
