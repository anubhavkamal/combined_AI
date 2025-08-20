import { useEffect } from 'react';

export function useAutoScroll(deps: any[], ref: React.RefObject<HTMLElement>, enabled = true) {
  useEffect(() => {
    if (!enabled || !ref.current) return;
    ref.current.scrollTop = ref.current.scrollHeight;
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
}