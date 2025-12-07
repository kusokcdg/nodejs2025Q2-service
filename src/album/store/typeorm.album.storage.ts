import { Injectable } from '@nestjs/common';
import { AlbumStore } from '../interfaces/album-storage.interface';
import { AlbumEntity } from '../entities/album.entity';
import { CreateAlbumDto } from '../dto/create-album.dto';
import { UpdateAlbumDto } from '../dto/update-album.dto';
import { Album } from '../entities/album.typeorm.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class TypeOrmAlbumStore implements AlbumStore {
  constructor(@InjectRepository(Album) private storage: Repository<Album>) {}

  async create(album: CreateAlbumDto): Promise<AlbumEntity> {
    const newAlbum: AlbumEntity = this.storage.create({
      ...album,
    });
    const savedAlbum = this.storage.save(newAlbum);
    return savedAlbum;
  }

  async findAll(): Promise<AlbumEntity[]> {
    const albums = await this.storage.find();
    return albums;
  }

  async findOne(id: string): Promise<AlbumEntity | null> {
    const foundAlbum = await this.storage.findOneBy({ id });
    return foundAlbum;
  }

  async update(
    id: string,
    updateAlbum: UpdateAlbumDto,
  ): Promise<UpdateAlbumDto> {
    await this.storage.update(id, { ...updateAlbum });
    const updatedAlbum = this.storage.findOneBy({ id });
    return updatedAlbum;
  }

  async remove(id: string): Promise<void> {
    await this.storage.delete({ id });
  }

  // removeArtist(idArtist: string): void {
  //   const updatedAlbums = this.albums.map((track) => {
  //     if (track.artistId !== idArtist) return track;
  //     track.artistId = null;
  //     return track;
  //   });
  //   this.albums = updatedAlbums;
  // }
}
