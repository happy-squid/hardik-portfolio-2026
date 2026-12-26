import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { afterFirstPreview } from './afterFirstPreview';
import { startVideo } from '../components/videoPlayback';

/**
 * Plays a silent loop over a cover image. The cover is the loop's first frame, so
 * it stands in while the video loads, when autoplay is blocked, and under reduced
 * motion. Only the visible homepage layout buffers its loops in advance.
 */
export function MotionThumbnail({ video, playOn, mobile, mobilePoster, children }: {
  video: string;
  mobile: boolean;
  mobilePoster?: string;
  /** Play while on screen, or only while the surrounding link is hovered or focused. */
  playOn: 'view' | 'hover';
  children: ReactNode;
}) {
  const firstMobile = Boolean(mobilePoster);
  const hostRef = useRef<HTMLSpanElement>(null);
  const clipRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    const clip = clipRef.current;
    if (!host || !clip) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const layout = window.matchMedia('(max-width: 760px)');
    // Set the inline and muted properties before assigning a source on mobile Safari.
    clip.defaultMuted = true;
    clip.muted = true;
    clip.playsInline = true;
    // The first mobile source is already in the prerendered HTML. Assigning src
    // again here would discard its buffered frames during hydration.
    const buffer = () => {
      if (!firstMobile && playOn === 'view' && layout.matches === mobile && !clip.src) {
        clip.preload = 'auto';
        clip.src = video;
      }
    };
    const listeners = new AbortController();
    const { signal } = listeners;
    if (mobile && !firstMobile) afterFirstPreview(buffer, signal);
    else buffer();
    if (!clip.paused && clip.readyState >= 2) setPlaying(true);
    const link = playOn === 'hover' ? host.closest('a') : null;
    let onScreen = false;
    let wanted = playOn === 'view';

    function sync() {
      if (!clip) return;
      const active = onScreen && wanted && !reducedMotion.matches;
      // Keep native autoplay available if the initial play request precedes media readiness.
      clip.autoplay = active && mobile && !document.hidden;
      if (active) {
        if (document.hidden) {
          clip.pause();
          return;
        }
        if (!clip.src && (!firstMobile || clip.error)) clip.src = video;
        if (clip.paused) startVideo(clip, false);
        return;
      }
      // Off screen or no longer hovered: return to the cover and start over next time.
      clip.pause();
      if (clip.currentTime > 0) clip.currentTime = 0;
      setPlaying(false);
    }

    const threshold = mobile ? .2 : .5;
    const observer = new IntersectionObserver(entries => {
      onScreen = entries[entries.length - 1].intersectionRatio >= threshold;
      sync();
    }, { threshold: [0, threshold] });
    observer.observe(host);

    const setWanted = (value: boolean) => () => { wanted = value; sync(); };
    link?.addEventListener('mouseenter', setWanted(true), { signal });
    link?.addEventListener('mouseleave', setWanted(false), { signal });
    link?.addEventListener('focus', setWanted(true), { signal });
    link?.addEventListener('blur', setWanted(false), { signal });
    if (mobile) {
      // Some phones require a gesture, or suspend playback when restoring a tab.
      const retry = () => {
        if (onScreen && clip.paused) sync();
      };
      clip.addEventListener('canplay', retry, { signal });
      window.addEventListener('pageshow', retry, { signal });
      document.addEventListener('touchend', retry, { signal, passive: true });
    }
    document.addEventListener('visibilitychange', sync, { signal });
    layout.addEventListener('change', buffer, { signal });
    reducedMotion.addEventListener('change', sync, { signal });

    return () => {
      observer.disconnect();
      listeners.abort();
      clip.autoplay = false;
      clip.pause();
    };
  }, [playOn, video, mobile, firstMobile]);

  return (
    <span ref={hostRef} className={playing ? 'lab-motion is-playing' : 'lab-motion'}>
      {children}
      <video ref={clipRef} aria-hidden="true" tabIndex={-1} preload={firstMobile ? 'auto' : 'none'}
        poster={mobilePoster} autoPlay={firstMobile} loop muted playsInline
        disablePictureInPicture onPlaying={() => setPlaying(true)}>
        {firstMobile && <source media="(max-width: 760px) and (prefers-reduced-motion: no-preference)" src={video} type="video/mp4" />}
      </video>
    </span>
  );
}
