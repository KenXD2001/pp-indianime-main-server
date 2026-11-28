import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Query,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { AnimeService } from './anime.service';
import { CreateAnimeDto } from './dto/create-anime.dto';
import { UpdateAnimeDto } from './dto/update-anime.dto';
import { SetRelationsDto } from './dto/set-relations.dto';
import { JwtAuthGuard, RolesGuard, Roles } from '../common';

@ApiTags('Anime')
@Controller('api/v1/anime')
export class AnimeController {
  constructor(private readonly animeService: AnimeService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new anime (admin only)' })
  @ApiResponse({ status: 201, description: 'Anime created successfully' })
  async create(@Body() createAnimeDto: CreateAnimeDto) {
    return this.animeService.create(createAnimeDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all anime with filtering and pagination' })
  @ApiResponse({ status: 200, description: 'Anime list returned' })
  async findAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('search') search?: string,
    @Query('genreId') genreId?: string,
    @Query('tagId') tagId?: string,
    @Query('format') format?: string,
    @Query('source') source?: string,
    @Query('countryOfOrigin') countryOfOrigin?: string,
    @Query('seasonYear') seasonYear?: string,
    @Query('seasonPeriod') seasonPeriod?: string,
    @Query('status') status?: string,
    @Query('studioId') studioId?: string,
    @Query('sort') sort?: string,
    @Query('isPublished') isPublished?: string,
  ) {
    return this.animeService.findAll(
      page ? parseInt(page, 10) : 1,
      limit ? parseInt(limit, 10) : 10,
      search,
      genreId,
      format,
      source,
      countryOfOrigin,
      seasonYear,
      tagId,
      seasonPeriod,
      status,
      studioId,
      sort,
      isPublished,
    );
  }

  @Get('featured')
  @ApiOperation({ summary: 'Get featured anime for hero carousel' })
  @ApiResponse({ status: 200, description: 'Featured anime returned' })
  async findFeatured() {
    return this.animeService.findFeatured();
  }

  @Get('trending')
  @ApiOperation({ summary: 'Get trending anime' })
  @ApiResponse({ status: 200, description: 'Trending anime returned' })
  async findTrending(@Query('limit') limit?: string) {
    return this.animeService.findTrending(limit ? parseInt(limit, 10) : 10);
  }

  @Get('upcoming')
  @ApiOperation({ summary: 'Get upcoming anime' })
  @ApiResponse({ status: 200, description: 'Upcoming anime returned' })
  async findUpcoming(@Query('limit') limit?: string) {
    return this.animeService.findUpcoming(limit ? parseInt(limit, 10) : 6);
  }

  @Get('current-season')
  @ApiOperation({ summary: 'Get current season anime' })
  @ApiResponse({ status: 200, description: 'Current season anime returned' })
  async findCurrentSeason(@Query('limit') limit?: string) {
    return this.animeService.findCurrentSeason(
      limit ? parseInt(limit, 10) : 32,
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get anime by ID' })
  @ApiResponse({ status: 200, description: 'Anime returned' })
  @ApiResponse({ status: 404, description: 'Anime not found' })
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.animeService.findOne(id);
  }

  @Get(':id/relations')
  @ApiOperation({
    summary: 'Get chronological franchise relations for an anime',
  })
  @ApiResponse({ status: 200, description: 'Relations returned' })
  async getRelations(@Param('id', ParseUUIDPipe) id: string) {
    return this.animeService.getRelations(id);
  }

  @Put(':id/relations')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Replace the relation set for an anime (admin only)',
  })
  @ApiResponse({ status: 200, description: 'Relations updated' })
  async setRelations(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() setRelationsDto: SetRelationsDto,
  ) {
    return this.animeService.setRelations(id, setRelationsDto);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update anime (admin only)' })
  @ApiResponse({ status: 200, description: 'Anime updated successfully' })
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateAnimeDto: UpdateAnimeDto,
  ) {
    return this.animeService.update(id, updateAnimeDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete anime (admin only)' })
  @ApiResponse({ status: 200, description: 'Anime deleted successfully' })
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.animeService.remove(id);
  }

  @Put(':id/publish')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Toggle publish status (admin only)' })
  @ApiResponse({ status: 200, description: 'Publish status toggled' })
  async togglePublish(@Param('id', ParseUUIDPipe) id: string) {
    return this.animeService.togglePublish(id);
  }
}
