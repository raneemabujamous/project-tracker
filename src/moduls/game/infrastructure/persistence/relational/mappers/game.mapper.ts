import { Game } from '@/packages/domins';
import { GameEntity } from '../entities/game.entity';
import { Question } from  '@/packages/domins';
import { QuestionEntity } from '../entities/question.entity';
import { Answer } from '../../../../../../packages/domins';
import { AnswerEntity } from '../entities/answer.entity';
import { GameQuestion } from '../../../../../../packages/domins';
import { GameQuestionEntity } from '../entities/game-question.entity';
import { GameSession } from '../../../../../../packages/domins';
import { GameSessionEntity } from '../entities/game-session.entity';

export class GameMapper {
  static toDomain(entity: GameEntity): Game {
    const game = new Game();
    game.game_id = entity.game_id;
    game.game_title = entity.game_title;
    game.difficulty = entity.difficulty;    
    game.createdAt = entity.createdAt;
    game.updatedAt = entity.updatedAt;
    game.time_started =entity.time_started
    return game;
  }

  static toPersistence(game: Game): GameEntity {
    const entity = new GameEntity();
    entity.game_id = game.game_id;
    entity.game_title = game.game_title;
    entity.difficulty = game.difficulty;
    entity.createdAt = game.createdAt;
    entity.updatedAt = game.updatedAt;
    entity.time_started = game.time_started;

    return entity;
  }
}

export class QuestionMapper {
  static toDomain(raw: QuestionEntity): Question {
    const question = new Question();
    question.question_id = raw.question_id;
    question.question_title = raw.question_title;
    question.correct_answer = raw.correct_answer;
    question.createdAt = raw.createdAt;
    question.updatedAt = raw.updatedAt;
    question.deletedAt = raw.deletedAt;
    return question;
  }

  static toPersistence(domain: Question): QuestionEntity {
    const entity = new QuestionEntity();
    if (domain.question_id && typeof domain.question_id === 'number') {
      entity.question_id = domain.question_id;
    }
    entity.question_title = domain.question_title;
    entity.correct_answer = domain.correct_answer;
    entity.createdAt = domain.createdAt;
    entity.updatedAt = domain.updatedAt;
    entity.deletedAt = domain.deletedAt;
    return entity;
  }
}
export class AnswerMapper {
  static toDomain(raw: AnswerEntity): Answer {
    const answer = new Answer();
    answer.answer_id = raw.answer_id;
    answer.game_session_id = raw.game_session_id;
    answer.question_id = raw.question_id;
    answer.answer_text = raw.answer_text;
    answer.is_correct = raw.is_correct;
    answer.submitted_at = raw.submitted_at;
    answer.createdAt = raw.createdAt;
    answer.updatedAt = raw.updatedAt;
    answer.deletedAt = raw.deletedAt;
    return answer;
  }

  static toPersistence(domain: Answer): AnswerEntity {
    const entity = new AnswerEntity();
    if (domain.answer_id && typeof domain.answer_id === 'number') {
      entity.answer_id = domain.answer_id;
    }
    entity.game_session_id = domain.game_session_id;
    entity.question_id = domain.question_id;
    entity.answer_text = domain.answer_text;
    entity.is_correct = domain.is_correct;
    entity.submitted_at = domain.submitted_at;
    entity.createdAt = domain.createdAt;
    entity.updatedAt = domain.updatedAt;
    entity.deletedAt = domain.deletedAt;
    return entity;
  }
}

export class GameQuestionMapper {
  static toDomain(raw: GameQuestionEntity): GameQuestion {
    const gameQuestion = new GameQuestion();
    gameQuestion.game_question_id = raw.game_question_id;
    gameQuestion.game_id = raw.game_id;
    gameQuestion.question_id = raw.question_id;
    gameQuestion.createdAt = raw.createdAt;
    gameQuestion.updatedAt = raw.updatedAt;
    gameQuestion.deletedAt = raw.deletedAt;
    return gameQuestion;
  }

  static toPersistence(domain: GameQuestion): GameQuestionEntity {
    const entity = new GameQuestionEntity();
    if (domain.game_question_id && typeof domain.game_question_id === 'number') {
      entity.game_question_id = domain.game_question_id;
    }
    entity.game_id = domain.game_id;
    entity.question_id = domain.question_id;
    entity.createdAt = domain.createdAt;
    entity.updatedAt = domain.updatedAt;
    entity.deletedAt = domain.deletedAt;
    return entity;
  }
}
export class GameSessionMapper {
  static toDomain(raw: GameSessionEntity): GameSession {
    const session = new GameSession();
    session.game_session_id = raw.game_session_id;
    session.game_id = raw.game_id;
    session.player_id = raw.player_id;
    session.is_active = raw.is_active;
    session.createdAt = raw.createdAt;
    session.updatedAt = raw.updatedAt;
    session.deletedAt = raw.deletedAt;
    return session;
  }

  static toPersistence(domain: GameSession): GameSessionEntity {
    const entity = new GameSessionEntity();
    if (domain.game_session_id && typeof domain.game_session_id === 'number') {
      entity.game_session_id = domain.game_session_id;
    }
    entity.game_id = domain.game_id;
    entity.player_id = domain.player_id;
    entity.is_active = domain.is_active;
    entity.createdAt = domain.createdAt;
    entity.updatedAt = domain.updatedAt;
    entity.deletedAt = domain.deletedAt;
    return entity;
  }
}
