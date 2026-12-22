import { Fragment, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';

const scripts = ['en', 'pa-Guru', 'hi-Deva', 'kn'] as const;
const SCRIPT_INTERVAL_MS = 2000;
type NameScript = (typeof scripts)[number];
export type NameScriptControl = {
  manualScript: NameScript | null;
  onManualScriptChange: Dispatch<SetStateAction<NameScript | null>>;
};

function keyPress(previous: HTMLSpanElement, next: HTMLSpanElement) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const down = 60;
  const up = 120;
  const dip = 'translateY(1.5px)';
  const easing = 'cubic-bezier(.22, .8, .36, 1)';
  const animations = [
    previous.animate({ transform: ['none', dip], opacity: [1, 1] }, { duration: down, easing }),
    next.animate({ transform: [dip, 'none'] }, { delay: down, duration: up, easing }),
    next.animate({ opacity: [0, 0] }, { duration: down }),
  ];
  return () => animations.forEach(animation => animation.cancel());
}

export function NameScriptHeading({ name, manualScript, onManualScriptChange }: { name: string } & NameScriptControl) {
  const [position, setPosition] = useState(0);
  const script = manualScript ?? scripts[position];
  const rotating = manualScript === null;
  const hintId = useId();
  const layers = useRef<Partial<Record<NameScript, HTMLSpanElement | null>>>({});
  const shownScript = useRef(script);
  const names = {
    en: name,
    'pa-Guru': 'ਹਾਰਦਿਕ ਮੋਂਗਾ',
    'hi-Deva': 'हार्दिक मोंगा',
    kn: 'ಹಾರ್ದಿಕ್ ಮೊಂಗಾ',
  };

  useEffect(() => {
    if (!rotating) return;
    const interval = window.setInterval(() => setPosition(previous => (previous + 1) % scripts.length), SCRIPT_INTERVAL_MS);
    return () => window.clearInterval(interval);
  }, [rotating]);

  useLayoutEffect(() => {
    const previousScript = shownScript.current;
    shownScript.current = script;
    if (previousScript === script) return;

    const previousLayer = layers.current[previousScript];
    const nextLayer = layers.current[script];
    if (previousLayer && nextLayer) return keyPress(previousLayer, nextLayer);
  }, [script]);

  function advanceScript() {
    // The outgoing script remains visible for the first 60 ms of the transition.
    const visibleScript = rotating ? scripts.find(candidate => {
      const layer = layers.current[candidate];
      return layer && getComputedStyle(layer).opacity === '1';
    }) : script;
    onManualScriptChange(previous => scripts[(scripts.indexOf(previous ?? visibleScript ?? script) + 1) % scripts.length]);
  }

  return (
    <>
      <h1 className="lab-name-heading">
        <button className="lab-name-script" type="button" aria-describedby={hintId} onClick={advanceScript}>
          {scripts.map(version => (
            <span ref={layer => { layers.current[version] = layer; }}
              className="lab-name-script-layer" key={version} lang={version}
              data-active={version === script} aria-hidden={version !== script}>
              {names[version].split(' ').map((word, index) => (
                <Fragment key={`${word}-${index}`}>
                  {index > 0 && ' '}
                  <span className="lab-name-script-word">{word}</span>
                </Fragment>
              ))}
            </span>
          ))}
        </button>
      </h1>
      <span className="sr-only" id={hintId}>
        {rotating ? 'Activate to stop automatic rotation and switch to the next script.' : 'Activate to switch to the next script.'}
      </span>
      <span className="sr-only" role="status" lang={manualScript ?? undefined}>{manualScript ? names[manualScript] : ''}</span>
    </>
  );
}
