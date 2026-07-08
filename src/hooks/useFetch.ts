import { useCallback, useEffect, useRef, useState } from 'react';

export type FetchStatus = 'loading' | 'success' | 'error';

export interface FetchState<T> {
  data: T | null;
  status: FetchStatus;
  errorMessage: string | null;
  /** True during pull-to-refresh (data stays on screen, spinner in the list). */
  refreshing: boolean;
  /** Full reload — shows the loading state. Used by the Retry button. */
  refetch: () => void;
  /** Soft reload — keeps current data visible. Used by pull-to-refresh. */
  refresh: () => void;
}

/**
 * Small data-fetching hook with an explicit status state machine
 * (loading | success | error) instead of scattered booleans — every
 * screen handles every state, and TypeScript can check that.
 *
 * `fetcher` must be referentially stable (wrap it in useCallback);
 * fetching re-runs whenever it changes.
 */
export function useFetch<T>(fetcher: () => Promise<T>): FetchState<T> {
  const [data, setData] = useState<T | null>(null);
  const [status, setStatus] = useState<FetchStatus>('loading');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  // Incremented on every request; lets us ignore responses that arrive
  // after a newer request started (or after unmount).
  const requestIdRef = useRef(0);

  const load = useCallback(
    async (mode: 'initial' | 'refresh') => {
      const requestId = ++requestIdRef.current;
      if (mode === 'initial') {
        setStatus('loading');
      } else {
        setRefreshing(true);
      }

      try {
        const result = await fetcher();
        if (requestId !== requestIdRef.current) return; // stale response
        setData(result);
        setStatus('success');
        setErrorMessage(null);
      } catch (error) {
        if (requestId !== requestIdRef.current) return;
        setStatus('error');
        setErrorMessage(error instanceof Error ? error.message : 'Something went wrong.');
      } finally {
        if (requestId === requestIdRef.current) {
          setRefreshing(false);
        }
      }
    },
    [fetcher]
  );

  useEffect(() => {
    load('initial');
    // Invalidate in-flight requests on unmount so they can't set state.
    return () => {
      requestIdRef.current += 1;
    };
  }, [load]);

  const refetch = useCallback(() => load('initial'), [load]);
  const refresh = useCallback(() => load('refresh'), [load]);

  return { data, status, errorMessage, refreshing, refetch, refresh };
}
