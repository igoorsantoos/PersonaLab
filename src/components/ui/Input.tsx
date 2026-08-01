import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: React.ReactNode;
  error?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  icon,
  error,
  className = '',
  id,
  ...props
}) => {
  const uniqueId = id || `input_${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label htmlFor={uniqueId} className="text-xs uppercase font-semibold tracking-wider text-gray-400 font-display">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {icon && (
          <div className="absolute left-4 text-gray-500 pointer-events-none">
            {icon}
          </div>
        )}
        <input
          id={uniqueId}
          className={`
            w-full px-4 py-3 bg-brand-surface border rounded-md text-white font-sans text-sm transition-all duration-300
            ${icon ? 'pl-11' : ''}
            ${error ? 'border-brand-danger focus:border-brand-danger focus:shadow-[0_0_10px_rgba(239,68,68,0.2)]' : 'border-brand-border focus:border-brand-primary focus:shadow-[0_0_15px_rgba(215,255,0,0.15)]'}
            hover:border-gray-500 outline-none placeholder-gray-600
            ${className}
          `}
          {...props}
        />
      </div>
      {error && (
        <p className="text-xs text-brand-danger font-medium mt-1">
          {error}
        </p>
      )}
    </div>
  );
};
