import React from 'react';
import { motion } from 'motion/react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-display font-black tracking-wider uppercase transition-all duration-300 rounded-md focus:outline-none cursor-pointer';
  
  const variants = {
    primary: 'bg-brand-primary text-black hover:bg-white hover:text-black border border-brand-primary active:scale-[0.98] shadow-[0_0_15px_rgba(215,255,0,0.15)] hover:shadow-[0_0_25px_rgba(215,255,0,0.3)]',
    secondary: 'bg-brand-secondary text-black hover:bg-white hover:text-black border border-brand-secondary active:scale-[0.98] shadow-[0_0_15px_rgba(0,240,255,0.15)]',
    accent: 'bg-brand-accent text-white hover:bg-white hover:text-black border border-brand-accent active:scale-[0.98]',
    outline: 'bg-transparent border border-brand-border text-white hover:border-brand-primary hover:text-brand-primary hover:bg-brand-primary/5',
    danger: 'bg-brand-danger text-white hover:bg-white hover:text-black border border-brand-danger',
    ghost: 'bg-transparent text-white hover:bg-brand-surface border border-transparent'
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs uppercase tracking-wider',
    md: 'px-6 py-3 text-sm uppercase tracking-wider',
    lg: 'px-8 py-4 text-base uppercase tracking-wider'
  };

  const disabledStyles = 'opacity-40 cursor-not-allowed active:scale-100 shadow-none hover:bg-initial hover:text-initial';

  return (
    <motion.button
      whileHover={disabled || isLoading ? {} : { scale: 1.02 }}
      whileTap={disabled || isLoading ? {} : { scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${disabled || isLoading ? disabledStyles : ''} ${className}`}
      disabled={disabled || isLoading}
      {...(props as any)}
    >
      {isLoading ? (
        <span className="flex items-center gap-2">
          <svg className="animate-spin h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          Carregando...
        </span>
      ) : (
        children
      )}
    </motion.button>
  );
};
