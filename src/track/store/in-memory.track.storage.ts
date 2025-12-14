import { randomUUID } from 'node:crypto';

import { Injectable } from '@nestjs/common';
// import { TrackStore } from '../interfaces/track-storage.interface';
import { TrackEntity } from '../entities/track.entity';
import { UpdateTrackDto } from '../dto/update-track.dto';
import { CreateTrackDto } from '../dto/create-track.dto';

@Injectable()
// export class InMemoryTrackStore implements TrackStore {
export class InMemoryTrackStore {
  private tracks: TrackEntity[] = [];

  create(track: CreateTrackDto): TrackEntity {
    const newTrack: TrackEntity = new TrackEntity({
      ...track,
      id: randomUUID(),
    });

    this.tracks.push(newTrack);
    return newTrack;
  }

  findAll(): TrackEntity[] {
    return this.tracks;
  }

  findOne(id: string): TrackEntity {
    const foundTrack = this.tracks.find((track) => track.id === id);
    return foundTrack;
  }

  remove(id: string): void {
    this.tracks = this.tracks.filter((track) => track.id !== id);
  }

  update(id: string, updateTrack: UpdateTrackDto): UpdateTrackDto {
    let foundTrack: UpdateTrackDto;
    this.tracks = this.tracks.map((track) => {
      if (track.id !== id) return track;
      track.albumId = updateTrack.albumId;
      track.artistId = updateTrack.artistId;
      track.duration = updateTrack.duration;
      foundTrack = track;
      return track;
    });
    return foundTrack;
  }

  removeArtist(idArtist: string): void {
    const updatedTracks = this.tracks.map((track) => {
      if (track.artistId !== idArtist) return track;
      track.artistId = null;
      return track;
    });
    this.tracks = updatedTracks;
  }

  removeAlbum(idAlbum: string): void {
    const updatedTracks = this.tracks.map((track) => {
      if (track.albumId !== idAlbum) return track;
      track.albumId = null;
      return track;
    });
    this.tracks = updatedTracks;
  }
}
