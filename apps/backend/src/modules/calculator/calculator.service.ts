import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Calculation } from './calculation.entity';
import { Repository } from 'typeorm';
import { CreateCalculationDto } from './dto/create-calculation.dto';
import { computeCalculation } from './calculator.logic';

@Injectable()
export class CalculatorService {
  constructor(
    @InjectRepository(Calculation)
    private readonly calculationsRepo: Repository<Calculation>,
  ) {}

  async create(
    userId: string,
    dto: CreateCalculationDto,
  ): Promise<Calculation> {
    const result = computeCalculation(
      dto.incomes,
      dto.fixedExpenses,
      dto.debts,
    );

    const calculation = this.calculationsRepo.create({
      userId,
      incomes: dto.incomes,
      fixedExpenses: dto.fixedExpenses,
      debts: dto.debts,
      ...result,
    });

    return this.calculationsRepo.save(calculation);
  }

  async findAll(userId: string): Promise<Calculation[]> {
    return this.calculationsRepo.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(userId: string, id: string): Promise<Calculation> {
    const calculation = await this.calculationsRepo.findOne({
      where: { id, userId },
    });
    if (!calculation) throw new NotFoundException('Calculation not found');
    return calculation;
  }
}
