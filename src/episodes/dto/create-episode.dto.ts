import { IsString, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ProcessingStatus } from '@prisma/client';

export class CreateEpisodeDto {
  @ApiProperty({ example: 1 })
  @IsNumber()
  episodeNumber: number;

  @ApiProperty({ example: 'The Beginning' })
  @IsString()
  title: string;

  @ApiPropertyOptional({ example: 'Naruto learns about his past' })
  @IsString()
  @IsOptional()
  synopsis?: string;

  @ApiPropertyOptional({ example: 1440 })
  @IsNumber()
  @IsOptional()
  duration?: number;

  @ApiPropertyOptional({ example: 'http://example.com/thumbnail.jpg' })
  @IsString()
  @IsOptional()
  thumbnailUrl?: string;

  @ApiPropertyOptional({ enum: ProcessingStatus })
  @IsOptional()
  processingStatus?: ProcessingStatus;
}
