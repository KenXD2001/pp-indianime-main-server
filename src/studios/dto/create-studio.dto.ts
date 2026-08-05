import { IsString, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateStudioDto {
  @ApiProperty({ example: 'Studio Pierrot' })
  @IsString()
  name: string;

  @ApiPropertyOptional({ example: 'https://example.com/logo.png' })
  @IsString()
  @IsOptional()
  logoUrl?: string;

  @ApiPropertyOptional({ example: 'https://studiopierrot.com' })
  @IsString()
  @IsOptional()
  website?: string;
}
