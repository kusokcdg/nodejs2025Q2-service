import { randomUUID } from 'node:crypto';

import { Injectable } from '@nestjs/common';
// import { ArtistStore } from '../interfaces/artist-storage.interface';
import { ArtistEntity } from '../entities/artist.entity';
import { UpdateArtistDto } from '../dto/update-artist.dto';
import { CreateArtistDto } from '../dto/create-artist.dto';

@Injectable()
// export class InMemorytArtistStore implements ArtistStore {
export class InMemorytArtistStore {
  private artists: ArtistEntity[] = [
    {
      name: 'string',
      grammy: false,
      id: '0c135f5b-c50d-4e56-9466-36c57a828222',
    },
  ];

  create(artist: CreateArtistDto): ArtistEntity {
    const newArtist: ArtistEntity = new ArtistEntity({
      ...artist,
      id: randomUUID(),
    });
    this.artists.push(newArtist);
    return newArtist;
  }

  findAll(): ArtistEntity[] {
    return this.artists;
  }

  findOne(id: string): ArtistEntity {
    const foundArtist = this.artists.find((artist) => artist.id === id);
    return foundArtist;
  }

  remove(id: string): void {
    this.artists = this.artists.filter((artist) => artist.id !== id);
  }

  update(id: string, updateArtist: UpdateArtistDto): UpdateArtistDto {
    let foundArtist: UpdateArtistDto;
    this.artists = this.artists.map((artist) => {
      if (artist.id !== id) return artist;
      artist.grammy = updateArtist.grammy;
      artist.name = updateArtist.name;
      foundArtist = artist;
      return artist;
    });
    return foundArtist;
  }
}
