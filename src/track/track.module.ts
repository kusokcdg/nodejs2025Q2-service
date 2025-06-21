import { Module } from '@nestjs/common';
import { TrackService } from './track.service';
import { TrackController } from './track.controller';
import { InMemoryTrackStore } from './store/in-memory.track.storage';
import { TrackArtistDeletedListener } from './listeners/track-artist-deleted.listener';
import { TrackAlbumDeletedListener } from './listeners/track-album-deleted.listener';

@Module({
  controllers: [TrackController],
  providers: [
    TrackService,
    {
      provide: 'TrackStore',
      useClass: InMemoryTrackStore,
    },
    TrackArtistDeletedListener,
    TrackAlbumDeletedListener,
  ],
  exports: ['TrackStore'],
})
export class TrackModule {}
