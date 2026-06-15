import { useState } from 'react';
import {
  type DebtItem,
  DEFAULT_FIXED_EXPENSES,
  type FixedExpenses,
  type IncomeItem,
  type WizardState,
} from '@/types/calculator.ts';

function makeId(): string {
  return crypto.randomUUID();
}

export function useCalculatorWizard() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [state, setState] = useState<WizardState>({
    incomes: [{ id: makeId(), label: 'Sueldo', amount: 0 }],
    fixedExpenses: { ...DEFAULT_FIXED_EXPENSES },
    debts: [],
  });

  function nextStep() {
    setStep((s) => Math.min(s + 1, 4) as 1 | 2 | 3 | 4);
  }

  function prevStep() {
    setStep((s) => Math.max(s - 1, 1) as 1 | 2 | 3 | 4);
  }

  function addIncome() {
    setState((s) => ({ ...s, incomes: [...s.incomes, { id: makeId(), label: '', amount: 0 }] }));
  }

  function updateIncome(id: string, field: keyof Omit<IncomeItem, 'id'>, value: string | number) {
    setState((s) => ({
      ...s,
      incomes: s.incomes.map((i) => (i.id === id ? { ...i, [field]: value } : i)),
    }));
  }

  function removeIncome(id: string) {
    setState((s) => ({ ...s, incomes: s.incomes.filter((i) => i.id !== id) }));
  }

  function updateFixedExpense(field: keyof FixedExpenses, value: number) {
    setState((s) => ({ ...s, fixedExpenses: { ...s.fixedExpenses, [field]: value } }));
  }

  function addDebt() {
    setState((s) => ({
      ...s,
      debts: [...s.debts, { id: makeId(), label: '', amount: 0 }],
    }));
  }

  function updateDebt(id: string, field: keyof Omit<DebtItem, 'id'>, value: string | number) {
    setState((s) => ({
      ...s,
      debts: s.debts.map((d) => (d.id === id ? { ...d, [field]: value } : d)),
    }));
  }

  function removeDebt(id: string) {
    setState((s) => ({ ...s, debts: s.debts.filter((d) => d.id !== id) }));
  }

  return {
    step,
    state,
    nextStep,
    prevStep,
    addIncome,
    updateIncome,
    removeIncome,
    updateFixedExpense,
    addDebt,
    updateDebt,
    removeDebt,
  };
}
