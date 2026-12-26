import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { homePageData } from '../data/home';
import { ZoomDialog } from '../components/ZoomableImage';
import { photographyPlaceholders as photos } from './playData';
import camera from './media/camera.png';
import envelope from './media/envelope.png';
import gerbera from './media/gerbera-matte.webp';
import laptop from './media/laptop.png';
import vinyl from './media/vinyl.png';
import marker from './media/marker.webp';
import './footer-desk.css';

const { name, role, contact } = homePageData;
const objectMedia = { camera, envelope, gerbera, laptop, vinyl, marker };
const deskSketch = '/profile-previews/desk-sketch.webp';
const deskSketchAlt = 'Early pencil sketches of wheeled industrial design concepts';
const footerTrack = {
  title: 'Cities',
  artist: 'Throttle',
  src: new URL('./media/cities-64k.mp3', import.meta.url).href,
};
type Position = { x: number; y: number };
const keySteps: Record<string, [number, number]> = {
  ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12],
};

function boundedPosition(object: HTMLElement, left: number, top: number): Position {
  const desk = object.parentElement!.getBoundingClientRect();
  const objectSize = object.getBoundingClientRect();
  const portion = (offset: number, room: number) => room > 0 ? Math.min(1, Math.max(0, offset / room)) : 0;
  return {
    x: portion(left - desk.left, desk.width - objectSize.width),
    y: portion(top - desk.top, desk.height - objectSize.height),
  };
}

function DeskObject({ className, lift, children, label }: {
  className: string;
  lift: () => number;
  children: ReactNode;
  label?: string;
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
    tabIndex={label ? 0 : undefined} role={label ? 'img' : undefined} aria-label={label}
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
      const step = keySteps[event.key];
      if (!step) return;
      event.preventDefault();
      const box = event.currentTarget.getBoundingClientRect();
      setLayer(lift());
      setPosition(boundedPosition(event.currentTarget, box.left + step[0], box.top + step[1]));
    }}
  >{children}</div>;
}

function ObjectImage({ asset }: { asset: keyof typeof objectMedia }) {
  return <img className="desk-cutout" src={objectMedia[asset]} alt="" draggable={false} />;
}

function DeskMarker({ lift, onInk }: { lift: () => number; onInk: (point: Position, begin: boolean) => void }) {
  const [tip, setTip] = useState<Position>({ x: .1, y: .85 });
  const [layer, setLayer] = useState(2);
  const padRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; pointer: Position; tip: Position; inking: boolean; started: boolean }>(null);
  const positionAt = (start: Position, dx: number, dy: number) => {
    const box = padRef.current!.getBoundingClientRect();
    const clamp = (value: number) => Math.max(0, Math.min(1, value));
    return { x: clamp(start.x + dx / box.width), y: clamp(start.y + dy / box.height) };
  };
  const finish = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.id === event.pointerId) drag.current = null;
  };

  return (
    <div className="desk-marker-area" ref={padRef} style={{ zIndex: layer }}>
      <div className="desk-marker-grip" tabIndex={0} role="img"
        aria-label="Black marker. Drag the tip to draw or the body to move."
        style={{ left: `${tip.x * 100}%`, top: `${tip.y * 100}%` }}
        data-flipped={tip.x >= .5}
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0) return;
          drag.current = {
            id: event.pointerId, pointer: { x: event.clientX, y: event.clientY }, tip, started: false,
            inking: event.target instanceof Element && Boolean(event.target.closest('[data-marker-tip]')),
          };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={event => {
          const start = drag.current;
          if (start?.id !== event.pointerId) return;
          const dx = event.clientX - start.pointer.x;
          const dy = event.clientY - start.pointer.y;
          if (!start.started) {
            if (Math.hypot(dx, dy) < 3) return;
            start.started = true;
            setLayer(lift());
            if (start.inking) onInk(start.tip, true);
          }
          const nextTip = positionAt(start.tip, dx, dy);
          setTip(nextTip);
          if (start.inking) onInk(nextTip, false);
        }}
        onPointerUp={finish} onPointerCancel={finish} onLostPointerCapture={finish}
        onDragStart={event => event.preventDefault()}
        onKeyDown={event => {
          const step = event.altKey && keySteps[event.key];
          if (!step) return;
          event.preventDefault();
          setLayer(lift());
          setTip(current => positionAt(current, step[0], step[1]));
        }}>
        <ObjectImage asset="marker" />
        <span data-marker-tip aria-hidden="true" />
      </div>
    </div>
  );
}

function DeskMarks({ strokes }: { strokes: string[] }) {
  return (
    <svg className="desk-marks" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
      {strokes.map((stroke, index) => <polyline key={index} points={stroke} vectorEffect="non-scaling-stroke" />)}
    </svg>
  );
}

export function FooterDesk({ playPath, eager }: { playPath: string; eager: boolean }) {
  useEffect(() => {
    if (!eager) return;
    for (const photo of photos.slice(1)) {
      const image = new Image();
      image.src = photo.src;
    }
  }, [eager]);

  const [photoIndex, setPhotoIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [reset, setReset] = useState(0);
  const [sketchOpen, setSketchOpen] = useState(false);
  const [strokes, setStrokes] = useState<string[]>([]);
  const photo = photos[photoIndex];
  const audioRef = useRef<HTMLAudioElement>(null);
  const sketchTrigger = useRef<HTMLButtonElement>(null);
  const stack = useRef(4);
  const lift = () => ++stack.current;
  const closeSketch = useCallback(() => {
    setSketchOpen(false);
    sketchTrigger.current?.focus();
  }, []);

  function drawInk(point: Position, begin: boolean) {
    const next = `${(point.x * 1000).toFixed(1)},${(point.y * 500).toFixed(1)}`;
    setStrokes(previous => begin || previous.length === 0
      ? [...previous, next]
      : [...previous.slice(0, -1), `${previous.at(-1)} ${next}`]);
  }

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
      <span>Drag objects to move them. Drag the marker by its tip to draw. <span className="sr-only">With a keyboard, hold Alt and use the arrow keys to move objects.</span></span>
      <div className="desk-actions">
        <button type="button" disabled={strokes.length === 0} onClick={() => setStrokes([])}>Clear marks</button>
        <button className="desk-reset" type="button" aria-label="Reset layout" title="Reset layout" onClick={() => {
          stack.current = 4;
          setReset(value => value + 1);
          setSketchOpen(false);
          setStrokes([]);
        }}>
          <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12a9 9 0 1 1 2.6 6.4M3 6v6h6" />
          </svg>
        </button>
      </div>
    </div>
    <div className="lab-desk" key={reset} role="group" aria-label="Interactive desk" aria-describedby="desk-instructions">
      <DeskMarks strokes={strokes} />
      <DeskObject className="desk-letter" lift={lift}>
        <a href={`mailto:${contact.email}`}>
          <ObjectImage asset="envelope" />
          <span className="desk-letter-label">Mail me</span>
        </a>
      </DeskObject>
      <DeskObject className="desk-camera" lift={lift}>
        <button className="desk-camera-button" type="button" title="Show next photo" aria-label="Show next photo"
          onClick={() => setPhotoIndex(index => (index + 1) % photos.length)}>
          <ObjectImage asset="camera" />
          <img className="desk-camera-photo" src={photo.src} alt={photo.alt} draggable={false} />
        </button>
      </DeskObject>
      <DeskObject className="desk-laptop" lift={lift} label="Laptop">
        <ObjectImage asset="laptop" />
        <img className="desk-laptop-mark" src="/logo.png" alt="" draggable={false} />
      </DeskObject>
      <DeskObject className="desk-record" lift={lift}>
        <button className="desk-audio-button" type="button" onClick={toggleAudio}
          aria-label={`${isPlaying ? 'Pause' : 'Play'} ${footerTrack.title} by ${footerTrack.artist}`}>
          <ObjectImage asset="vinyl" />
          <span className="desk-audio-label">
            <svg aria-hidden="true" width="1.15em" height="1.15em" viewBox="0 0 16 16" fill="currentColor">
              <path d={isPlaying ? 'M3 2h3.5v12H3zM9.5 2H13v12H9.5z' : 'M4 2 14 8 4 14Z'} />
            </svg>
            <span className="desk-track-title"><strong>{footerTrack.title}</strong><span>{footerTrack.artist}</span></span>
          </span>
        </button>
      </DeskObject>
      <DeskObject className="desk-note" lift={lift} label={`Sticky note. ${name}, ${role}.`}>
        <div className="desk-note-paper"><b>{name}</b><span>{role}</span></div>
      </DeskObject>
      <DeskObject className="desk-flower" lift={lift}>
        <Link to={playPath + '?show=Identity'} aria-label="Explore logo identities"><ObjectImage asset="gerbera" /></Link>
      </DeskObject>
      <DeskObject className="desk-ticket" lift={lift} label="IndiGo-inspired boarding pass keepsake, Chandigarh to Bengaluru">
        <div className="desk-ticket-face">
          <div className="desk-ticket-header"><strong>IndiGo</strong><span>BOARDING PASS</span></div>
          <div className="desk-ticket-route">
            <span><strong>IXC</strong><small>Chandigarh</small></span>
            <span aria-hidden="true">→</span>
            <span><strong>BLR</strong><small>Bengaluru</small></span>
          </div>
          <span className="desk-ticket-note">TRAVEL KEEPSAKE</span>
        </div>
      </DeskObject>
      <DeskObject className="desk-sketch" lift={lift}>
        <button type="button" className="desk-sketch-paper" aria-label="Enlarge the early sketch"
          aria-haspopup="dialog" ref={sketchTrigger} onClick={() => setSketchOpen(true)}>
          <img src={deskSketch} alt={deskSketchAlt} draggable={false} />
        </button>
      </DeskObject>
      <DeskMarker lift={lift} onInk={drawInk} />
    </div>
    {sketchOpen && <ZoomDialog src={deskSketch} alt={deskSketchAlt} onClose={closeSketch} />}
    <div role="status" className="sr-only">{photo.title}. {photoIndex + 1} of {photos.length}.</div>
    <audio ref={audioRef} src={eager ? footerTrack.src : undefined} preload={eager ? 'auto' : 'none'} onPlay={() => setIsPlaying(true)}
      onPause={() => setIsPlaying(false)} onEnded={() => setIsPlaying(false)}
      onError={() => { setIsPlaying(false); setAudioError(true); }} />
    {audioError && <p className="desk-audio-error" role="status">The track couldn’t play. Try again.</p>}
  </div>;
}
