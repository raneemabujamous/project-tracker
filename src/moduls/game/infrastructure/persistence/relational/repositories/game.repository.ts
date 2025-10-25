import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, Repository } from 'typeorm';
import { NullableType } from '../../../../../../utils/types/nullable.type';
import { Game, Player, Question } from '../../../../../../packages/domins';
import { GameRepository } from '../../game.repository';
import { GameMapper, GameQuestionMapper, GameSessionMapper, QuestionMapper ,AnswerMapper} from '../mappers/game.mapper';
import { EntityCondition } from '../../../../../../utils/types/entity-condition.type';
import { QuestionEntity } from '../entities/question.entity';
import { Answer } from '../../../../../../packages/domins';
import { AnswerEntity } from '../entities/answer.entity';
import { GameQuestion } from '../../../../../../packages/domins';
import { GameQuestionEntity } from '../entities/game-question.entity';
import { GameSession } from '../../../../../../packages/domins';
import { GameSessionEntity } from '../entities/game-session.entity';
import{GameEntity} from './../entities/game.entity'
@Injectable()
export class GamesRelationalRepository implements GameRepository {
  constructor(
    @InjectRepository(QuestionEntity)
    private readonly questionRepository: Repository<QuestionEntity>,
    @InjectRepository(AnswerEntity)
    private readonly answerRepository: Repository<AnswerEntity>,
    @InjectRepository(GameQuestionEntity)
    private readonly gameQuestionRepository: Repository<GameQuestionEntity>,
    @InjectRepository(GameSessionEntity)
    private readonly gameSessionRepository: Repository<GameSessionEntity>,
    @InjectRepository(GameEntity)
    private readonly gameRepository: Repository<GameEntity>


  ) {}

  async createGame(data: Game): Promise<Game> {
    const persistenceModel = GameMapper.toPersistence(data); // GameEntity
    const newEntity = await this.gameRepository.save(
      this.gameRepository.create(persistenceModel)
    );
    return GameMapper.toDomain(newEntity); // returns Game
  
  }


  async createQuestion(data: Question): Promise<Question> {
    const persistenceModel = QuestionMapper.toPersistence(data); // GameEntity
    const newEntity = await this.questionRepository.save(
      this.questionRepository.create(persistenceModel)
    );
    return QuestionMapper.toDomain(newEntity); // returns Game
  
  }

  async createGameQuestion(data: GameQuestion): Promise<GameQuestion> {
    const persistenceModel = GameQuestionMapper.toPersistence(data); // GameEntity
    const newEntity = await this.gameQuestionRepository.save(
      this.gameQuestionRepository.create(persistenceModel)
    );
    return GameQuestionMapper.toDomain(newEntity); // returns Game
  
  }

  async createSession(data: GameSession): Promise<GameSession> {
    const persistenceModel = GameSessionMapper.toPersistence(data); // GameEntity
    const newEntity = await this.gameSessionRepository.save(
      this.gameSessionRepository.create(persistenceModel)
    );
    return GameSessionMapper.toDomain(newEntity); // returns Game
  
  }


  async findSession(gameId: number, playerId: number): Promise<GameSession | null> {
    const result = await this.gameSessionRepository.findOne({
      where: { game_id: gameId, player_id :playerId },
    });
    return result ? GameSessionMapper.toDomain(result) : null;
  }
  
  async findAnswers(gameSessionId: number): Promise<Answer[]> {
    const results = await this.answerRepository.find({
      where: { game_session_id: gameSessionId },
      order: { submitted_at: 'ASC' },
    });
    return results.map(AnswerMapper.toDomain);
  }
  
  async findGameQuestions(gameId: number): Promise<GameQuestion[]> {
    const results = await this.gameQuestionRepository.find({
      where: { game_id: gameId },
      // order: { order: 'ASC' },
    });
    return results.map(GameQuestionMapper.toDomain);
  }
  
  async findQuestionById(questionId: number): Promise<Question> {
    const result = await this.questionRepository.findOneBy({ question_id: questionId });
    return QuestionMapper.toDomain(result);
  }
  
  async saveAnswer(data: Answer): Promise<Answer> {
    const persistenceModel = AnswerMapper.toPersistence(data); // GameEntity
    const newEntity = await this.answerRepository.save(
      this.answerRepository.create(persistenceModel)
    );
    return AnswerMapper.toDomain(newEntity); // returns Game


  }
  async getGameById(gameId: number): Promise<Game> {
    const entity = await this.gameRepository.findOneBy({ game_id: gameId });
    if (!entity) throw new Error('Game not found');
    return GameMapper.toDomain(entity);
  }

  async endSession(sessionId: number): Promise<void> {
    await this.gameSessionRepository.update(sessionId, { is_active: false });
  }

  async findAllAnswersByGameId(gameId: number): Promise<Answer[]> {
    const sessions = await this.findAllSessionsByGameId(gameId);
    const allAnswers: AnswerEntity[] = [];

    for (const session of sessions) {
      const answers = await this.answerRepository.find({
        where: { game_session_id: session.game_session_id },
        order: { submitted_at: 'ASC' },
      });
      allAnswers.push(...answers);
    }

    return allAnswers.map(AnswerMapper.toDomain);
  }

  async findAllSessionsByGameId(gameId: number): Promise<GameSession[]> {
    const entities = await this.gameSessionRepository.find({ where: { game_id: gameId } });
    return entities.map(GameSessionMapper.toDomain);
  }
  async findGameById(gameId: number): Promise<Game> {
    const entity = await this.gameRepository.findOneBy({ game_id: gameId });
    if (!entity) throw new Error('Game not found');
    return GameMapper.toDomain(entity);
  }
  async updateSession(sessionId: number, data: Partial<GameSession>): Promise<void> {
    await this.gameSessionRepository.update({ game_session_id: sessionId }, data);
  }
  async findSessionsByGame(gameId: number): Promise<GameSession[]> {
    const entities = await this.gameSessionRepository.find({
      where: { game_id: gameId },
    });
    return entities.map(GameSessionMapper.toDomain);
  }
  
}