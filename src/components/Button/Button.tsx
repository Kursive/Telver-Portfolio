import type { MouseEventHandler, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Mail, Send } from 'lucide-react';
import styles from './Button.module.css';

type IconName = 'arrow' | 'out' | 'down' | 'telegram' | 'mail' | 'check' | 'none';

interface ButtonProps {
  children: ReactNode;
  /** Internal route (React Router) */
  to?: string;
  /** External URL or mailto: */
  href?: string;
  variant?: 'primary' | 'ghost';
  icon?: IconName;
  className?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  /** Optional UI state exposed as data-state (e.g. "done" after a successful copy) */
  state?: string;
}

const ICONS = {
  arrow: ArrowRight,
  out: ArrowUpRight,
  down: ArrowDown,
  telegram: Send,
  mail: Mail,
  check: Check,
} as const;

/** Sharp-cornered CTA. Renders a router <Link>, an <a> or a <button> depending on props. */
export function Button({ children, to, href, variant = 'primary', icon = 'arrow', className, onClick, state }: ButtonProps) {
  const Icon = icon === 'none' ? null : ICONS[icon];
  const cls = [styles.btn, styles[variant], className].filter(Boolean).join(' ');
  const inner = (
    <>
      <span className={styles.text}>{children}</span>
      {Icon && (
        <span className={styles.icon} aria-hidden="true">
          <Icon size={18} strokeWidth={1.75} />
        </span>
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={cls} onClick={onClick} data-state={state}>
        {inner}
      </Link>
    );
  }
  if (href) {
    const external = /^https?:/i.test(href);
    return (
      <a
        href={href}
        className={cls}
        onClick={onClick}
        data-state={state}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {inner}
      </a>
    );
  }
  return (
    <button type="button" className={cls} onClick={onClick} data-state={state}>
      {inner}
    </button>
  );
}
