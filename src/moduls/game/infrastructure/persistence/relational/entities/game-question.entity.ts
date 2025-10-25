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
  import { GameQuestion } from '../../../../../../packages/domins';
  import { EntityRelationalHelper } from '../../../../../../utils/relational-entity-helper'
  import {QuestionEntity} from './question.entity'
  import {GameEntity} from './game.entity'

  @Entity('game_question')
  export class GameQuestionEntity extends EntityRelationalHelper implements GameQuestion {
    @PrimaryGeneratedColumn()
    game_question_id: number;
  
    @Column()
    game_id: number;
  
    @Column()
    question_id: number;
  
    @CreateDateColumn()
    createdAt: Date;
  
    @UpdateDateColumn()
    updatedAt: Date;
  
    @DeleteDateColumn()
    deletedAt: Date;
  
    @ManyToOne(() => GameEntity, (game) => game.gameQuestions, {
      cascade: true,
      onDelete: 'CASCADE',
    })
    @JoinColumn({ name: 'game_id' })
    game: GameEntity;
  
    @ManyToOne(() => QuestionEntity, (question) => question.gameQuestions, {
      cascade: true,
      onDelete: 'CASCADE',
    })
    @JoinColumn({ name: 'question_id' })
    question: QuestionEntity;
  }
  
  