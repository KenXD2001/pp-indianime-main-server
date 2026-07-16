import { IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class GeneratePlaybackTokenDto {
  @ApiProperty()
  @IsUUID()
  episodeId: string;
}
