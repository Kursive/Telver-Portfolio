/**
 * Runs `fn` once on the first real user gesture and returns a function that cancels the wait.
 * Used to start decorative muted videos that the browser refused to autoplay
 * (iOS Low Power Mode, strict data-saver modes): no visible button is needed.
 */
export function onFirstGesture(fn: () => void): () => void {
  const events = ['pointerup', 'touchend', 'click', 'keydown'] as const;
  const run = () => {
    cancel();
    fn();
  };
  const cancel = () => events.forEach((e) => window.removeEventListener(e, run));
  events.forEach((e) => window.addEventListener(e, run, { passive: true }));
  return cancel;
}
