import { IsNumber, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RecordWatchDto {
  @ApiProperty()
  @IsUUID()
  episodeId: string;

  @ApiProperty({ example: 120 })
  @IsNumber()
  progress: number;

  @ApiProperty({ example: 1440 })
  @IsNumber()
  duration: number;
}
