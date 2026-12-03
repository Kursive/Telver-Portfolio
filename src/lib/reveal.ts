/**
 * Scroll-reveal engine used by <Reveal>.
 *
 * Why it exists: the previous implementation hid every block with an inline `opacity: 0` set at
 * render time and relied on one chain — IntersectionObserver → framer-motion feature → animate() —
 * to make it visible again. If any link of that chain did not fire (observer callback missed,
 * element mounted while the page was changing, tab restored from cache, script error), the block
 * simply stayed invisible. This version removes that single point of failure:
 *
 *  1. The hidden state is pure CSS and exists only under `html.reveal-on`. The flag is added by
 *     `initReveal()` once the engine is known to work (IntersectionObserver present, motion allowed);
 *     with no JS, no IntersectionObserver, or reduced motion, nothing is ever hidden.
 *  2. Two independent triggers reveal an element: IntersectionObserver (cheap, primary) and a
 *     geometry sweep (getBoundingClientRect) that runs after mount, on scroll / resize / load / font
 *     load / pageshow / tab visibility. If the observer misses an element, the sweep still shows it.
 *  3. If the sweep itself throws, the flag is removed and the whole page becomes visible.
 *  4. Listeners and the observer entry live only while an element is pending and are released on
 *     reveal and on unmount.
 *
 * The motion is a CSS animation (see global.css) with the same distance, duration and easing as
 * before; it ends back on the element's normal styles, so it leaves nothing behind.
 */

const FLAG = 'reveal-on';
/** Same trigger line as before: an element counts as "in view" 8 % above the bottom edge. */
const BOTTOM_MARGIN = 0.08;

const pending = new Set<HTMLElement>();
let observer: IntersectionObserver | null = null;
let enabled = false;
let listening = false;
let frame = 0;

function show(el: HTMLElement) {
  if (!pending.delete(el)) return;
  observer?.unobserve(el);
  el.dataset.revealed = 'true';
  if (pending.size === 0) stopListening();
}

/** Geometry check: independent of IntersectionObserver. */
function sweep() {
  frame = 0;
  if (!enabled || pending.size === 0) return;
  try {
    const line = (window.innerHeight || document.documentElement.clientHeight) * (1 - BOTTOM_MARGIN);
    for (const el of Array.from(pending)) {
      const r = el.getBoundingClientRect();
      // Reached the trigger line and not already scrolled past the top. Blocks that are above the
      // viewport (restored scroll position, anchor jump) stay pending and animate when scrolled to.
      if (r.top < line && r.bottom > 0) show(el);
    }
  } catch {
    disable();
  }
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(sweep);
}

const onVisibility = () => {
  if (!document.hidden) schedule();
};

function startListening() {
  if (listening) return;
  listening = true;
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  window.addEventListener('load', schedule);
  window.addEventListener('pageshow', schedule);
  document.addEventListener('visibilitychange', onVisibility);
  // Web fonts change the height of text blocks: look again once they are in
  document.fonts?.ready.then(schedule).catch(() => undefined);
}

function stopListening() {
  if (!listening) return;
  listening = false;
  window.removeEventListener('scroll', schedule);
  window.removeEventListener('resize', schedule);
  window.removeEventListener('load', schedule);
  window.removeEventListener('pageshow', schedule);
  document.removeEventListener('visibilitychange', onVisibility);
  if (frame) cancelAnimationFrame(frame);
  frame = 0;
}

/** Turn the effect off for good: everything becomes visible at once. */
function disable() {
  enabled = false;
  document.documentElement.classList.remove(FLAG);
  observer?.disconnect();
  observer = null;
  pending.clear();
  stopListening();
}

/** Call once, before the first render. */
export function initReveal() {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) return;

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) if (entry.isIntersecting) show(entry.target as HTMLElement);
    },
    { rootMargin: `0px 0px -${BOTTOM_MARGIN * 100}% 0px`, threshold: 0 },
  );
  enabled = true;
  document.documentElement.classList.add(FLAG);
  // Motion switched off while the page is open: reveal everything immediately
  reduced.addEventListener('change', (e) => e.matches && disable());
}

/** Register an element; returns the cleanup. Safe to call when the engine is off (no-op). */
export function registerReveal(el: HTMLElement): () => void {
  if (!enabled || el.dataset.revealed) return () => undefined;
  pending.add(el);
  observer?.observe(el);
  startListening();
  schedule(); // the sweep covers the first screen even if no observer callback ever arrives
  return () => {
    pending.delete(el);
    observer?.unobserve(el);
    if (pending.size === 0) stopListening();
  };
}
