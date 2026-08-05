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
import { EpisodesService } from './episodes.service';
import { CreateEpisodeDto } from './dto/create-episode.dto';
import { UpdateEpisodeDto } from './dto/update-episode.dto';
import { JwtAuthGuard, RolesGuard, Roles } from '../common';

@ApiTags('Episodes')
@Controller('api/v1/seasons/:seasonId/episodes')
export class EpisodesController {
  constructor(private readonly episodesService: EpisodesService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create episode (admin only)' })
  async create(
    @Param('seasonId', ParseUUIDPipe) seasonId: string,
    @Body() createEpisodeDto: CreateEpisodeDto,
  ) {
    return this.episodesService.create(seasonId, createEpisodeDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all episodes for a season' })
  async findAll(@Param('seasonId', ParseUUIDPipe) seasonId: string) {
    return this.episodesService.findAllBySeason(seasonId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get episode by ID' })
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.episodesService.findOne(id);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update episode (admin only)' })
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateEpisodeDto: UpdateEpisodeDto,
  ) {
    return this.episodesService.update(id, updateEpisodeDto);
  }

  @Put(':id/publish')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Toggle episode publish status (admin only)' })
  async togglePublish(@Param('id', ParseUUIDPipe) id: string) {
    return this.episodesService.togglePublish(id);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete episode (admin only)' })
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.episodesService.remove(id);
  }
}
