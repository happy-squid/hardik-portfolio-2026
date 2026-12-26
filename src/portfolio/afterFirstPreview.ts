// Keep background requests from starving the opening loop on slower phones.
// A swipe or a scroll still loads the newly visible artwork or desk immediately.
export function afterFirstPreview(load: () => void, signal: AbortSignal) {
  const first = document.querySelector<HTMLVideoElement>('.lab-mobile-art video[data-opening]');
  if (!first || !matchMedia('(max-width: 760px)').matches ||
      matchMedia('(prefers-reduced-motion: reduce)').matches || first.error || first.dataset.blocked) {
    load();
    return;
  }

  const pending = new AbortController();
  const options = { signal: pending.signal };
  const cancel = () => pending.abort();
  const finish = () => {
    cancel();
    load();
  };
  const check = () => {
    const ranges = first.buffered;
    if (ranges.length && ranges.end(0) >= first.duration - .1) finish();
  };
  // Some browsers cap buffering or suppress autoplay altogether.
  const deadline = window.setTimeout(finish, 12000);
  pending.signal.addEventListener('abort', () => {
    window.clearTimeout(deadline);
    signal.removeEventListener('abort', cancel);
  });
  signal.addEventListener('abort', cancel);
  first.addEventListener('progress', check, options);
  first.addEventListener('loadedmetadata', check, options);
  first.addEventListener('error', finish, options);
  first.addEventListener('previewblocked', finish, options);
  check();
}
