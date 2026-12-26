import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { afterFirstPreview } from './afterFirstPreview';
import { startVideo } from '../components/videoPlayback';

/** Silent thumbnail with a separate cover, so the phone's video UI stays hidden
 * until frames advance. A policy-blocked mobile loop can play as an animated image. */
export function MotionThumbnail({ video, playOn, mobile, firstMobile, fallback, children }: {
  video: string;
  mobile: boolean;
  firstMobile: boolean;
  fallback?: string;
  /** Play while on screen, or only while the surrounding link is hovered or focused. */
  playOn: 'view' | 'hover';
  children: ReactNode;
}) {
  const hostRef = useRef<HTMLSpanElement>(null);
  const clipRef = useRef<HTMLVideoElement>(null);
  const [useBackup, setUseBackup] = useState(false);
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
      if (!firstMobile && playOn === 'view' && layout.matches === mobile && !clip.src && !clip.dataset.blocked && !reducedMotion.matches) {
        clip.preload = 'auto';
        clip.src = video;
      }
    };
    const listeners = new AbortController();
    const { signal } = listeners;
    if (mobile && !firstMobile) afterFirstPreview(buffer, signal);
    else buffer();
    // A native play event can fire while the system play badge is still visible.
    const reveal = () => {
      if (!clip.paused && clip.currentTime > 0 && clip.readyState >= 2) setPlaying(true);
    };
    clip.addEventListener('timeupdate', reveal, { signal });
    reveal();
    const link = playOn === 'hover' ? host.closest('a') : null;
    let onScreen = false;
    let wanted = playOn === 'view';

    let watchdog: number | undefined;
    const blocked = () => {
      if (signal.aborted || !mobile || !fallback || !onScreen || document.hidden || reducedMotion.matches || clip.dataset.blocked) return;
      clip.dataset.blocked = 'true';
      clip.pause();
      clip.preload = 'none';
      clip.load();
      clip.dispatchEvent(new Event('previewblocked'));
      setPlaying(false);
      setUseBackup(true);
    };

    // Some mobile browsers silently leave play() pending even with frames available.
    const checkStartup = () => {
      if (!mobile || !onScreen || clip.currentTime > 0 || clip.readyState < 2 || watchdog !== undefined) return;
      watchdog = window.setTimeout(() => {
        watchdog = undefined;
        if (!clip.currentTime && clip.readyState >= 2) blocked();
      }, 1500);
    };

    function sync() {
      if (!clip) return;
      const active = onScreen && wanted && !reducedMotion.matches && layout.matches === mobile;
      if (!active || document.hidden) {
        window.clearTimeout(watchdog);
        watchdog = undefined;
      }
      if (clip.dataset.blocked) {
        setUseBackup(active && !document.hidden);
        return;
      }
      if (active) {
        if (document.hidden) {
          clip.pause();
          return;
        }
        if (mobile && (clip.error || (firstMobile && clip.networkState === HTMLMediaElement.NETWORK_NO_SOURCE))) {
          blocked();
          return;
        }
        if (!clip.src && !firstMobile) clip.src = video;
        checkStartup();
        if (clip.paused) {
          if (!mobile) startVideo(clip, false);
          else void clip.play().catch((error: unknown) => {
            // A pause on swipe cancels the request. Only switch for a policy or codec failure.
            if (!signal.aborted && error instanceof Error && error.name !== 'AbortError') blocked();
          });
        }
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
      clip.addEventListener('error', blocked, { signal, capture: true });
      clip.addEventListener('canplay', checkStartup, { signal });
      clip.addEventListener('canplay', retry, { signal });
      window.addEventListener('pageshow', retry, { signal });
      document.addEventListener('touchend', retry, { signal, passive: true });
    }
    document.addEventListener('visibilitychange', sync, { signal });
    layout.addEventListener('change', () => { buffer(); sync(); }, { signal });
    reducedMotion.addEventListener('change', sync, { signal });

    return () => {
      window.clearTimeout(watchdog);
      observer.disconnect();
      listeners.abort();
      clip.pause();
    };
  }, [playOn, video, mobile, firstMobile, fallback]);

  return (
    <span ref={hostRef} className={playing ? 'lab-motion is-playing' : 'lab-motion'}>
      {children}
      <video ref={clipRef} aria-hidden="true" tabIndex={-1} preload={firstMobile ? 'auto' : 'none'}
        loop muted playsInline
        data-opening={firstMobile || undefined} disablePictureInPicture>
        {firstMobile && <source media="(max-width: 760px) and (prefers-reduced-motion: no-preference)" src={video} type="video/mp4" />}
      </video>
      {useBackup && <img className="lab-loop-backup" src={fallback} alt="" aria-hidden="true"
        onError={() => setUseBackup(false)} />}
    </span>
  );
}
