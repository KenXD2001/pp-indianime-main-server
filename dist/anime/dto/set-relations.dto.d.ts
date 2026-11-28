import { RelationType } from '@prisma/client';
export declare class RelationInputDto {
    relatedAnimeId: string;
    relation: RelationType;
    order?: number;
}
export declare class SetRelationsDto {
    relations: RelationInputDto[];
}
