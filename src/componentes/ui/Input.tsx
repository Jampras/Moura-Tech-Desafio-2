import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  prefixIcon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({ label, error, prefixIcon, className = '', ...props }) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wide">
          {label}
        </label>
      )}
      <div className="relative group">
        {prefixIcon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-moura-blue transition-colors">
            {prefixIcon}
          </div>
        )}
        <input
          className={`w-full rounded-md border border-slate-300 bg-white ${prefixIcon ? 'pl-10' : 'px-3'} py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-moura-blue/10 focus:border-moura-blue disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500 transition-all shadow-sm hover:border-slate-400 ${error ? 'border-red-500 focus:ring-red-200 focus:border-red-500' : ''
            } ${className}`}
          {...props}
        />
      </div>
      {error && (
        <p className="mt-1.5 text-xs text-red-600 font-medium flex items-center gap-1">
          <span className="w-1 h-1 rounded-full bg-red-600 inline-block"></span> {error}
        </p>
      )}
    </div>
  );
};