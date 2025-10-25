import { Exclude, Expose } from 'class-transformer';

export class Game {
  game_id: number;
  game_title: string 
  difficulty:number;
  time_started:Date
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
}
