import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { startVideo } from '../components/videoPlayback';

/**
 * Plays a silent loop over a cover image. The cover is the loop's first frame, so
 * it stands in while the video loads, when autoplay is blocked, and under reduced
 * motion. Only the visible homepage layout buffers its loops in advance.
 */
export function MotionThumbnail({ video, playOn, mobile, children }: {
  video: string;
  mobile: boolean;
  /** Play while on screen, or only while the surrounding link is hovered or focused. */
  playOn: 'view' | 'hover';
  children: ReactNode;
}) {
  const hostRef = useRef<HTMLSpanElement>(null);
  const clipRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    const clip = clipRef.current;
    if (!host || !clip) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const layout = window.matchMedia('(max-width: 760px)');
    const buffer = () => {
      if (playOn === 'view' && layout.matches === mobile && !clip.src) {
        clip.preload = 'auto';
        clip.src = video;
      }
    };
    buffer();
    const link = playOn === 'hover' ? host.closest('a') : null;
    const listeners = new AbortController();
    const { signal } = listeners;
    let onScreen = false;
    let wanted = playOn === 'view';

    function sync() {
      if (!clip) return;
      if (onScreen && wanted && !reducedMotion.matches) {
        if (document.hidden) {
          clip.pause();
          return;
        }
        if (!clip.src) clip.src = video;
        if (clip.paused) startVideo(clip, false);
        return;
      }
      // Off screen or no longer hovered: return to the cover and start over next time.
      clip.pause();
      if (clip.src) clip.currentTime = 0;
      setPlaying(false);
    }

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.intersectionRatio >= .5;
      sync();
    }, { threshold: [0, .5] });
    observer.observe(host);

    const setWanted = (value: boolean) => () => { wanted = value; sync(); };
    link?.addEventListener('mouseenter', setWanted(true), { signal });
    link?.addEventListener('mouseleave', setWanted(false), { signal });
    link?.addEventListener('focus', setWanted(true), { signal });
    link?.addEventListener('blur', setWanted(false), { signal });
    document.addEventListener('visibilitychange', sync, { signal });
    layout.addEventListener('change', buffer, { signal });
    reducedMotion.addEventListener('change', sync, { signal });

    return () => {
      observer.disconnect();
      listeners.abort();
      clip.pause();
    };
  }, [playOn, video, mobile]);

  return (
    <span ref={hostRef} className={playing ? 'lab-motion is-playing' : 'lab-motion'}>
      {children}
      <video ref={clipRef} aria-hidden="true" tabIndex={-1} preload="none" loop muted playsInline
        disablePictureInPicture onPlaying={() => setPlaying(true)} />
    </span>
  );
}
