import type { useCalculatorWizard } from '@/features/calculator/hooks/useCalculatorWizard.ts';
import { Plus, X } from 'lucide-react';
import { CurrencyInput } from '@/components/ui/CurrencyInput.tsx';
import { Button } from '@/components/ui/Button.tsx';

type Props = ReturnType<typeof useCalculatorWizard>;

export function Step1Incomes({ state, addIncome, updateIncome, removeIncome, nextStep }: Props) {
  const canContinue = state.incomes.length > 0 && state.incomes.every((i) => i.amount > 0);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-(--accent)">Paso 1 de 4</p>
        <h2 className="mt-1 text-xl font-bold text-(--text-primary)">Tus ingresos</h2>
        <p className="mt-1 text-sm text-(--text-secondary)">
          Sumá todo lo que entra este mes: sueldo, changas, alquileres que cobrás.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {state.incomes.map((income) => (
          <div key={income.id} className="rounded-lg border border-(--border) p-4">
            <div className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-positive shrink-0" />
              <input
                type="text"
                value={income.label}
                onChange={(e) => updateIncome(income.id, 'label', e.target.value)}
                placeholder="Nombre del ingreso"
                className="flex-1 bg-transparent text-sm font-medium text-(--text-primary) outline-none placeholder:text-(--text-muted)"
              />
              {state.incomes.length > 1 && (
                <button
                  onClick={() => removeIncome(income.id)}
                  className="text-(--text-muted) hover:text-negative transition-colors"
                >
                  <X className="size-4" />
                </button>
              )}
            </div>
            <div className="mt-3">
              <CurrencyInput
                value={income.amount}
                onChange={(v) => updateIncome(income.id, 'amount', v)}
              />
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={addIncome}
        className="flex items-center gap-2 text-sm font-semibold text-(--accent) hover:opacity-80 transition-opacity"
      >
        <Plus className="size-4" /> Agregar ingreso
      </button>

      <div className="flex justify-end border-t border-(--border) pt-4">
        <Button onClick={nextStep} disabled={!canContinue}>
          Siguiente →
        </Button>
      </div>
    </div>
  );
}
