import type { Calculation, DebtItem, FixedExpenses, IncomeItem } from '@/types/calculator.ts';
import { api } from '@/lib/api.ts';

export interface CreateCalculationPayload {
  incomes: Omit<IncomeItem, 'id'>[];
  fixedExpenses: FixedExpenses;
  debts: Omit<DebtItem, 'id'>[];
}

export const calculatorApi = {
  create: (payload: CreateCalculationPayload) =>
    api.post<Calculation>('/calculator', payload, true),
  list: () => api.get<Calculation[]>('/calculator'),
  getOne: (id: string) => api.get<Calculation>(`/calculator/${id}`),
};
