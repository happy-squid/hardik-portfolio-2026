import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useSearchParams } from 'react-router-dom';
import { PublicationMarks } from '../../src/components/PublicationMarks';
import { ZoomDialog } from '../../src/components/ZoomableImage';
import { startVideo } from '../../src/components/videoPlayback';
import { articles, photographyPlaceholders as photos, visualDesignImages, logoIdentityMedia, motionStudies } from './playData';
import { playMedia } from './playMedia';
import { useGalleryPlayback } from './useGalleryPlayback';

type Piece = { title: string; category: string; src: string; alt: string; href?: string; summary?: string };
const visuals = ['Speaker', 'Sword in stone', 'Tea break', 'Octopus', 'Sword detail', 'Footwear'];
const identities = ['Porcupine', 'Cook My Site', 'Logo motion 01', 'Logo sketches', 'Sutronet', 'Logo motion 02', 'BAT Apparel'];
const groups: Piece[][] = [
  visualDesignImages.map((item, i) => ({ ...item, category: 'Visual design', title: visuals[i] })),
  photos.map(item => ({ ...item, category: 'Photography' })),
  logoIdentityMedia.map((item, i) => ({ ...item, category: 'Identity', title: identities[i] })),
  motionStudies.map((src, i) => ({ src, category: 'Motion', title: 'Motion study 0' + (i + 1), alt: 'Motion study ' + (i + 1) })),
  articles.map(item => ({ ...item, category: 'Writing', src: item.thumbnail, alt: '' })),
];
const pieces = Array.from({ length: Math.max(...groups.map(group => group.length)) },
  (_, i) => groups.flatMap(group => group[i] ?? [])).flat();
const filters = ['Everything', ...groups.map(group => group[0].category)];
const selectPieces = (filter: string) => filter === 'Everything' ? pieces : pieces.filter(item => item.category === filter);

export function PlayPage() {
  const [params, setParams] = useSearchParams();
  const filter = filters.find(key => key === params.get('show')) ?? 'Everything';
  const [order, setOrder] = useState(pieces);
  const [shuffles, setShuffles] = useState(0);
  const [openedIndex, setOpenedIndex] = useState<number>();
  const mediaTrigger = useRef<HTMLButtonElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const focusedPlayer = useRef<HTMLVideoElement>(null);
  const focusedSound = useRef(true);
  const galleryKey = `${filter}:${shuffles}`;
  useGalleryPlayback(galleryRef, galleryKey, openedIndex !== undefined);
  function closeMedia() {
    const player = focusedPlayer.current;
    if (player) {
      const thumbnail = Array.from(galleryRef.current?.querySelectorAll('video') ?? [])
        .find(video => video.getAttribute('src') === player.getAttribute('src'));
      if (thumbnail && Number.isFinite(player.currentTime)) thumbnail.currentTime = player.currentTime;
    }
    setOpenedIndex(undefined);
    mediaTrigger.current?.focus({ preventScroll: true });
  }
  const visible = selectPieces(filter);
  const ordered = order.filter(piece => visible.includes(piece));
  const openedPiece = openedIndex === undefined ? undefined : ordered[openedIndex];
  const openedMedia = openedPiece && playMedia[openedPiece.src];
  function openMedia(index: number, time = 0) {
    if (openedIndex === undefined) focusedSound.current = true;
    const piece = ordered[index];
    const media = piece && playMedia[piece.src];
    if (!media || !('hasAudio' in media)) {
      setOpenedIndex(index);
      return;
    }
    // Attach the focused video before the click or key gesture expires on Safari.
    flushSync(() => setOpenedIndex(index));
    if (focusedPlayer.current) {
      focusedPlayer.current.currentTime = time;
      startVideo(focusedPlayer.current, media.hasAudio && focusedSound.current);
    }
  }
  function step(direction: -1 | 1) {
    if (openedIndex === undefined) return;
    const index = openedIndex + direction;
    if (index >= 0 && index < ordered.length) openMedia(index);
  }
  return (
    <main id="main-content" className="lab-play" data-filter={filter}>
      <form id="shuffle-gallery" onSubmit={event => {
        event.preventDefault();
        const next = [...order];
        for (let i = next.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [next[i], next[j]] = [next[j], next[i]];
        }
        setOrder(next);
        setShuffles(current => current + 1);
        window.scrollTo(0, 0);
      }} />
      <h1 className="sr-only">My other side</h1>
      <div className="lab-filters" role="group" aria-label="Filter Play">
        {filters.map(key => <button key={key} aria-pressed={key === filter} onClick={() => {
          setParams(key === 'Everything' ? {} : { show: key });
          setOrder(pieces);
          setShuffles(0);
        }}>{key}<sup>({selectPieces(key).length})</sup></button>)}
      </div>
      <span className="sr-only" role="status">{visible.length} pieces in {filter}</span>
      {filter === 'Photography' && <section className="lab-photo-facts" aria-label="Photography reach and publications">
        <dl>
          <div><dt>Views</dt><dd>2M+</dd></div>
          <div><dt>Downloads</dt><dd>10k+</dd></div>
          <div><dt>Published in</dt><dd><PublicationMarks /></dd></div>
        </dl>
        <a href="https://unsplash.com/@hardikmonga">View Unsplash profile ↗</a>
      </section>}
      <div className="lab-wall" key={galleryKey} ref={galleryRef}>
        {[0, 1].map(column => <div key={column}>
          {ordered.filter((_, i) => i % 2 === column).map((item, i) => {
            const media = playMedia[item.src];
            const video = media && 'poster' in media ? media : undefined;
            return (
            <figure key={item.src}>
              <button className="lab-wall-image" type="button" aria-haspopup="dialog"
                aria-label={`Open ${video ? 'video' : 'image'}: ${item.title}`} onClick={event => {
                  mediaTrigger.current = event.currentTarget;
                  openMedia(2 * i + column, event.currentTarget.querySelector('video')?.currentTime ?? 0);
                }}>
                {video
                  ? <video src={item.src} poster={video.poster} width={video.width} height={video.height}
                    preload="none" muted loop playsInline aria-hidden="true" />
                  : <img src={item.src} width={media?.width} height={media?.height}
                    loading={i === 0 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : 'auto'} alt={item.alt} />}
              </button>
              <figcaption>{item.href ? <a href={item.href}>{item.title} ↗</a> : item.title}
                <small>{item.summary ?? item.category}</small>
              </figcaption>
            </figure>
            );
          })}
        </div>)}
      </div>
      {openedPiece && openedIndex !== undefined && <ZoomDialog src={openedPiece.src} alt={openedPiece.alt || openedPiece.title}
        onClose={closeMedia} showControls article={openedPiece.href ? { title: openedPiece.title, href: openedPiece.href } : undefined}
        video={openedMedia && 'poster' in openedMedia ? {
          ...openedMedia, playerRef: focusedPlayer, onSoundChange: enabled => { focusedSound.current = enabled; },
        } : undefined}
        navigation={{ index: openedIndex, total: ordered.length, onStep: step }} />}

    </main>
  );
}
