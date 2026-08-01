import React from 'react';

interface Option {
  value: string;
  label: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: Option[];
  error?: string;
  icon?: React.ReactNode;
}

export const Select: React.FC<SelectProps> = ({
  label,
  options,
  error,
  icon,
  className = '',
  id,
  ...props
}) => {
  const uniqueId = id || `select_${Math.random().toString(36).substr(2, 9)}`;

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
        <select
          id={uniqueId}
          className={`
            w-full px-4 py-3 bg-brand-surface border rounded-md text-white font-sans text-sm transition-all duration-300 appearance-none cursor-pointer
            ${icon ? 'pl-11' : ''}
            ${error ? 'border-brand-danger focus:border-brand-danger' : 'border-brand-border focus:border-brand-primary'}
            hover:border-gray-500 outline-none
          `}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-brand-surface text-white py-2">
              {opt.label}
            </option>
          ))}
        </select>
        <div className="absolute right-4 pointer-events-none text-gray-400">
          <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
            <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
          </svg>
        </div>
      </div>
      {error && (
        <p className="text-xs text-brand-danger font-medium mt-1">
          {error}
        </p>
      )}
    </div>
  );
};
