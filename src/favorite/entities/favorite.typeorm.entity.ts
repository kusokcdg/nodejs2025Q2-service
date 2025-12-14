import { Album } from 'src/album/entities/album.typeorm.entity';
import { Artist } from 'src/artist/entities/artist.typeorm.entity';
import { Track } from 'src/track/entities/track.typeorm.entity';
import { Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity('favorites')
export class Favorite {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToMany(() => Artist, (artist) => artist.favorites, {
    eager: true,
  })
  @JoinTable({
    name: 'favorites_artists',
    joinColumn: { name: 'favoriteId', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'artistId', referencedColumnName: 'id' },
  })
  artists: Artist[];

  @ManyToMany(() => Album, (album) => album.favorites, {
    eager: true,
  })
  @JoinTable({
    name: 'favorites_albums',
    joinColumn: { name: 'favoriteId' },
    inverseJoinColumn: { name: 'albumId' },
  })
  albums: Album[];

  @ManyToMany(() => Track, (track) => track.favorites, {
    eager: true,
  })
  @JoinTable({
    name: 'favorites_tracks',
    joinColumn: { name: 'favoriteId' },
    inverseJoinColumn: { name: 'trackId' },
  })
  tracks: Track[];
}
