import type { LabelHTMLAttributes } from 'react';
import { cn } from '@/lib/utils.ts';

export function Label({ className, children, ...props }: LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label className={cn('text-sm font-medium text-(--text-primary)', className)} {...props}>
      {children}
    </label>
  );
}
