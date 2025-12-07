import { UpdateAlbumDto } from '../dto/update-album.dto';
import { AlbumEntity } from '../entities/album.entity';

export interface AlbumStore {
  findAll: () => Promise<AlbumEntity[]>;
  findOne: (id: string) => Promise<AlbumEntity | null>;
  create: (track: AlbumEntity) => Promise<AlbumEntity>;
  update: (id: string, updateTrack: UpdateAlbumDto) => Promise<UpdateAlbumDto>;
  remove: (id: string) => Promise<void>;
  // removeArtist: (idArtist: string) => Promise<void>;
}
