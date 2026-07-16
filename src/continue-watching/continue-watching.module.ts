import { Module } from '@nestjs/common';
import { ContinueWatchingService } from './continue-watching.service';
import { ContinueWatchingController } from './continue-watching.controller';

@Module({
  controllers: [ContinueWatchingController],
  providers: [ContinueWatchingService],
  exports: [ContinueWatchingService],
})
export class ContinueWatchingModule {}
