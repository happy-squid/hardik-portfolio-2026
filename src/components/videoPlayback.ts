export function startVideo(video: HTMLVideoElement, withSound: boolean) {
  video.muted = !withSound;
  void video.play().catch((error: unknown) => {
    if (!(error instanceof DOMException && error.name === 'NotAllowedError') || video.muted || !video.isConnected) return;
    video.muted = true;
    void video.play().catch(() => undefined);
  });
}
