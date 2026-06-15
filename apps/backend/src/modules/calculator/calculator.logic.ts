import {
  CalculationResult,
  CalculationStatus,
  DebtItem,
  FixedExpenses,
  IncomeItem,
} from './calculator.types';

export function computeCalculation(
  incomes: IncomeItem[],
  fixedExpenses: FixedExpenses,
  debts: DebtItem[],
): CalculationResult {
  const totalIncome = incomes.reduce((sum, i) => sum + i.amount, 0);
  const totalFixedExpenses =
    (fixedExpenses.rent ?? 0) +
    (fixedExpenses.utilities ?? 0) +
    (fixedExpenses.internet ?? 0) +
    (fixedExpenses.transport ?? 0) +
    (fixedExpenses.groceries ?? 0) +
    (fixedExpenses.health ?? 0) +
    (fixedExpenses.subscriptions ?? 0);
  const totalDebts = debts.reduce((sum, d) => sum + d.amount, 0);
  const available = totalIncome - totalFixedExpenses - totalDebts;
  const availablePercentage =
    totalIncome > 0 ? (available / totalIncome) * 100 : 0;

  const status: CalculationStatus =
    available < 0
      ? 'negative'
      : availablePercentage < 10
        ? 'tight'
        : 'positive';

  const advice = buildAdvice(status, availablePercentage);

  return {
    totalIncome,
    totalFixedExpenses,
    totalDebts,
    available,
    availablePercentage,
    status,
    advice,
  };
}

function buildAdvice(status: CalculationStatus, pct: number): string {
  const pctStr = Math.abs(pct).toFixed(1).replace('.', ',');
  if (status === 'negative')
    return 'Tus gastos superan tus ingresos este mes. Revisá qué podés reducir.';
  if (status === 'tight')
    return `Tu colchón es chico. Te queda un ${pctStr}% del ingreso. Apuntá a guardar al menos un 10% para imprevistos.`;
  return `Buen mes. Tenés un ${pctStr}% disponible sobre tu ingreso total.`;
}
