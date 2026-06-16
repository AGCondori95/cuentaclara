import type { useCalculatorWizard } from '@/features/calculator/hooks/useCalculatorWizard.ts';
import type { FixedExpenses } from '@/types/calculator.ts';
import { CurrencyInput } from '@/components/ui/CurrencyInput.tsx';
import { formatARS } from '@/lib/formatters.ts';
import { Button } from '@/components/ui/Button.tsx';

type Props = ReturnType<typeof useCalculatorWizard>;

const EXPENSE_FIELDS: { key: keyof FixedExpenses; label: string; color: string }[] = [
  { key: 'rent', label: 'Alquiler', color: '#16A34A' },
  { key: 'utilities', label: 'Servicios (luz/gas)', color: '#D97706' },
  { key: 'internet', label: 'Internet & Celular', color: '#2563EB' },
  { key: 'transport', label: 'Transporte', color: '#6B7280' },
  { key: 'groceries', label: 'Supermercado', color: '#16A34A' },
  { key: 'health', label: 'Salud / Obra social', color: '#DC2626' },
  { key: 'subscriptions', label: 'Suscripciones', color: '#7C3AED' },
];

export function Step2FixedExpenses({ state, updateFixedExpense, nextStep, prevStep }: Props) {
  const total = Object.values(state.fixedExpenses).reduce((s, v) => s + (v ?? 0), 0);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-(--accent)">Paso 2 de 4</p>
        <h2 className="mt-1 text-xl font-bold text-(--text-primary)">Gastos fijos</h2>
        <p className="mt-1 text-sm text-(--text-secondary)">
          Lo que pagás sí o sí todos los meses. Dejá en blanco lo que no aplique.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {EXPENSE_FIELDS.map(({ key, label, color }) => (
          <div key={key}>
            <div className="mb-1.5 flex items-center gap-2">
              <span className="size-2.5 rounded-full shrink-0" style={{ backgroundColor: color }} />
              <span className="text-sm font-medium text-(--text-primary)">{label}</span>
            </div>
            <CurrencyInput
              value={state.fixedExpenses[key]}
              onChange={(v) => updateFixedExpense(key, v)}
            />
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-(--border) pt-3">
        <span className="text-sm text-(--text-secondary)">Total gastos fijos</span>
        <span className="tnum text-base font-bold text-(--text-primary)">{formatARS(total)}</span>
      </div>

      <div className="flex justify-between border-t border-(--border) pt-4">
        <Button variant="secondary" onClick={prevStep}>
          ← Anterior
        </Button>
        <Button onClick={nextStep}>Siguiente →</Button>
      </div>
    </div>
  );
}
