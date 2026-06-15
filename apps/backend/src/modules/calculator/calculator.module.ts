import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Calculation } from './calculation.entity';
import { CalculatorService } from './calculator.service';
import { CalculatorController } from './calculator.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Calculation])],
  providers: [CalculatorService],
  controllers: [CalculatorController],
})
export class CalculatorModule {}
