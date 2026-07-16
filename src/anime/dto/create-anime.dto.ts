import { IsString, IsOptional, IsBoolean, IsArray, IsUUID } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateAnimeDto {
  @ApiProperty({ example: 'Naruto' })
  @IsString()
  title: string;

  @ApiPropertyOptional({ example: 'A story about a young ninja' })
  @IsString()
  @IsOptional()
  synopsis?: string;

  @ApiPropertyOptional({ example: 'http://example.com/poster.jpg' })
  @IsString()
  @IsOptional()
  posterUrl?: string;

  @ApiPropertyOptional({ example: 'http://example.com/banner.jpg' })
  @IsString()
  @IsOptional()
  bannerUrl?: string;

  @ApiPropertyOptional({ example: 'TV' })
  @IsString()
  @IsOptional()
  type?: string;

  @ApiPropertyOptional({ example: '2002-10-03' })
  @IsString()
  @IsOptional()
  releaseDate?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  status?: string;

  @ApiPropertyOptional()
  @IsArray()
  @IsUUID('4', { each: true })
  @IsOptional()
  genreIds?: string[];

  @ApiPropertyOptional()
  @IsUUID()
  @IsOptional()
  studioId?: string;
}
