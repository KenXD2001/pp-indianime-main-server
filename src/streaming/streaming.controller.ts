import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { StreamingService } from './streaming.service';
import { GeneratePlaybackTokenDto } from './dto/generate-playback-token.dto';
import { JwtAuthGuard, CurrentUser } from '../common';

@ApiTags('Streaming')
@Controller('api/v1/stream')
export class StreamingController {
  constructor(private readonly streamingService: StreamingService) {}

  @Post('playback-token')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Generate playback token for an episode' })
  @ApiResponse({ status: 201, description: 'Playback token generated' })
  @ApiResponse({ status: 404, description: 'Episode not found or not ready' })
  async generatePlaybackToken(
    @CurrentUser() user: any,
    @Body() dto: GeneratePlaybackTokenDto,
  ) {
    return this.streamingService.generatePlaybackToken(user.id, dto.episodeId);
  }

  @Get('episode/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get episode playback info' })
  @ApiResponse({ status: 200, description: 'Episode info returned' })
  async getEpisodePlayback(
    @CurrentUser() user: any,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.streamingService.getEpisodeForPlayback(id);
  }
}
