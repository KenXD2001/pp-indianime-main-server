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
exports.CreateAnimeDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const client_1 = require("@prisma/client");
class CreateAnimeDto {
    title;
    synopsis;
    posterUrl;
    bannerUrl;
    type;
    format;
    releaseDate;
    seasonYear;
    totalEpisodes;
    averageRating;
    status;
    source;
    countryOfOrigin;
    genreIds;
    tagIds;
    studioId;
}
exports.CreateAnimeDto = CreateAnimeDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Naruto' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateAnimeDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'A story about a young ninja' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateAnimeDto.prototype, "synopsis", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'http://example.com/poster.jpg' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateAnimeDto.prototype, "posterUrl", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'http://example.com/banner.jpg' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateAnimeDto.prototype, "bannerUrl", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'TV' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateAnimeDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: client_1.AnimeFormat, example: client_1.AnimeFormat.TV }),
    (0, class_validator_1.IsEnum)(client_1.AnimeFormat),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateAnimeDto.prototype, "format", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '2002-10-03' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateAnimeDto.prototype, "releaseDate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 2002 }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateAnimeDto.prototype, "seasonYear", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 24, description: 'Total number of episodes' }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateAnimeDto.prototype, "totalEpisodes", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 8.5, description: 'Average rating (0-10)' }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(10),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateAnimeDto.prototype, "averageRating", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateAnimeDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: client_1.AnimeSource, example: client_1.AnimeSource.MANGA }),
    (0, class_validator_1.IsEnum)(client_1.AnimeSource),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateAnimeDto.prototype, "source", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        enum: client_1.CountryOfOrigin,
        example: client_1.CountryOfOrigin.JAPAN,
    }),
    (0, class_validator_1.IsEnum)(client_1.CountryOfOrigin),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateAnimeDto.prototype, "countryOfOrigin", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsUUID)('4', { each: true }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], CreateAnimeDto.prototype, "genreIds", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsUUID)('4', { each: true }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], CreateAnimeDto.prototype, "tagIds", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateAnimeDto.prototype, "studioId", void 0);
//# sourceMappingURL=create-anime.dto.js.map