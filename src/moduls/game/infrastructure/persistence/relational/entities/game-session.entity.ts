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
import { GameSession} from '../../../../../../packages/domins';
import { EntityRelationalHelper } from '../../../../../../utils/relational-entity-helper'
import { Exclude, Expose } from 'class-transformer';
import {GameQuestionEntity} from './game-question.entity'
import { GameEntity } from './game.entity';
import { PlayerEntity } from '@/moduls/player/infrastructure/persistence/relational/entities/player.entity';
@Entity({
  name: 'game_session',
})
export class GameSessionEntity extends EntityRelationalHelper implements GameSession {
    @PrimaryGeneratedColumn()
    game_session_id: number;
  
    @Column()
    game_id: number;
  
    @Column()
    player_id: number;
  
    @Column({ default: true })
    is_active: boolean;
  
    @CreateDateColumn()
    createdAt: Date;
  
    @UpdateDateColumn()
    updatedAt: Date;
  
    @DeleteDateColumn()
    deletedAt: Date;
  
    @ManyToOne(() => GameEntity, (game) => game.sessions, {
      cascade: true,
      onDelete: 'CASCADE',
    })
    @JoinColumn({ name: 'game_id' })
    game: GameEntity;
  
    @ManyToOne(() => PlayerEntity, (player) => player.gameSessions, {
      cascade: true,
      onDelete: 'CASCADE',
    })
    @JoinColumn({ name: 'player_id' })
    player: PlayerEntity;
  }
  