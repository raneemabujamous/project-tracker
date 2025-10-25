import { DeepPartial } from '../../../../utils/types/deep-partial.type';
import { EntityCondition } from '../../../../utils/types/entity-condition.type';
import { NullableType } from '../../../../utils/types/nullable.type';
import { Game, GameQuestion, Question, GameSession, Answer } from '../../../../packages/domins';

export abstract class GameRepository {

  abstract createGame(
    data: Omit<Game, 'game_id' | 'createdAt' | 'deletedAt' | 'updatedAt'>
  ): Promise<Game>;

  abstract createQuestion(
    data: Omit<Question, 'question_id' | 'createdAt' | 'deletedAt' | 'updatedAt'>
  ): Promise<Question>;
  abstract createGameQuestion(
    data: Omit<GameQuestion, 'game_question_id' | 'createdAt' | 'deletedAt' | 'updatedAt'>
  ): Promise<GameQuestion>;
  abstract createGameQuestion(
    data: Omit<GameQuestion, 'game_question_id' | 'createdAt' | 'deletedAt' | 'updatedAt'>
  ): Promise<GameQuestion>;

  abstract createSession(
    data: Omit<GameSession, 'game_session_id' | 'createdAt' | 'deletedAt' | 'updatedAt'>
  ): Promise<GameSession>;

  abstract findSession(gameId: number, playerId: number): Promise<GameSession | null>;

  abstract findAnswers(gameSessionId: number): Promise<Answer[]>;

  abstract findGameQuestions(gameId: number): Promise<GameQuestion[]>;

  abstract findQuestionById(questionId: number): Promise<Question>;

  abstract saveAnswer(data: Omit<Answer, 'answer_id' | 'createdAt' | 'deletedAt' | 'updatedAt'>): Promise<Answer>;

  abstract findAllAnswersByGameId(gameId: number): Promise<Answer[]>;

  abstract getGameById(gameId: number): Promise<Game>;

  abstract endSession(sessionId: number): Promise<void>;

  abstract findAllSessionsByGameId(gameId: number): Promise<GameSession[]>;
  abstract findSessionsByGame(gameId: number): Promise<GameSession[]>;
  abstract updateSession(sessionId: number, data: Partial<GameSession>): Promise<void>;
  abstract findGameById(gameId: number): Promise<Game>;

}
