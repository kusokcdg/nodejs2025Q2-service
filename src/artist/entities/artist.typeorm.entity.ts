import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';
import { ArtistEntity } from './artist.entity';
import { Favorite } from 'src/favorite/entities/favorite.typeorm.entity';

@Entity()
export class Artist implements ArtistEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  grammy: boolean;

  @ManyToMany(() => Favorite, (favorite) => favorite.artists, {
    onDelete: 'CASCADE',
  })
  favorites: Favorite[];
}
