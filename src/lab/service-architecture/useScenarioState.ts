import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { ScenarioId } from './content';

const PARAM = 'scenario';
const DEFAULT: ScenarioId = 'sc-1-flight';

const VALID: ScenarioId[] = [
  'sc-1-flight',
  'sc-2-accessibility',
  'sc-3-dwell',
  'sc-4-mobility',
];

/**
 * Active-scenario state synced with `?scenario=`. The URL is the single source
 * of truth (no mirrored useState + effect), so refresh restores the selection
 * and no update loop is possible. The param is removed on the default scenario.
 */
export function useScenarioState(): [ScenarioId, (id: ScenarioId) => void] {
  const [searchParams, setSearchParams] = useSearchParams();

  const raw = searchParams.get(PARAM);
  const active: ScenarioId = VALID.includes(raw as ScenarioId)
    ? (raw as ScenarioId)
    : DEFAULT;

  const setActive = useCallback(
    (id: ScenarioId) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (id === DEFAULT) next.delete(PARAM);
          else next.set(PARAM, id);
          return next;
        },
        { replace: true },
      );
    },
    [setSearchParams],
  );

  return [active, setActive];
}
