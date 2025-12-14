import { Injectable } from '@nestjs/common';
import { ArtistStore } from '../interfaces/artist-storage.interface';
import { Artist } from '../entities/artist.typeorm.entity';
import { Repository } from 'typeorm';
import { ArtistEntity } from '../entities/artist.entity';
import { CreateArtistDto } from '../dto/create-artist.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { UpdateArtistDto } from '../dto/update-artist.dto';
@Injectable()
export class TypeOrmArtistStore implements ArtistStore {
  constructor(@InjectRepository(Artist) private storage: Repository<Artist>) {}

  async create(artist: CreateArtistDto): Promise<ArtistEntity> {
    const newArtist: ArtistEntity = this.storage.create({
      ...artist,
    });
    const savedArtist = this.storage.save(newArtist);
    return savedArtist;
  }

  async findAll(): Promise<ArtistEntity[]> {
    const artists = await this.storage.find();
    return artists;
  }

  async findOne(id: string): Promise<ArtistEntity | null> {
    const foundArtist = await this.storage.findOneBy({ id });
    return foundArtist;
  }

  async update(
    id: string,
    updateArtist: UpdateArtistDto,
  ): Promise<UpdateArtistDto> {
    await this.storage.update(id, { ...updateArtist });
    const updatedArtist = this.storage.findOneBy({ id });
    return updatedArtist;
  }

  async remove(id: string): Promise<void> {
    await this.storage.delete({ id });
  }
}
