import { Injectable } from '@nestjs/common';
import { TrackStore } from '../interfaces/track-storage.interface';
import { Track } from '../entities/track.typeorm.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { TrackEntity } from '../entities/track.entity';
import { CreateTrackDto } from '../dto/create-track.dto';
import { UpdateTrackDto } from '../dto/update-track.dto';

@Injectable()
export class TypeOrmTrackStore implements TrackStore {
  constructor(@InjectRepository(Track) private storage: Repository<Track>) {}

  async create(track: CreateTrackDto): Promise<TrackEntity> {
    const newTrack: TrackEntity = this.storage.create({
      ...track,
    });
    const savedTrack = this.storage.save(newTrack);
    return savedTrack;
  }

  async findAll(): Promise<TrackEntity[]> {
    const Tracks = await this.storage.find();
    return Tracks;
  }

  async findOne(id: string): Promise<TrackEntity | null> {
    const foundTrack = await this.storage.findOneBy({ id });
    return foundTrack;
  }

  async update(
    id: string,
    updateTrack: UpdateTrackDto,
  ): Promise<UpdateTrackDto> {
    await this.storage.update(id, { ...updateTrack });
    const updatedTrack = this.storage.findOneBy({ id });
    return updatedTrack;
  }

  async remove(id: string): Promise<void> {
    await this.storage.delete({ id });
  }

  async removeArtist(idArtist: string): Promise<void> {
    await this.storage.update({ artistId: idArtist }, { artistId: null });
  }

  async removeAlbum(idAlbum: string): Promise<void> {
    await this.storage.update({ albumId: idAlbum }, { albumId: null });
  }
}
