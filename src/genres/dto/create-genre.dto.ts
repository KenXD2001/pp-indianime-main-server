import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateGenreDto {
  @ApiProperty({ example: 'Action' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'action' })
  @IsString()
  slug: string;
}
