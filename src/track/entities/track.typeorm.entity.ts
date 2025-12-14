import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';
import { TrackEntity } from './track.entity';
import { Favorite } from 'src/favorite/entities/favorite.typeorm.entity';

@Entity()
export class Track implements TrackEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  duration: number;

  @Column({ nullable: true })
  artistId: string | null;

  @Column({ nullable: true })
  albumId: string | null;

  @ManyToMany(() => Favorite, (favorite) => favorite.tracks, {
    onDelete: 'CASCADE',
  })
  favorites: Favorite[];
}
