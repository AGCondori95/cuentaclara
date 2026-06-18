import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import { ProjectStatus } from '../project.entity';

export class CreateProjectDto {
  @IsUUID()
  clientId: string;

  @IsString()
  @MinLength(2)
  @MaxLength(150)
  name: string;

  @IsString()
  @MaxLength(2000)
  @IsOptional()
  description?: string;

  @IsNumber()
  @Min(0)
  @IsOptional()
  agreedAmount?: number;

  @IsEnum(ProjectStatus)
  @IsOptional()
  status?: ProjectStatus;
}
