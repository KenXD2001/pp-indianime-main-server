import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTagDto {
  @ApiProperty({ example: 'Isekai' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'isekai' })
  @IsString()
  slug: string;
}
