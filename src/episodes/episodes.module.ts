import { Module } from '@nestjs/common';
import { EpisodesService } from './episodes.service';
import { EpisodesController } from './episodes.controller';
import { EpisodesTopController } from './controllers/episodes-top.controller';

@Module({
  controllers: [EpisodesController, EpisodesTopController],
  providers: [EpisodesService],
  exports: [EpisodesService],
})
export class EpisodesModule {}
