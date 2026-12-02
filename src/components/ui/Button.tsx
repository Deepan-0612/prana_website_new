import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'glass' | 'quiet' | 'heroPrimary' | 'heroGlass';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#3B2654] text-[#FAF8FE] border border-[#3B2654] shadow-[0_10px_28px_-12px_rgba(40,25,58,0.45)] hover:bg-[#29183D] hover:border-[#29183D] hover:-translate-y-[1px]',
  glass:
    'prana-glass text-[#28193A] hover:bg-white/70 hover:-translate-y-[1px]',
  quiet:
    'bg-transparent text-[#28193A] border border-transparent hover:text-[#4A3960] px-1',
  heroPrimary:
    'bg-white text-[#28193A] border border-white/95 shadow-[0_14px_32px_-10px_rgba(0,0,0,0.4)] hover:bg-[#FAF8FE] hover:-translate-y-[1px]',
  heroGlass:
    'bg-white/15 text-white border border-white/50 backdrop-blur-md shadow-[0_10px_28px_-12px_rgba(0,0,0,0.32)] hover:bg-white/25 hover:border-white/75 hover:-translate-y-[1px]',
};

export function Button({
  variant = 'primary',
  className = '',
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  const paddingClass = variant === 'quiet' ? 'py-2.5' : 'px-7 py-3.5';

  return (
    <button
      type={type}
      className={`inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-full text-[0.875rem] font-normal tracking-[0.08em] whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] disabled:opacity-50 disabled:cursor-not-allowed ${paddingClass} ${VARIANT_CLASSES[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
