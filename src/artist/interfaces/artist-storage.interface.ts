import { UpdateArtistDto } from '../dto/update-artist.dto';
import { ArtistEntity } from '../entities/artist.entity';

export interface ArtistStore {
  findAll: () => Promise<ArtistEntity[]>;
  findOne: (id: string) => Promise<ArtistEntity | null>;
  create: (track: ArtistEntity) => Promise<ArtistEntity>;
  update: (
    id: string,
    updateTrack: UpdateArtistDto,
  ) => Promise<UpdateArtistDto>;
  remove: (id: string) => Promise<void>;
}
