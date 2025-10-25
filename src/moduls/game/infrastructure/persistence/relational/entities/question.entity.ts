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
  import { Question } from '../../../../../../packages/domins';
  import { EntityRelationalHelper } from '../../../../../../utils/relational-entity-helper'
import {AnswerEntity} from './answer.entity'
import {GameQuestionEntity} from './game-question.entity'

  @Entity('question')
    export class QuestionEntity extends EntityRelationalHelper implements Question {

      @PrimaryGeneratedColumn()
      question_id: number;
    
      @Column()
      question_title: string;
    
      @Column()
      correct_answer: string;
    
      @CreateDateColumn()
      createdAt: Date;
    
      @UpdateDateColumn()
      updatedAt: Date;
    
      @DeleteDateColumn()
      deletedAt: Date;
    
      @OneToMany(() => GameQuestionEntity, (gq) => gq.question)
      gameQuestions: GameQuestionEntity[];
    
      @OneToMany(() => AnswerEntity, (a) => a.question)
      answers: AnswerEntity[];
    }    