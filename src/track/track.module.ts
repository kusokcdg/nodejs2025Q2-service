import { Module } from '@nestjs/common';
import { TrackService } from './track.service';
import { TrackController } from './track.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Track } from './entities/track.typeorm.entity';
import { TypeOrmTrackStore } from './store/typeorm.track.storage';
// import { TrackArtistDeletedListener } from './listeners/track-artist-deleted.listener';
// import { TrackAlbumDeletedListener } from './listeners/track-album-deleted.listener';

@Module({
  imports: [TypeOrmModule.forFeature([Track])],
  controllers: [TrackController],
  providers: [
    TrackService,
    {
      provide: 'TrackStore',
      useClass: TypeOrmTrackStore,
    },
    // TrackArtistDeletedListener,
    // TrackAlbumDeletedListener,
  ],
  exports: ['TrackStore'],
})
export class TrackModule {}
