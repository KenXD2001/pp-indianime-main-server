import {
  IsString,
  IsOptional,
  IsArray,
  ValidateNested,
  IsNumber,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

class AssetDto {
  @ApiProperty({ example: '720' })
  @IsString()
  quality: string;

  @ApiProperty({ example: 'https://s3.../processed/ep1/720/master.m3u8' })
  @IsString()
  playlistUrl: string;

  @ApiPropertyOptional({ example: 524288000 })
  @IsNumber()
  @IsOptional()
  fileSize?: number;
}

export class UpdateEpisodeStatusDto {
  @ApiProperty({
    example: 'COMPLETED',
    enum: ['PENDING', 'PROCESSING', 'COMPLETED', 'FAILED'],
  })
  @IsString()
  processingStatus: string;

  @ApiPropertyOptional({ type: [AssetDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AssetDto)
  @IsOptional()
  assets?: AssetDto[];

  @ApiPropertyOptional({
    example: 'https://s3.../thumbnails/ep1/thumbnail.jpg',
  })
  @IsString()
  @IsOptional()
  thumbnailUrl?: string;
}
