import { useState } from 'react';

/**
 * Run `reset` during render whenever any of `deps` changes (and on the first
 * render). It is React's "adjust state while rendering" pattern: the state it
 * sets is applied before anything is painted, so a sheet never flashes its
 * previous contents, and no effect has to set state after the fact.
 *
 * `reset` should only set state of the calling component, and be idempotent
 * once the state matches what it computes.
 */
export function useResetOn(deps: readonly unknown[], reset: () => void): void {
  const [previous, setPrevious] = useState<readonly unknown[] | null>(null);
  if (previous === null || deps.some((dep, i) => !Object.is(dep, previous[i]))) {
    setPrevious(deps);
    reset();
  }
}
