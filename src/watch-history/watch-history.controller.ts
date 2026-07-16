import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  Query,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { WatchHistoryService } from './watch-history.service';
import { RecordWatchDto } from './dto/record-watch.dto';
import { JwtAuthGuard, CurrentUser } from '../common';

@ApiTags('Watch History')
@Controller('api/v1/watch-history')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class WatchHistoryController {
  constructor(private readonly watchHistoryService: WatchHistoryService) {}

  @Post()
  @ApiOperation({ summary: 'Record watch progress' })
  async recordWatch(
    @CurrentUser() user: any,
    @Body() recordWatchDto: RecordWatchDto,
  ) {
    return this.watchHistoryService.recordWatch(
      user.id,
      recordWatchDto.episodeId,
      recordWatchDto.progress,
      recordWatchDto.duration,
    );
  }

  @Get()
  @ApiOperation({ summary: 'Get watch history' })
  async getHistory(
    @CurrentUser() user: any,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.watchHistoryService.getHistory(
      user.id,
      page ? parseInt(page, 10) : 1,
      limit ? parseInt(limit, 10) : 10,
    );
  }

  @Delete(':episodeId')
  @ApiOperation({ summary: 'Remove episode from history' })
  async removeFromHistory(
    @CurrentUser() user: any,
    @Param('episodeId', ParseUUIDPipe) episodeId: string,
  ) {
    return this.watchHistoryService.removeFromHistory(user.id, episodeId);
  }

  @Delete()
  @ApiOperation({ summary: 'Clear all watch history' })
  async clearHistory(@CurrentUser() user: any) {
    return this.watchHistoryService.clearHistory(user.id);
  }
}
