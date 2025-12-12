import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';
import { AlbumEntity } from './album.entity';
import { Favorite } from 'src/favorite/entities/favorite.typeorm.entity';

@Entity()
export class Album implements AlbumEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  year: number;

  @Column({ nullable: true })
  artistId: string | null;

  @ManyToMany(() => Favorite, (favorite) => favorite.albums, {
    onDelete: 'CASCADE',
  })
  favorites: Favorite[];
}
