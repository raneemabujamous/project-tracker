import { Exclude, Expose } from 'class-transformer';

export class Answer {
  answer_id: number;
  game_session_id: number 
  question_id:number
  answer_text:string
  is_correct: boolean;
  submitted_at: Date;

  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
}
