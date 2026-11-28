import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ContinueWatchingService } from './continue-watching.service';
import { JwtAuthGuard, CurrentUser, AuthenticatedUser } from '../common';
import { IsUUID, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

class UpdateProgressDto {
  @ApiProperty()
  @IsUUID()
  episodeId: string;

  @ApiProperty({ example: 120 })
  @IsNumber()
  progress: number;

  @ApiProperty({ example: 1440 })
  @IsNumber()
  duration: number;
}

@ApiTags('Continue Watching')
@Controller('api/v1/continue-watching')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class ContinueWatchingController {
  constructor(
    private readonly continueWatchingService: ContinueWatchingService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Update continue watching progress' })
  async updateProgress(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: UpdateProgressDto,
  ) {
    return this.continueWatchingService.updateProgress(
      user.id,
      dto.episodeId,
      dto.progress,
      dto.duration,
    );
  }

  @Get()
  @ApiOperation({ summary: 'Get continue watching list' })
  async getContinueWatching(@CurrentUser() user: AuthenticatedUser) {
    return this.continueWatchingService.getContinueWatching(user.id);
  }

  @Delete(':episodeId')
  @ApiOperation({ summary: 'Remove from continue watching' })
  async remove(
    @CurrentUser() user: AuthenticatedUser,
    @Param('episodeId', ParseUUIDPipe) episodeId: string,
  ) {
    return this.continueWatchingService.remove(user.id, episodeId);
  }
}
