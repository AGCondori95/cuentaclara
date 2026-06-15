import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils.ts';

export function Card({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'bg-(--surface-raised) rounded-xl shadow-(--shadow-md) border border-(--border)',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
