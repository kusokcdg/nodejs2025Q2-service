import { UpdateTrackDto } from '../dto/update-track.dto';
import { TrackEntity } from '../entities/track.entity';

export interface TrackStore {
  findAll: () => TrackEntity[];
  findOne: (id: string) => TrackEntity;
  create: (track: TrackEntity) => TrackEntity;
  update: (id: string, updateTrack: UpdateTrackDto) => UpdateTrackDto;
  remove: (id: string) => void;
  removeArtist: (idArtist: string) => void;
  removeAlbum: (idAlbum: string) => void;
}
