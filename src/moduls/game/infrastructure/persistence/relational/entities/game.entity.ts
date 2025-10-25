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
import { Game } from '../../../../../../packages/domins';
import { EntityRelationalHelper } from '../../../../../../utils/relational-entity-helper'
import { GameSessionEntity } from './game-session.entity'
import { GameQuestionEntity } from './game-question.entity'


@Entity({
  name: 'games',
})
export class GameEntity extends EntityRelationalHelper implements Game {
  @PrimaryGeneratedColumn()
  game_id: number;

  @Column()
  game_title: string;

  @Column()
  difficulty: number;

  @Column()
  time_started: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;

  @OneToMany(() => GameSessionEntity, (session) => session.game)
  sessions: GameSessionEntity[];

  @OneToMany(() => GameQuestionEntity, (gq) => gq.game)
  gameQuestions: GameQuestionEntity[]
}
