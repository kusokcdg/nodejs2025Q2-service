import { Injectable } from '@nestjs/common';
// import { AlbumStore } from '../interfaces/album-storage.interface';
import { AlbumEntity } from '../entities/album.entity';
import { CreateAlbumDto } from '../dto/create-album.dto';
import { randomUUID } from 'crypto';
import { UpdateAlbumDto } from '../dto/update-album.dto';

@Injectable()
// export class InMemoryAlbumStore implements AlbumStore {
export class InMemoryAlbumStore {
  private albums: AlbumEntity[] = [];

  create(album: CreateAlbumDto): AlbumEntity {
    const newAlbum: AlbumEntity = new AlbumEntity({
      ...album,
      id: randomUUID(),
    });
    this.albums.push(newAlbum);
    return newAlbum;
  }

  findAll(): AlbumEntity[] {
    return this.albums;
  }

  findOne(id: string): AlbumEntity {
    const foundAlbum = this.albums.find((album) => album.id === id);
    return foundAlbum;
  }

  remove(id: string): void {
    this.albums = this.albums.filter((album) => album.id !== id);
  }

  update(id: string, updateAlbum: UpdateAlbumDto): UpdateAlbumDto {
    let foundAlbum: UpdateAlbumDto;
    this.albums = this.albums.map((album) => {
      if (album.id !== id) return album;
      album.artistId = updateAlbum.artistId;
      album.name = updateAlbum.name;
      album.year = updateAlbum.year;
      foundAlbum = album;
      return album;
    });
    return foundAlbum;
  }

  removeArtist(idArtist: string): void {
    const updatedAlbums = this.albums.map((track) => {
      if (track.artistId !== idArtist) return track;
      track.artistId = null;
      return track;
    });
    this.albums = updatedAlbums;
  }
}
