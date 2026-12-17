if (window.frameElement && new URLSearchParams(location.search).has('preview')) {
  const frame = window.frameElement;
  const player = frame.closest('[data-presentation-mode]');
  const root = document.documentElement;
  const slide = document.querySelector('#slide');
  const masthead = document.querySelector('.masthead');
  const navigation = document.querySelector('.navigation');
  const narrow = matchMedia('(max-width: 767px)');
  root.dataset.portfolioPreview = '';

  function fitPreview() {
    const inline = player?.dataset.presentationMode === 'inline';
    root.toggleAttribute('data-portfolio-inline', inline);
    if (!inline || !narrow.matches) return;

    const height = `${masthead.offsetHeight + slide.offsetHeight + navigation.offsetHeight}px`;
    if (frame.style.getPropertyValue('--preview-slide-height') !== height) {
      frame.style.setProperty('--preview-slide-height', height);
    }
  }

  const slideResize = new ResizeObserver(fitPreview);
  for (const element of [slide, masthead, navigation]) slideResize.observe(element);
  if (player) new MutationObserver(fitPreview).observe(player, { attributes: true, attributeFilter: ['data-presentation-mode'] });
  narrow.addEventListener('change', fitPreview);

  // On a narrow screen the project page scrolls through longer slides.
  const returnToSlideTop = () => {
    if (root.hasAttribute('data-portfolio-inline') && narrow.matches && frame.getBoundingClientRect().top < 0) {
      player.scrollIntoView({ block: 'start' });
    }
  };
  new MutationObserver(returnToSlideTop).observe(slide, { childList: true });
  document.querySelector('#drawer').addEventListener('toggle', event => {
    if (event.newState === 'open') returnToSlideTop();
  });
  document.querySelector('#expanded').addEventListener('toggle', event => {
    if (event.newState === 'open') returnToSlideTop();
  });
  document.addEventListener('click', event => {
    if (event.target.closest('[data-action="expand"]')) returnToSlideTop();
  });
  fitPreview();

  // Keep presentation tools available through Index without crowding the arrows.
  document.querySelector('#index-button').addEventListener('click', () => {
    const tools = document.createElement('div');
    tools.className = 'preview-tools';

    for (const selector of ['#notes-button', '#appendix-button', '#motion-button']) {
      const original = document.querySelector(selector);
      const button = document.createElement('button');
      const sync = () => {
        button.textContent = original.textContent;
        if (original.hasAttribute('aria-pressed')) button.setAttribute('aria-pressed', original.getAttribute('aria-pressed'));
      };
      sync();
      button.addEventListener('click', () => {
        original.click();
        sync();
      });
      tools.append(button);
    }

    document.querySelector('#drawer-body').prepend(tools);
  });

  document.addEventListener('keydown', event => {
    if (event.key.toLowerCase() !== 'f' || event.ctrlKey || event.altKey || event.metaKey) return;
    if (event.target.closest('input, textarea, select, [contenteditable]') || document.querySelector('dialog[open], .is-expanded')) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    player?.querySelector('[data-presentation-fullscreen]')?.click();
  }, { capture: true });
}
