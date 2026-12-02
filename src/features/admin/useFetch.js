import { useEffect, useState } from 'react';
import { errorMessage } from '@/services/api';

/** Loads admin data and exposes reload(). Keeps old data visible while reloading. */
export function useFetch(fn, deps = []) {
  const [state, setState] = useState({ data: null, loading: true, error: '' });
  const [tick, setTick] = useState(0);
  useEffect(() => {
    let live = true;
    setState((s) => ({ ...s, loading: true, error: '' }));
    fn().then((data) => live && setState({ data, loading: false, error: '' }))
      .catch((e) => live && setState((s) => ({ data: s.data, loading: false, error: errorMessage(e) })));
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick]);
  return { ...state, reload: () => setTick((t) => t + 1) };
}
