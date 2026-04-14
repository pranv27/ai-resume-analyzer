import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { clsx, clsx as cx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const variants = {
  primary: 'bg-primary-gradient text-on-primary-fixed shadow-ambient hover:glow-shadow transition-all duration-300 transform hover:-translate-y-1 font-semibold text-base',
  secondary: 'bg-surface-container-highest ghost-border hover:bg-surface-variant transition-colors duration-300 text-on-surface font-semibold text-base',
  disabled: 'bg-surface-container-highest text-secondary/50 cursor-not-allowed font-semibold text-base',
};

const sizes = {
  sm: 'px-4 py-2 rounded-full text-sm',
  md: 'px-6 py-3 rounded-full text-sm sm:text-base',
  lg: 'px-8 py-3.5 rounded-full text-base',
};

export const Button = forwardRef(({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  href, 
  to, 
  disabled, 
  children, 
  ...props 
}, ref) => {
  const baseClasses = 'inline-flex items-center justify-center gap-2 relative group';
  const variantClass = disabled ? variants.disabled : variants[variant];
  const classes = twMerge(clsx(baseClasses, variantClass, sizes[size], className));

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button 
      ref={ref} 
      className={classes} 
      disabled={disabled} 
      {...props}
    >
      {children}
    </button>
  );
});

Button.displayName = 'Button';
