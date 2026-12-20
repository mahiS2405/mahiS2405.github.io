import type { MouseEvent, ReactNode } from 'react';

export function ArrowTrack() {
  return (
    <span className="ar-track" aria-hidden="true">
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

interface PillButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  variant?: 'dark' | 'acc' | 'light';
  size?: 'md' | 'sm';
  external?: boolean;
  download?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function PillButton({
  children,
  href,
  onClick,
  variant = 'dark',
  size = 'md',
  external = false,
  download = false,
  className = '',
  ariaLabel,
}: PillButtonProps) {
  const classes = [
    'btn',
    variant === 'acc' ? 'acc' : variant === 'light' ? 'light' : '',
    size === 'sm' ? 'sm' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <span>{children}</span>
      <span className="btn-ic">
        <ArrowTrack />
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={classes}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer noopener' : undefined}
        download={download || undefined}
        aria-label={ariaLabel}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes} aria-label={ariaLabel}>
      {content}
    </button>
  );
}
