import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { SeasonsService } from './seasons.service';
import { CreateSeasonDto } from './dto/create-season.dto';
import { UpdateSeasonDto } from './dto/update-season.dto';
import { JwtAuthGuard, RolesGuard, Roles } from '../common';

@ApiTags('Seasons')
@Controller('api/v1/anime/:animeId/seasons')
export class SeasonsController {
  constructor(private readonly seasonsService: SeasonsService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create season (admin only)' })
  async create(
    @Param('animeId', ParseUUIDPipe) animeId: string,
    @Body() createSeasonDto: CreateSeasonDto,
  ) {
    return this.seasonsService.create(animeId, createSeasonDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all seasons for an anime' })
  async findAll(@Param('animeId', ParseUUIDPipe) animeId: string) {
    return this.seasonsService.findAllByAnime(animeId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get season by ID' })
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.seasonsService.findOne(id);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update season (admin only)' })
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateSeasonDto: UpdateSeasonDto,
  ) {
    return this.seasonsService.update(id, updateSeasonDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete season (admin only)' })
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.seasonsService.remove(id);
  }
}
