import type { useCalculatorWizard } from '@/features/calculator/hooks/useCalculatorWizard.ts';
import { Plus, X } from 'lucide-react';
import { CurrencyInput } from '@/components/ui/CurrencyInput.tsx';
import { formatARS } from '@/lib/formatters.ts';
import { Button } from '@/components/ui/Button.tsx';

type Props = ReturnType<typeof useCalculatorWizard>;

export function Step3Debts({ state, addDebt, updateDebt, removeDebt, nextStep, prevStep }: Props) {
  const total = state.debts.reduce((s, d) => s + d.amount, 0);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-(--accent)">Paso 3 de 4</p>
        <h2 className="mt-1 text-xl font-bold text-(--text-primary)">Deudas y cuotas</h2>
        <p className="mt-1 text-sm text-(--text-secondary)">
          Cuotas de tarjetas, préstamos y todo lo que estés pagando en partes.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {state.debts.map((debt) => (
          <div key={debt.id} className="rounded-lg border border-(--border) p-4">
            <div className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-negative shrink-0" />
              <input
                type="text"
                value={debt.label}
                onChange={(e) => updateDebt(debt.id, 'label', e.target.value)}
                placeholder="Nombre de la deuda"
                className="flex-1 bg-transparent text-sm font-medium text-(--text-primary) outline-none placeholder:text-(--text-muted)"
              />
              <button
                onClick={() => removeDebt(debt.id)}
                className="text-(--text-muted) hover:text-negative transition-colors"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="mt-3">
              <CurrencyInput
                value={debt.amount}
                onChange={(v) => updateDebt(debt.id, 'amount', v)}
              />
            </div>
          </div>
        ))}

        {state.debts.length === 0 && (
          <p className="text-sm text-(--text-muted) text-center py-4">
            Sin deudas este mes. ¡Bien!
          </p>
        )}
      </div>

      <button
        onClick={addDebt}
        className="flex items-center gap-2 text-sm font-semibold text-(--accent) hover:opacity-80 transition-opacity"
      >
        <Plus className="size-4" /> Agregar deuda
      </button>

      {state.debts.length > 0 && (
        <div className="flex items-center justify-between border-t border-(--border) pt-3">
          <span className="text-sm text-(--text-secondary)">Total deudas</span>
          <span className="tnum text-base font-bold text-negative">{formatARS(total)}</span>
        </div>
      )}

      <div className="flex justify-between border-t border-(--border) pt-4">
        <Button variant="secondary" onClick={prevStep}>
          ← Anterior
        </Button>
        <Button onClick={nextStep}>Siguiente →</Button>
      </div>
    </div>
  );
}
