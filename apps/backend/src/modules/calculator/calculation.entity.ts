import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '../users/user.entity';
import type {
  CalculationStatus,
  DebtItem,
  FixedExpenses,
  IncomeItem,
} from './calculator.types';

@Entity('calculations')
export class Calculation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({
    name: 'user_id',
    foreignKeyConstraintName: 'FK_calculations_user',
  })
  user: User;

  @Column({ name: 'user_id' })
  userId: string;

  @Column({ type: 'jsonb' })
  incomes: IncomeItem[];

  @Column({ name: 'fixed_expenses', type: 'jsonb' })
  fixedExpenses: FixedExpenses;

  @Column({ type: 'jsonb' })
  debts: DebtItem[];

  @Column({ name: 'total_income', type: 'numeric', precision: 15, scale: 2 })
  totalIncome: number;

  @Column({
    name: 'total_fixed_expenses',
    type: 'numeric',
    precision: 15,
    scale: 2,
  })
  totalFixedExpenses: number;

  @Column({ name: 'total_debts', type: 'numeric', precision: 15, scale: 2 })
  totalDebts: number;

  @Column({ type: 'numeric', precision: 15, scale: 2 })
  available: number;

  @Column({
    name: 'available_percentage',
    type: 'numeric',
    precision: 5,
    scale: 2,
  })
  availablePercentage: number;

  @Column({ type: 'varchar', length: 20 })
  status: CalculationStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
