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
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AnimeService } from './anime.service';
import { CreateAnimeDto } from './dto/create-anime.dto';
import { UpdateAnimeDto } from './dto/update-anime.dto';
import { JwtAuthGuard, RolesGuard, Roles } from '../common';

@ApiTags('Anime')
@Controller('api/v1/anime')
export class AnimeController {
  constructor(private readonly animeService: AnimeService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new anime (admin only)' })
  @ApiResponse({ status: 201, description: 'Anime created successfully' })
  async create(@Body() createAnimeDto: CreateAnimeDto) {
    return this.animeService.create(createAnimeDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all anime' })
  @ApiResponse({ status: 200, description: 'Anime list returned' })
  async findAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('search') search?: string,
    @Query('genreId') genreId?: string,
  ) {
    return this.animeService.findAll(
      page ? parseInt(page, 10) : 1,
      limit ? parseInt(limit, 10) : 10,
      search,
      genreId,
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get anime by ID' })
  @ApiResponse({ status: 200, description: 'Anime returned' })
  @ApiResponse({ status: 404, description: 'Anime not found' })
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.animeService.findOne(id);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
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
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete anime (admin only)' })
  @ApiResponse({ status: 200, description: 'Anime deleted successfully' })
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.animeService.remove(id);
  }

  @Put(':id/publish')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Toggle publish status (admin only)' })
  @ApiResponse({ status: 200, description: 'Publish status toggled' })
  async togglePublish(@Param('id', ParseUUIDPipe) id: string) {
    return this.animeService.togglePublish(id);
  }
}
