export interface IncomeItem {
  id: string;
  label: string;
  amount: number;
}

export interface FixedExpenses {
  rent: number;
  utilities: number;
  internet: number;
  transport: number;
  groceries: number;
  health: number;
  subscriptions: number;
}

export interface DebtItem {
  id: string;
  label: string;
  amount: number;
}

export type CalculationStatus = 'positive' | 'tight' | 'negative';

export interface Calculation {
  id: string;
  incomes: Omit<IncomeItem, 'id'>[];
  fixedExpenses: FixedExpenses;
  debts: Omit<DebtItem, 'id'>[];
  totalIncome: number;
  totalFixedExpenses: number;
  totalDebts: number;
  available: number;
  availablePercentage: number;
  status: CalculationStatus;
  advice: string;
  createdAt: string;
}

export interface WizardState {
  incomes: IncomeItem[];
  fixedExpenses: FixedExpenses;
  debts: DebtItem[];
}

export const DEFAULT_FIXED_EXPENSES: FixedExpenses = {
  rent: 0,
  utilities: 0,
  internet: 0,
  transport: 0,
  groceries: 0,
  health: 0,
  subscriptions: 0,
};
