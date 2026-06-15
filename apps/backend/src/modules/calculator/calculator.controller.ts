import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CalculatorService } from './calculator.service';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { User } from '../users/user.entity';
import { CreateCalculationDto } from './dto/create-calculation.dto';

@Controller('calculator')
@UseGuards(JwtAuthGuard)
export class CalculatorController {
  constructor(private readonly calculatorService: CalculatorService) {}

  @Post()
  create(@CurrentUser() user: User, @Body() dto: CreateCalculationDto) {
    return this.calculatorService.create(user.id, dto);
  }

  @Get()
  findAll(@CurrentUser() user: User) {
    return this.calculatorService.findAll(user.id);
  }

  @Get(':id')
  findOne(@CurrentUser() user: User, @Param('id') id: string) {
    return this.calculatorService.findOne(user.id, id);
  }
}
