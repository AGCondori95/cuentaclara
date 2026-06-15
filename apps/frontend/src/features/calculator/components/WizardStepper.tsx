import { cn } from '@/lib/utils.ts';
import { Check } from 'lucide-react';

const STEPS = [
  { number: 1, label: 'Ingresos' },
  { number: 2, label: 'Gastos fijos' },
  { number: 3, label: 'Deudas' },
  { number: 4, label: 'Resultado' },
];

interface WizardStepperProps {
  currentStep: number;
}

export function WizardStepper({ currentStep }: WizardStepperProps) {
  return (
    <div className="flex items-center justify-between px-2">
      {STEPS.map((s, i) => {
        const done = currentStep > s.number;
        const active = currentStep === s.number;
        return (
          <div key={s.number} className="flex flex-1 items-center">
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={cn(
                  'flex size-9 items-center justify-center rounded-full border-2 text-sm font-bold transition-colors',
                  done && 'border-(--accent) bg-(--accent) text-white',
                  active && 'border-(--accent) bg-white text-(--accent)',
                  !done && !active && 'border-(--border) bg-white text-(--text-muted)',
                )}
              >
                {done ? <Check className="size-4" strokeWidth={3} /> : s.number}
              </div>
              <span
                className={cn(
                  'text-xs font-medium whitespace-nowrap',
                  active ? 'text-(--accent) font-semibold' : 'text-(--text-muted)',
                )}
              >
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={cn(
                  'mx-2 mb-5 h-0.5 flex-1 transition-colors',
                  currentStep > s.number ? 'bg-(--accent)' : 'bg-(--border)',
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
