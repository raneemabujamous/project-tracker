import { Exclude, Expose } from 'class-transformer';

export class Question {
  question_id: number;
  question_title: string 
  correct_answer:string
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
}
