import {
  Column,
  AfterLoad,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Index,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  OneToMany,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { Answer } from '../../../../../../packages/domins';
import { EntityRelationalHelper } from '../../../../../../utils/relational-entity-helper'
import { Exclude, Expose } from 'class-transformer';
import { GameSessionEntity } from './game-session.entity';
import { QuestionEntity } from './question.entity';

@Entity({
  name: 'answers',
})
export class AnswerEntity extends EntityRelationalHelper implements Answer {
  @PrimaryGeneratedColumn()
  answer_id: number;

  @Column()
  game_session_id: number;

  @Column()
  question_id: number;

  @Column()
  answer_text: string;

  @Column({ default: false })
  is_correct: boolean;

  @CreateDateColumn()
  submitted_at: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;

  @ManyToOne(() => GameSessionEntity, (gameSession) => gameSession.game_session_id, {
    cascade: true,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'game_session_id' })
  gameSession: GameSessionEntity;

  @ManyToOne(() => QuestionEntity, (question) => question.answers, {
    cascade: true,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'question_id' })
  question: QuestionEntity;
}
