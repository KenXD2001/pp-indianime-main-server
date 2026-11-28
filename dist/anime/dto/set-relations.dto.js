"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SetRelationsDto = exports.RelationInputDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const client_1 = require("@prisma/client");
class RelationInputDto {
    relatedAnimeId;
    relation;
    order;
}
exports.RelationInputDto = RelationInputDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID of the anime entry to link to' }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], RelationInputDto.prototype, "relatedAnimeId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: client_1.RelationType, example: client_1.RelationType.MOVIE }),
    (0, class_validator_1.IsEnum)(client_1.RelationType),
    __metadata("design:type", String)
], RelationInputDto.prototype, "relation", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 1,
        description: 'Chronological order within the franchise (ascending)',
    }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], RelationInputDto.prototype, "order", void 0);
class SetRelationsDto {
    relations;
}
exports.SetRelationsDto = SetRelationsDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [RelationInputDto] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => RelationInputDto),
    __metadata("design:type", Array)
], SetRelationsDto.prototype, "relations", void 0);
//# sourceMappingURL=set-relations.dto.js.map