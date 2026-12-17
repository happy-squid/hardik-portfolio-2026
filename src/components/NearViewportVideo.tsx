import { useEffect, useRef } from 'react';

interface NearViewportVideoProps {
  src: string;
  ariaLabel: string;
  className?: string;
}

/**
 * Loads video metadata immediately for stable layout, then starts downloading
 * and playing the clip shortly before it reaches the viewport. Offscreen clips
 * pause so they do not compete with the media a visitor is currently viewing.
 */
export function NearViewportVideo({ src, ariaLabel, className = '' }: NearViewportVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!('IntersectionObserver' in window)) {
      void video.play().catch(() => undefined);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { rootMargin: '800px 0px', threshold: 0.01 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      controls
      muted
      loop
      playsInline
      preload="metadata"
      className={className}
      aria-label={ariaLabel}
    />
  );
}
