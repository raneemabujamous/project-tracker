import { Module } from '@nestjs/common';
import { GameRepository } from '../game.repository';
import { GamesRelationalRepository } from './repositories/game.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GameEntity } from './entities/game.entity';
import { GameQuestionEntity } from './entities/game-question.entity';
import { GameSessionEntity } from './entities/game-session.entity';
import { AnswerEntity } from './entities/answer.entity';
import { QuestionEntity } from './entities/question.entity';

@Module({
  imports: [TypeOrmModule.forFeature([GameEntity,GameQuestionEntity,GameSessionEntity,AnswerEntity,QuestionEntity])],
  providers: [
    {
      provide: GameRepository,
      useClass: GamesRelationalRepository,
    },
  ],
  exports: [GameRepository],
})
export class RelationalGamePersistenceModule {}
