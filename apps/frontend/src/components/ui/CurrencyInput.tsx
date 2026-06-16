import { useState } from 'react';
import { cn } from '@/lib/utils.ts';

interface CurrencyInputProps {
  value: number;
  onChange: (value: number) => void;
  className?: string;
}

export function CurrencyInput({ value, onChange, className }: CurrencyInputProps) {
  const [focused, setFocused] = useState(false);

  const displayValue = focused
    ? value === 0
      ? ''
      : String(value)
    : value === 0
      ? ''
      : value.toLocaleString('es-AR');

  return (
    <div
      className={cn(
        'flex h-12 items-center rounded-md border bg-(--surface-raised) px-4 transition-colors',
        focused
          ? 'border-(--accent) ring-2 ring-(--accent-ring)'
          : 'border-(--border) hover:border-(--border-strong)',
        className,
      )}
    >
      <span className="mr-2 text-base font-semibold text-(--text-secondary)">$</span>
      <input
        type="text"
        inputMode="numeric"
        value={displayValue}
        placeholder="0"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e) => {
          const raw = e.target.value.replace(/\./g, '').replace(/[^0-9]/g, '');
          onChange(raw === '' ? 0 : parseInt(raw, 10));
        }}
        className="tnum min-w-0 flex-1 bg-transparent text-base font-semibold text-(--text-primary) outline-none placeholder:font-normal placeholder:text-(--text-muted)"
      />
      <span className="ml-2 text-sm text-(--text-muted)">ARS</span>
    </div>
  );
}
