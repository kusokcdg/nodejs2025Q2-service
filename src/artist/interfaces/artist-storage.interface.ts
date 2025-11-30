import { UpdateArtistDto } from '../dto/update-artist.dto';
import { ArtistEntity } from '../entities/artist.entity';

export interface ArtistStore {
  findAll: () => ArtistEntity[];
  findOne: (id: string) => ArtistEntity;
  create: (track: ArtistEntity) => ArtistEntity;
  update: (id: string, updateTrack: UpdateArtistDto) => UpdateArtistDto;
  remove: (id: string) => void;
}
