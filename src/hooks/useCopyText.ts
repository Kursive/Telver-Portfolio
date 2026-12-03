import { useCallback, useEffect, useRef, useState } from 'react';
import { copyText } from '../lib/copyText';

export type CopyState = 'idle' | 'copied' | 'error';

/** How long "Copied!" stays before the control returns to normal. */
const COPIED_MS = 2200;
/** The manual-copy hint stays longer: the person needs time to select and copy. */
const ERROR_MS = 10000;

/**
 * Copy-to-clipboard state machine: idle → copied | error → idle.
 * `copied` is set only after the copy really succeeded.
 */
export function useCopyText(text: string) {
  const [state, setState] = useState<CopyState>('idle');
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const reset = useCallback(() => {
    window.clearTimeout(timer.current);
    setState('idle');
  }, []);

  const copy = useCallback(async () => {
    window.clearTimeout(timer.current);
    const ok = await copyText(text);
    setState(ok ? 'copied' : 'error');
    timer.current = window.setTimeout(() => setState('idle'), ok ? COPIED_MS : ERROR_MS);
  }, [text]);

  return { state, copy, reset };
}
