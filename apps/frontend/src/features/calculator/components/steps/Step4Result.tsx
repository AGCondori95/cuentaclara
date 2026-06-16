import type { useCalculatorWizard } from '@/features/calculator/hooks/useCalculatorWizard.ts';
import { useNavigate } from '@tanstack/react-router';
import { useState } from 'react';
import type { Calculation } from '@/types/calculator.ts';
import { calculatorApi } from '@/features/calculator/calculator.api.ts';
import { formatARS, formatPercent } from '@/lib/formatters.ts';
import { Button } from '@/components/ui/Button.tsx';

type Props = Pick<ReturnType<typeof useCalculatorWizard>, 'state' | 'prevStep'>;

function computeLocal(state: Props['state']) {
  const totalIncome = state.incomes.reduce((s, i) => s + i.amount, 0);
  const totalFixedExpenses = Object.values(state.fixedExpenses).reduce((s, v) => s + (v ?? 0), 0);
  const totalDebts = state.debts.reduce((s, d) => s + d.amount, 0);
  const available = totalIncome - totalFixedExpenses - totalDebts;
  const availablePercentage = totalIncome > 0 ? (available / totalIncome) * 100 : 0;
  const status = available < 0 ? 'negative' : availablePercentage < 10 ? 'tight' : 'positive';
  return { totalIncome, totalFixedExpenses, totalDebts, available, availablePercentage, status };
}

const STATUS_CONFIG = {
  positive: {
    label: 'Balance positivo',
    dot: 'bg-[var(--color-positive)]',
    text: 'text-[var(--color-positive)]',
    bg: 'bg-[var(--color-positive-bg)]',
  },
  tight: {
    label: 'Tu colchón es chico',
    dot: 'bg-[var(--color-warning-fg)]',
    text: 'text-[var(--color-warning-fg)]',
    bg: 'bg-[var(--color-warning-bg)]',
  },
  negative: {
    label: 'Balance negativo',
    dot: 'bg-[var(--color-negative)]',
    text: 'text-[var(--color-negative)]',
    bg: 'bg-[var(--color-negative-bg)]',
  },
} as const;

export function Step4Result({ state, prevStep }: Props) {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState<Calculation | null>(null);
  const [error, setError] = useState<string | null>(null);

  const result = computeLocal(state);
  const cfg = STATUS_CONFIG[result.status as keyof typeof STATUS_CONFIG];

  async function handleSave() {
    setSaving(true);
    setError(null);
    try {
      const payload = {
        incomes: state.incomes.map(({ label, amount }) => ({ label, amount })),
        fixedExpenses: state.fixedExpenses,
        debts: state.debts.map(({ label, amount }) => ({ label, amount })),
      };
      const calculation = await calculatorApi.create(payload);
      setSaved(calculation);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al guardar');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <p className="text-xs font-semibold uppercase tracking-wide text-(--accent)">Resultado</p>

      {/* Hero */}
      <div className="flex flex-col items-center gap-3 py-4">
        <p className="text-sm text-(--text-secondary)">Te queda disponible este mes</p>
        <p className={`tnum text-5xl font-extrabold ${cfg.text}`}>{formatARS(result.available)}</p>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${cfg.bg} ${cfg.text}`}
        >
          <span className={`size-2 rounded-full ${cfg.dot}`} />
          {cfg.label}
        </span>
      </div>

      {/* Breakdown */}
      <div className="flex flex-col gap-3 rounded-lg border border-(--border) p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-positive" />
            <span className="text-sm text-(--text-secondary)">Ingresos</span>
          </div>
          <span className="tnum text-sm font-semibold text-positive">
            {formatARS(result.totalIncome)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-amber-500" />
            <span className="text-sm text-(--text-secondary)">Gastos fijos</span>
          </div>
          <span className="tnum text-sm font-semibold text-(--text-primary)">
            −{formatARS(result.totalFixedExpenses)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-negative" />
            <span className="text-sm text-(--text-secondary)">Deudas</span>
          </div>
          <span className="tnum text-sm font-semibold text-(--text-primary)">
            −{formatARS(result.totalDebts)}
          </span>
        </div>
        <div className="flex items-center justify-between border-t border-(--border) pt-3">
          <span className="text-sm font-bold text-(--text-primary)">Disponible</span>
          <span className={`tnum text-sm font-bold ${cfg.text}`}>
            {formatARS(result.available)}
          </span>
        </div>
      </div>

      {/* Advice */}
      {result.status !== 'positive' && (
        <div className={`flex items-start gap-3 rounded-lg p-4 ${cfg.bg}`}>
          <span className={`mt-0.5 size-2.5 rounded-full shrink-0 ${cfg.dot}`} />
          <div>
            <p className={`text-sm font-semibold ${cfg.text}`}>{cfg.label}</p>
            <p className="mt-0.5 text-sm text-(--text-secondary)">
              Te queda un {formatPercent(result.availablePercentage)} del ingreso.
              {result.status === 'tight' && ' Apuntá a guardar al menos un 10% para imprevistos.'}
            </p>
          </div>
        </div>
      )}

      {error && (
        <p className="rounded-md bg-negative-bg px-3 py-2 text-sm text-negative-fg">{error}</p>
      )}

      <div className="flex justify-between border-t border-(--border) pt-4">
        <Button variant="secondary" onClick={prevStep}>
          ← Anterior
        </Button>
        {saved ? (
          <Button onClick={() => navigate({ to: '/dashboard' })}>Ver mi dashboard</Button>
        ) : (
          <Button onClick={handleSave} loading={saving}>
            Guardar resultado
          </Button>
        )}
      </div>
    </div>
  );
}
