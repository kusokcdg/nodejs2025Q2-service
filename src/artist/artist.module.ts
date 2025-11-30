import { Module } from '@nestjs/common';
import { ArtistService } from './artist.service';
import { ArtistController } from './artist.controller';
import { InMemorytArtistStore } from './store/in-memory.artist.storage';

@Module({
  controllers: [ArtistController],
  providers: [
    ArtistService,
    {
      provide: 'ArtistStore',
      useClass: InMemorytArtistStore,
    },
  ],
  exports: ['ArtistStore'],
})
export class ArtistModule {}
