import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const Card = ({ className, children, padding = 'default', variant = 'low', ...props }) => {
  const paddings = {
    none: '',
    sm: 'p-3 sm:p-4',
    default: 'p-4 sm:p-5',
    lg: 'p-5 sm:p-6',
  };

  const variants = {
    lowest: 'bg-surface-container-lowest ghost-border shadow-none',
    low: 'bg-surface-container-low ghost-border shadow-sm',
    high: 'bg-surface-container-high ghost-border shadow-ambient',
    highest: 'bg-surface-container-highest ghost-border shadow-ambient',
    glass: 'bg-surface-container-low/80 backdrop-blur-3xl ghost-border shadow-ambient',
  };

  const baseClasses = 'rounded-3xl flex flex-col relative overflow-hidden transition-all duration-300';
  
  return (
    <div 
      className={twMerge(clsx(baseClasses, variants[variant], paddings[padding], className))} 
      {...props}
    >
      {children}
    </div>
  );
};
