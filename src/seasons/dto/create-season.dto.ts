import { IsString, IsOptional, IsNumber, IsEnum } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SeasonPeriod } from '@prisma/client';

export class CreateSeasonDto {
  @ApiPropertyOptional({ example: 'Second Season' })
  @IsString()
  @IsOptional()
  title?: string;

  @ApiPropertyOptional({ example: 'The beginning' })
  @IsString()
  @IsOptional()
  synopsis?: string;

  @ApiPropertyOptional({ example: 1 })
  @IsNumber()
  @IsOptional()
  order?: number;

  @ApiPropertyOptional({ enum: SeasonPeriod, example: SeasonPeriod.FALL })
  @IsEnum(SeasonPeriod)
  @IsOptional()
  seasonPeriod?: SeasonPeriod;

  @ApiPropertyOptional({ example: 2024 })
  @IsNumber()
  @IsOptional()
  seasonYear?: number;

  @ApiPropertyOptional({ example: 'https://example.com/poster.jpg' })
  @IsString()
  @IsOptional()
  posterUrl?: string;

  @ApiPropertyOptional({ example: 'https://youtu.be/abc123' })
  @IsString()
  @IsOptional()
  trailerUrl?: string;
}
