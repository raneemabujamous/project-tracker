import { Exclude, Expose } from 'class-transformer';

export class GameSession {
    game_session_id: number;
    game_id: number ;
    player_id:number;
    is_active:boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
}
