import { Module } from '@nestjs/common';
import { ArtistService } from './artist.service';
import { ArtistController } from './artist.controller';
import { TypeOrmArtistStore } from './store/typeorm.artist.storage';
import { Artist } from './entities/artist.typeorm.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([Artist])],
  controllers: [ArtistController],
  providers: [
    ArtistService,
    {
      provide: 'ArtistStore',
      useClass: TypeOrmArtistStore,
    },
  ],
  exports: ['ArtistStore'],
})
export class ArtistModule {}
