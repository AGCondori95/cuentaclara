import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils.ts';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ error, className, ...props }, ref) => (
    <div className="flex flex-col gap-1">
      <input
        ref={ref}
        className={cn(
          'h-10 w-full rounded-md border bg-(--surface-raised) px-3 text-sm text-(--text-primary) placeholder:text-(--text-muted) transition-colors',
          'focus:outline-none focus:ring-2 focus:ring-(--accent-ring) focus:border-(--accent)',
          error
            ? 'border-negative focus:ring-negative-bg'
            : 'border-(--border) hover:border-(--border-strong)',
          className,
        )}
        {...props}
      />
      {error ? <span className="text-xs text-negative">{error}</span> : null}
    </div>
  ),
);
Input.displayName = 'Input';
