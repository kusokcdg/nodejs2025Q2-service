import { Injectable } from '@nestjs/common';
import { FavoriteStore } from '../interfaces.ts/favorite-storage.interface';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Favorite } from '../entities/favorite.typeorm.entity';
import { Artist } from 'src/artist/entities/artist.typeorm.entity';
import { Album } from 'src/album/entities/album.typeorm.entity';
import { Track } from 'src/track/entities/track.typeorm.entity';
import { FavoritesResponse } from '../interfaces.ts/favoriteResponse.interface';
import { TrackEntity } from 'src/track/entities/track.entity';
import { plainToInstance } from 'class-transformer';
import { AlbumEntity } from 'src/album/entities/album.entity';
import { ArtistEntity } from 'src/artist/entities/artist.entity';

@Injectable()
export class TypeOrmFavoriteStore implements FavoriteStore {
  constructor(
    @InjectRepository(Favorite)
    private favoriteRepository: Repository<Favorite>,
    @InjectRepository(Artist)
    private artistRepository: Repository<Artist>,
    @InjectRepository(Album)
    private albumRepository: Repository<Album>,
    @InjectRepository(Track)
    private trackRepository: Repository<Track>,
  ) {}

  async findAll(): Promise<FavoritesResponse> {
    const favorite = await this.favoriteRepository.findOne({
      where: {},
      relations: ['artists', 'albums', 'tracks'],
    });
    return {
      artists: favorite?.artists || [],
      albums: favorite?.albums || [],
      tracks: favorite?.tracks || [],
    };
  }

  async addTrack(id: string): Promise<TrackEntity | null> {
    const favorite = await this.getOrCreateFavorite();
    const track = await this.trackRepository.findOne({ where: { id } });

    if (!track) return null;

    favorite.tracks.push(track);
    await this.favoriteRepository.save(favorite);

    return plainToInstance(TrackEntity, track);
  }

  async removeTrack(id: string): Promise<boolean> {
    const favorite = await this.getOrCreateFavorite();
    favorite.tracks = favorite.tracks.filter((t) => t.id !== id);
    await this.favoriteRepository.save(favorite);
    return true;
  }

  async addAlbum(id: string): Promise<AlbumEntity | null> {
    const favorite = await this.getOrCreateFavorite();
    const album = await this.albumRepository.findOne({ where: { id } });

    if (!album) return null;

    favorite.albums.push(album);
    await this.favoriteRepository.save(favorite);

    return plainToInstance(AlbumEntity, album);
  }

  async removeAlbum(id: string): Promise<boolean> {
    const favorite = await this.getOrCreateFavorite();
    favorite.albums = favorite.albums.filter((a) => a.id !== id);
    await this.favoriteRepository.save(favorite);
    return true;
  }

  async addArtist(id: string): Promise<ArtistEntity | null> {
    const favorite = await this.getOrCreateFavorite();
    const artist = await this.artistRepository.findOne({ where: { id } });

    if (!artist) return null;

    favorite.artists.push(artist);
    await this.favoriteRepository.save(favorite);

    return plainToInstance(ArtistEntity, artist);
  }

  async removeArtist(id: string): Promise<boolean> {
    const favorite = await this.getOrCreateFavorite();
    favorite.artists = favorite.artists.filter((a) => a.id !== id);
    await this.favoriteRepository.save(favorite);
    return true;
  }

  private async getOrCreateFavorite(): Promise<Favorite> {
    let favorite = await this.favoriteRepository.findOneBy({});
    if (!favorite) {
      favorite = this.favoriteRepository.create();
      return this.favoriteRepository.save(favorite);
    }
    return favorite;
  }
}
