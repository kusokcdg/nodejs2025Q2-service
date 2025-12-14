import { UpdateTrackDto } from '../dto/update-track.dto';
import { TrackEntity } from '../entities/track.entity';

export interface TrackStore {
  findAll: () => Promise<TrackEntity[]>;
  findOne: (id: string) => Promise<TrackEntity | null>;
  create: (track: TrackEntity) => Promise<TrackEntity>;
  update: (id: string, updateTrack: UpdateTrackDto) => Promise<UpdateTrackDto>;
  remove: (id: string) => Promise<void>;
  removeArtist: (idArtist: string) => Promise<void>;
  removeAlbum: (idAlbum: string) => Promise<void>;
}
