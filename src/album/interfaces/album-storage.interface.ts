import { UpdateAlbumDto } from '../dto/update-album.dto';
import { AlbumEntity } from '../entities/album.entity';

export interface AlbumStore {
  findAll: () => AlbumEntity[];
  findOne: (id: string) => AlbumEntity;
  create: (track: AlbumEntity) => AlbumEntity;
  update: (id: string, updateTrack: UpdateAlbumDto) => UpdateAlbumDto;
  remove: (id: string) => void;
  removeArtist: (idArtist: string) => void;
}
