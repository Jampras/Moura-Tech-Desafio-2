import React from 'react';

interface BotaoProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Botao: React.FC<BotaoProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  ...props
}) => {
  // Alterado rounded para rounded-md
  const baseStyles = "inline-flex items-center justify-center rounded-md font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]";

  const variants = {
    // Primary: Moura Blue
    primary: "bg-moura-blue text-white hover:bg-[#003882] shadow-sm border border-transparent focus:ring-moura-blue",

    // Secondary: Moura Yellow
    secondary: "bg-moura-yellow text-slate-900 hover:bg-[#e6bc00] shadow-sm border border-yellow-500/20 focus:ring-yellow-400 font-bold",

    // Danger
    danger: "bg-white text-red-600 border border-red-200 hover:bg-red-50 focus:ring-red-500",

    // Ghost
    ghost: "bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900",

    // Outline
    outline: "bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 hover:border-slate-400 shadow-sm"
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};