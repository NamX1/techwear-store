import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Button = ({ className, variant = 'primary', ...props }: any) => {
  const variants = {
    primary: 'bg-slate-900 text-white hover:bg-slate-800',
    outline: 'border border-slate-200 hover:bg-slate-50 text-slate-900',
    ghost: 'hover:bg-slate-100 text-slate-700',
  };
  return (
    <button 
      className={cn("px-4 py-2 rounded-xl font-medium transition-all active:scale-95 disabled:opacity-50", variants[variant as keyof typeof variants], className)} 
      {...props} 
    />
  );
};

export const Badge = ({ children, className }: any) => (
  <span className={cn("px-2 py-0.5 text-xs font-semibold rounded-full", className)}>{children}</span>
);