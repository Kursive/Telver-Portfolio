import { useCallback, type CSSProperties, type ReactNode } from 'react';
import { registerReveal } from '../../lib/reveal';

interface RevealProps {
  children: ReactNode;
  /** Rendered element: `li` keeps list markup valid */
  as?: 'div' | 'li';
  className?: string;
  /** Seconds before the block starts to appear (used for stagger) */
  delay?: number;
  /** Start offset in px (default 28) */
  y?: number;
}

/**
 * Fades + lifts content once when it scrolls into view.
 * The hidden/visible logic lives in `lib/reveal.ts` and `global.css` ([data-reveal]);
 * with reduced motion, without IntersectionObserver or without JS the content is simply visible.
 */
export function Reveal({ children, as = 'div', className, delay = 0, y }: RevealProps) {
  const Tag = as;
  // Stable callback ref: React 19 runs the returned cleanup on unmount (and in StrictMode re-mounts)
  const ref = useCallback((el: HTMLElement | null) => (el ? registerReveal(el) : undefined), []);
  const style: CSSProperties | undefined =
    delay || y !== undefined
      ? ({ '--reveal-delay': `${delay}s`, ...(y !== undefined ? { '--reveal-y': `${y}px` } : null) } as CSSProperties)
      : undefined;

  return (
    <Tag ref={ref as never} className={className} data-reveal="" style={style}>
      {children}
    </Tag>
  );
}
