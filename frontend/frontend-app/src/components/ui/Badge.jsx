import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const variants = {
  blue: 'bg-logic-blue/10 text-logic-blue',
  orange: 'bg-primary/10 text-primary',
  surface: 'bg-surface-container-high text-secondary',
};

const pulseGlowColors = {
  blue: 'bg-logic-blue',
  orange: 'bg-primary animate-pulse-glow',
  surface: 'bg-secondary',
};

export const Badge = ({ children, className, variant = 'blue', showPulse = true }) => {
  const baseClasses = 'inline-flex items-center gap-2 px-3 py-1.5 rounded-full ghost-border';
  
  return (
    <div className={twMerge(clsx(baseClasses, variants[variant], className))}>
      {showPulse && <span className={clsx("w-2 h-2 rounded-full", pulseGlowColors[variant])}></span>}
      <span className="text-xs font-semibold tracking-wide uppercase">{children}</span>
    </div>
  );
};
