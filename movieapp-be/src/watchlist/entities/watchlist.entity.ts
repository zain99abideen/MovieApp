import { User } from 'src/user/entities/user.entity';
import { Entity, PrimaryGeneratedColumn, ManyToOne, Column, CreateDateColumn } from "typeorm";

@Entity('watchlist')
export class Watchlist {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, user => user.watchlist)
    user: User;

  @Column()
  movieId: number; // movie ID from the external API

  @CreateDateColumn()
  createdAt: Date;
}
