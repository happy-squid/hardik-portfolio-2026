import { useRef, useState } from 'react';
import type { CSSProperties, PointerEvent, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { homePageData } from '../data/home';
import { photographyPlaceholders as photos } from './playData';
import camera from './media/camera.png';
import envelope from './media/envelope.png';
import gerbera from './media/gerbera-matte.webp';
import laptop from './media/laptop.png';
import vinyl from './media/vinyl.png';
import './footer-desk.css';

const { name, role, contact } = homePageData;
const objectMedia = { camera, envelope, gerbera, laptop, vinyl };
const footerTrack = {
  title: 'Cities',
  artist: 'Throttle',
  src: new URL('./media/cities-64k.mp3', import.meta.url).href,
};
type Position = { x: number; y: number };

function boundedPosition(object: HTMLElement, left: number, top: number): Position {
  const desk = object.parentElement!.getBoundingClientRect();
  const objectSize = object.getBoundingClientRect();
  const portion = (offset: number, room: number) => room > 0 ? Math.min(1, Math.max(0, offset / room)) : 0;
  return {
    x: portion(left - desk.left, desk.width - objectSize.width),
    y: portion(top - desk.top, desk.height - objectSize.height),
  };
}

function DeskObject({ className, lift, children }: {
  className: string;
  lift: () => number;
  children: ReactNode;
}) {
  const [position, setPosition] = useState<Position>();
  const [layer, setLayer] = useState<number>();
  const gesture = useRef<{ id: number; x: number; y: number; left: number; top: number } | null>(null);
  const suppressClick = useRef(false);
  const finish = (event: PointerEvent<HTMLDivElement>) => {
    if (gesture.current?.id === event.pointerId) gesture.current = null;
  };

  const style = { zIndex: layer, ...(position && {
    '--drag-x': `${position.x * 100}%`,
    '--drag-y': `${position.y * 100}%`,
  }) } as CSSProperties;

  return <div className={`desk-object ${className}`} style={style} data-moved={Boolean(position)}
    onPointerDown={event => {
      if (!event.isPrimary || event.button !== 0) return;
      const box = event.currentTarget.getBoundingClientRect();
      suppressClick.current = false;
      gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, left: box.left, top: box.top };
      if (event.target instanceof Element) event.target.setPointerCapture(event.pointerId);
    }}
    onPointerMove={event => {
      const start = gesture.current;
      if (!start || start.id !== event.pointerId) return;
      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      if (!suppressClick.current && Math.hypot(dx, dy) < 6) return;
      if (!suppressClick.current) setLayer(lift());
      suppressClick.current = true;
      setPosition(boundedPosition(event.currentTarget, start.left + dx, start.top + dy));
    }}
    onPointerUp={finish} onPointerCancel={finish} onLostPointerCapture={finish}
    onDragStart={event => event.preventDefault()}
    onClickCapture={event => {
      if (event.detail > 0 && suppressClick.current) {
        event.preventDefault();
        event.stopPropagation();
      }
    }}
    onKeyDown={event => {
      if (!event.altKey) return;
      const steps: Record<string, [number, number]> = {
        ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12],
      };
      const step = steps[event.key];
      if (!step) return;
      event.preventDefault();
      const box = event.currentTarget.getBoundingClientRect();
      setLayer(lift());
      setPosition(boundedPosition(event.currentTarget, box.left + step[0], box.top + step[1]));
    }}
  >{children}</div>;
}

function ObjectImage({ asset }: { asset: keyof typeof objectMedia }) {
  return <img className="desk-cutout" src={objectMedia[asset]} alt="" draggable={false} loading="lazy" />;
}

export function FooterDesk({ playPath }: { playPath: string }) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [reset, setReset] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const stack = useRef(4);
  const lift = () => ++stack.current;

  function toggleAudio() {
    const player = audioRef.current;
    if (!player) return;
    if (!player.paused) {
      player.pause();
      return;
    }
    setAudioError(false);
    if (!player.getAttribute('src') || player.error) player.src = footerTrack.src;
    void player.play().catch((error: unknown) => {
      if (!(error instanceof DOMException && error.name === 'AbortError')) setAudioError(true);
    });
  }

  return <div className="lab-desk-area">
    <div className="desk-instructions" id="desk-instructions">
      <span>Drag to rearrange. <span className="sr-only">With a keyboard, hold Alt and use the arrow keys.</span></span>
      <button onClick={() => { stack.current = 4; setReset(value => value + 1); }}>Reset layout</button>
    </div>
    <div className="lab-desk" key={reset} role="group" aria-label="Interactive desk" aria-describedby="desk-instructions">
      <DeskObject className="desk-letter" lift={lift}>
        <a href={`mailto:${contact.email}`}>
          <ObjectImage asset="envelope" />
          <span className="desk-letter-label">Mail me</span>
        </a>
      </DeskObject>
      <DeskObject className="desk-camera" lift={lift}>
        <button className="desk-camera-button" title="Show next photo" aria-label="Show next photo" onClick={() => setPhotoIndex(index => (index + 1) % photos.length)}>
          <ObjectImage asset="camera" />
          <img className="desk-camera-photo" src={photos[photoIndex].src} alt={photos[photoIndex].alt} loading="lazy" draggable={false} />
        </button>
      </DeskObject>
      <DeskObject className="desk-laptop" lift={lift}>
        <Link to="/" aria-label="Design work">
          <ObjectImage asset="laptop" />
          <img className="desk-laptop-mark" src="/logo.png" alt="" draggable={false} />
        </Link>
      </DeskObject>
      <DeskObject className="desk-record" lift={lift}>
        <button className="desk-audio-button" type="button" onClick={toggleAudio}
          aria-label={`${isPlaying ? 'Pause' : 'Play'} ${footerTrack.title} by ${footerTrack.artist}`}>
          <ObjectImage asset="vinyl" />
          <span className="desk-audio-label">
            <span aria-hidden="true">{isPlaying ? 'Ⅱ' : '▶'}</span>
            <span className="desk-track-title"><strong>{footerTrack.title}</strong><span>{footerTrack.artist}</span></span>
          </span>
        </button>
      </DeskObject>
      <DeskObject className="desk-note" lift={lift}>
        <Link to="/about"><b>{name}</b><span>{role}</span></Link>
      </DeskObject>
      <DeskObject className="desk-flower" lift={lift}>
        <Link to={playPath + '?show=Identity'} aria-label="Explore logo identities"><ObjectImage asset="gerbera" /></Link>
      </DeskObject>
    </div>
    <div role="status" className="sr-only">{photos[photoIndex].title}. {photoIndex + 1} of {photos.length}.</div>
    <audio ref={audioRef} preload="none" onPlay={() => setIsPlaying(true)}
      onPause={() => setIsPlaying(false)} onEnded={() => setIsPlaying(false)}
      onError={() => { setIsPlaying(false); setAudioError(true); }} />
    {audioError && <p className="desk-audio-error" role="status">The track couldn’t play. Try again.</p>}
  </div>;
}
