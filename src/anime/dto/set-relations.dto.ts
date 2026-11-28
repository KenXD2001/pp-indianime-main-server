import {
  IsArray,
  IsEnum,
  IsInt,
  IsOptional,
  IsUUID,
  Min,
  ValidateNested,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { RelationType } from '@prisma/client';

export class RelationInputDto {
  @ApiProperty({ description: 'ID of the anime entry to link to' })
  @IsUUID()
  relatedAnimeId: string;

  @ApiProperty({ enum: RelationType, example: RelationType.MOVIE })
  @IsEnum(RelationType)
  relation: RelationType;

  @ApiPropertyOptional({
    example: 1,
    description: 'Chronological order within the franchise (ascending)',
  })
  @IsInt()
  @Min(0)
  @IsOptional()
  order?: number;
}

export class SetRelationsDto {
  @ApiProperty({ type: [RelationInputDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => RelationInputDto)
  relations: RelationInputDto[];
}
