import {
  IsString,
  IsOptional,
  IsArray,
  IsUUID,
  IsNumber,
  IsEnum,
  Min,
  Max,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { AnimeFormat, AnimeSource, CountryOfOrigin } from '@prisma/client';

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

  @ApiPropertyOptional({ enum: AnimeFormat, example: AnimeFormat.TV })
  @IsEnum(AnimeFormat)
  @IsOptional()
  format?: AnimeFormat;

  @ApiPropertyOptional({ example: '2002-10-03' })
  @IsString()
  @IsOptional()
  releaseDate?: string;

  @ApiPropertyOptional({ example: 2002 })
  @IsNumber()
  @IsOptional()
  seasonYear?: number;

  @ApiPropertyOptional({ example: 24, description: 'Total number of episodes' })
  @IsNumber()
  @Min(0)
  @IsOptional()
  totalEpisodes?: number;

  @ApiPropertyOptional({ example: 8.5, description: 'Average rating (0-10)' })
  @IsNumber()
  @Min(0)
  @Max(10)
  @IsOptional()
  averageRating?: number;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  status?: string;

  @ApiPropertyOptional({ enum: AnimeSource, example: AnimeSource.MANGA })
  @IsEnum(AnimeSource)
  @IsOptional()
  source?: AnimeSource;

  @ApiPropertyOptional({
    enum: CountryOfOrigin,
    example: CountryOfOrigin.JAPAN,
  })
  @IsEnum(CountryOfOrigin)
  @IsOptional()
  countryOfOrigin?: CountryOfOrigin;

  @ApiPropertyOptional()
  @IsArray()
  @IsUUID('4', { each: true })
  @IsOptional()
  genreIds?: string[];

  @ApiPropertyOptional()
  @IsArray()
  @IsUUID('4', { each: true })
  @IsOptional()
  tagIds?: string[];

  @ApiPropertyOptional()
  @IsUUID()
  @IsOptional()
  studioId?: string;
}
