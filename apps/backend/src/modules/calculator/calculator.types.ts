export interface IncomeItem {
  label: string;
  amount: number;
  clientId?: string | null;
  projectId?: string | null;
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
  label: string;
  amount: number;
}

export type CalculationStatus = 'positive' | 'tight' | 'negative';

export interface CalculationResult {
  totalIncome: number;
  totalFixedExpenses: number;
  totalDebts: number;
  available: number;
  availablePercentage: number;
  status: CalculationStatus;
  advice: string;
}
