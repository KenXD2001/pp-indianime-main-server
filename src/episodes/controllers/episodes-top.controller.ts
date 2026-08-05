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
  BadRequestException,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { EpisodesService } from '../episodes.service';
import { UpdateEpisodeStatusDto } from '../dto/update-episode-status.dto';
import { JwtAuthGuard, RolesGuard, Roles, ApiKeyGuard } from '../../common';
import { IsString, IsOptional } from 'class-validator';

class CreateSubtitleDto {
  @IsString()
  language: string;

  @IsString()
  label: string;

  @IsString()
  fileUrl: string;
}

class TriggerProcessingDto {
  @IsString()
  videoUrl: string;
}

@ApiTags('Episodes')
@Controller('api/v1/episodes')
export class EpisodesTopController {
  constructor(private readonly episodesService: EpisodesService) {}

  @Get('recent')
  @ApiOperation({ summary: 'Get recently updated episodes' })
  async findRecent(@Query('limit') limit?: string) {
    return this.episodesService.findRecent(
      limit ? parseInt(limit, 10) : 10,
    );
  }

  @Post(':id/process')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Trigger video processing for an episode (admin only)' })
  async triggerProcessing(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: TriggerProcessingDto,
  ) {
    if (!dto.videoUrl) {
      throw new BadRequestException('videoUrl is required');
    }
    return this.episodesService.triggerProcessing(id, dto.videoUrl);
  }

  @Put(':id/status')
  @UseGuards(ApiKeyGuard)
  @ApiOperation({ summary: 'Update episode processing status (internal - media processor callback)' })
  async updateStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateEpisodeStatusDto,
  ) {
    return this.episodesService.updateProcessingStatus(id, dto);
  }

  @Post(':id/subtitles')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Add subtitle to episode (admin only)' })
  async addSubtitle(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: CreateSubtitleDto,
  ) {
    return this.episodesService.addSubtitle(id, dto);
  }

  @Delete(':id/subtitles/:subtitleId')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Remove subtitle from episode (admin only)' })
  async removeSubtitle(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('subtitleId', ParseUUIDPipe) subtitleId: string,
  ) {
    return this.episodesService.removeSubtitle(id, subtitleId);
  }
}
