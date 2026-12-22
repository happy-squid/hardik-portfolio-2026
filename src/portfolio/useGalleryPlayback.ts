import { useLayoutEffect } from 'react';
import type { RefObject } from 'react';
import { startVideo } from '../../src/components/videoPlayback';

export function useGalleryPlayback(wallRef: RefObject<HTMLDivElement | null>, galleryKey: string, suspended: boolean) {
  useLayoutEffect(() => {
    if (suspended || !wallRef.current) return;
    const clips = Array.from(wallRef.current.querySelectorAll('video'));
    const visible = new Set<Element>();

    function sync() {
      for (const clip of clips) {
        if (document.hidden || !visible.has(clip)) {
          clip.pause();
        } else if (clip.paused) {
          startVideo(clip, false);
        }
      }
    }

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio >= .15) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      sync();
    }, { threshold: .15 });

    for (const clip of clips) observer.observe(clip);
    document.addEventListener('visibilitychange', sync);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
      for (const clip of clips) clip.pause();
    };
  }, [galleryKey, suspended, wallRef]);
}
