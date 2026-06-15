import {
  IsArray,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class IncomeItemDto {
  @IsString()
  label: string;

  @IsNumber()
  @Min(0)
  amount: number;
}

export class FixedExpensesDto {
  @IsNumber() @Min(0) @IsOptional() rent: number = 0;
  @IsNumber() @Min(0) @IsOptional() utilities: number = 0;
  @IsNumber() @Min(0) @IsOptional() internet: number = 0;
  @IsNumber() @Min(0) @IsOptional() transport: number = 0;
  @IsNumber() @Min(0) @IsOptional() groceries: number = 0;
  @IsNumber() @Min(0) @IsOptional() health: number = 0;
  @IsNumber() @Min(0) @IsOptional() subscriptions: number = 0;
}

export class DebtItemDto {
  @IsString()
  label: string;

  @IsNumber()
  @Min(0)
  amount: number;
}

export class CreateCalculationDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => IncomeItemDto)
  incomes: IncomeItemDto[];

  @ValidateNested()
  @Type(() => FixedExpensesDto)
  fixedExpenses: FixedExpensesDto;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DebtItemDto)
  debts: DebtItemDto[];
}
