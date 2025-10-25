import {
  Injectable,
} from '@nestjs/common';
import { GameRepository } from './infrastructure/persistence/game.repository';
import { Player } from '../../packages/domins'
import { NullableType } from '@/utils/types/nullable.type';
import { EntityCondition } from '@/utils/types/entity-condition.type';
import { PlayerRepository } from '../player/infrastructure/persistence/player.repository';

@Injectable()
export class GamesService {
  constructor(private readonly gameRepository: GameRepository,
    private readonly playerRepository :PlayerRepository

    
  ) {}
  
  private generateQuestion(difficulty: number): { question: string; answer: string } {
    const config = {
      1: { operands: 2, digits: 1 },
      2: { operands: 3, digits: 2 },
      3: { operands: 4, digits: 3 },
      4: { operands: 5, digits: 4 },
    }[difficulty];

    const ops = ['+', '-', '*', '/'];
    const nums = Array.from({ length: config.operands }, () =>
      Math.floor(Math.random() * Math.pow(10, config.digits))
    );
    const operations = Array.from({ length: config.operands - 1 }, () =>
      ops[Math.floor(Math.random() * ops.length)]
    );

    let expression = `${nums[0]}`;
    for (let i = 1; i < nums.length; i++) {
      expression += ` ${operations[i - 1]} ${nums[i]}`;
    }

    let answer: string;
    try {
      answer = eval(expression).toFixed(2);
    } catch {
      answer = 'NaN';
    }

    return { question: expression, answer };
  }

  async startNewGame(game_title: string, player_id: number, difficulty: number) {
    const player = await this.playerRepository.findOne({ player_id: player_id });

    if (!player) {
      return {
        message: 'Player does not exist',
      };
    }

    const game = await this.gameRepository.createGame({game_title:game_title, difficulty:difficulty ,time_started:new Date()});

    const { question, answer } = this.generateQuestion(difficulty);
    const savedQuestion = await this.gameRepository.createQuestion({
      question_title: question,
      correct_answer: answer,
    });

    const createGameQuestion =  await this.gameRepository.createGameQuestion({
      game_id: game.game_id,
      question_id: savedQuestion.question_id,

    });

    const session = await   await this.gameRepository.createSession({
      game_id: game.game_id,
      player_id,
      is_active: true,
    });

    return {
      message: `Hello ${player.first_name}, find your submit API URL below`,
      submit_url: `/game/${session.game_session_id}/submit`,
      question,
      time_started: game.time_started,
    };
  }

  async submitAnswer(gameId: number, playerId: number, submittedAnswer: number) {
    const session = await this.gameRepository.findSession(gameId, playerId);
  
    if (!session || !session.is_active) {
      throw new Error('Game session not found or already ended.');
    }
  
    const previousAnswers = await this.gameRepository.findAnswers(session.game_session_id);
  
    const gameQuestions = await this.gameRepository.findGameQuestions(gameId);
  
    const currentQuestionLink = gameQuestions[previousAnswers.length];
    if (!currentQuestionLink) {
      return { message: 'No more questions left in this game.' };
    }
  
    const question = await this.gameRepository.findQuestionById(currentQuestionLink.question_id);
  
    const isCorrect =
      parseFloat(Number(submittedAnswer).toFixed(2)) ===
      parseFloat(Number(question.correct_answer).toFixed(2));
  
    const submittedAt = new Date();
  
    const savedAnswer = await this.gameRepository.saveAnswer({
      game_session_id: session.game_session_id,
      question_id: question.question_id,
      answer_text: submittedAnswer.toString(),
      is_correct: isCorrect,
      submitted_at: submittedAt,
    });
  
    const timeTaken =
      previousAnswers.length > 0
        ? (submittedAt.getTime() -
            new Date(previousAnswers[previousAnswers.length - 1].submitted_at).getTime()) / 1000
        : (submittedAt.getTime() - new Date(session.createdAt).getTime()) / 1000;
  
    const nextQ = gameQuestions[previousAnswers.length + 1];
    let nextQuestion = null;
  
    if (nextQ) {
      const nextQuestionEntity = await this.gameRepository.findQuestionById(nextQ.question_id);
      nextQuestion = {
        submit_url: `/game/${gameId}/submit`,
        question: nextQuestionEntity.question_title,
      };
    }
  
    return {
      result: isCorrect
        ? `Good job, your answer is correct!`
        : `Sorry, your answer is incorrect.`,
      time_taken: timeTaken,
      next_question: nextQuestion,
      current_score: `${[...previousAnswers, savedAnswer].filter((a) => a.is_correct).length}/${
        previousAnswers.length + 1
      }`,
    };
  }
  async endGame(gameId: number ) {
    const sessions = await this.gameRepository.findSessionsByGame(gameId);
    for (const session of sessions) {
      session.is_active = false;
      await this.gameRepository.updateSession(session.game_session_id, session);
    }
  
    return {
      message: 'Game ended successfully',
    };
  }
  async joinGame(gameId: number, playerId: number) {
    const player = await this.playerRepository.findOne({ player_id: playerId });
    if (!player) {
      return { result: 'Player does not exist.' };
    }
  
    const game = await this.gameRepository.findGameById(gameId);
    if (!game) {
      return { result: 'Game not found.' };
    }
  
    const existingSession = await this.gameRepository.findSession(gameId, playerId);
    if (existingSession) {
      return { result: `Sorry ${player.first_name}, game ended or already joined.` };
    }
  
    const session = await this.gameRepository.createSession({
      game_id: gameId,
      player_id: playerId,
      is_active: true,
    });
  
    const gameQuestions = await this.gameRepository.findGameQuestions(gameId);
    const firstQuestion = await this.gameRepository.findQuestionById(gameQuestions[0].question_id);
  
    return {
      result: `Welcome ${player.first_name}, now you can participate!`,
      next_question: {
        submit_url: `/game/${gameId}/submit`,
        question: firstQuestion.question_title,
      },
    };
  }
    // Get the result for a specific player in a game
async getPlayerResult(gameId: number, playerId: number) {
  const session = await this.gameRepository.findSession(gameId, playerId);
  if (!session) {
    throw new Error('Game session not found.');
  }

  const answers = await this.gameRepository.findAnswers(session.game_session_id);
  const game = await this.gameRepository.getGameById(gameId);

  const totalCorrect = answers.filter((a) => a.is_correct).length;
  const totalQuestions = answers.length;

  const totalTimeSpent = answers.reduce((acc, curr, index, arr) => {
    const current = new Date(curr.submitted_at).getTime();
    const prev = index === 0 ? new Date(session.createdAt).getTime() : new Date(arr[index - 1].submitted_at).getTime();
    return acc + (current - prev);
  }, 0) / 1000;

  let best = null;
  let minTime = Infinity;

  for (let i = 0; i < answers.length; i++) {
    const currentTime = new Date(answers[i].submitted_at).getTime();
    const prevTime = i === 0 ? new Date(session.createdAt).getTime() : new Date(answers[i - 1].submitted_at).getTime();
    const time = (currentTime - prevTime) / 1000;

    if (answers[i].is_correct && time < minTime) {
      const question = await this.gameRepository.findQuestionById(answers[i].question_id);
      best = {
        question: question.question_title,
        answer: answers[i].answer_text,
        time_taken: time,
      };
      minTime = time;
    }
  }

  const history = await Promise.all(
    answers.map(async (ans, index) => {
      const question = await this.gameRepository.findQuestionById(ans.question_id);
      const time = index === 0
        ? (new Date(ans.submitted_at).getTime() - new Date(session.createdAt).getTime()) / 1000
        : (new Date(ans.submitted_at).getTime() - new Date(answers[index - 1].submitted_at).getTime()) / 1000;

      return {
        question: question.question_title,
        answer: ans.answer_text,
        is_correct: ans.is_correct,
        time_taken: time,
      };
    })
  );

  return {
    difficulty: game.difficulty,
    current_score: `${totalCorrect}/${totalQuestions}`,
    total_time_spent: totalTimeSpent,
    best_score: best,
    history,
  };
}
// Get the result for all players in a game
async getAllPlayerResults(gameId: number) {
  const game = await this.gameRepository.getGameById(gameId);
  const sessions = await this.gameRepository.findAllSessionsByGameId(gameId);

  const allResults = await Promise.all(
    sessions.map(async (session) => {
      const answers = await this.gameRepository.findAnswers(session.game_session_id);
      const correct = answers.filter((a) => a.is_correct).length;
      const total = answers.length;

      let best = null;
      let minTime = Infinity;

      for (let i = 0; i < answers.length; i++) {
        const time = i === 0
          ? (new Date(answers[i].submitted_at).getTime() - new Date(session.createdAt).getTime()) / 1000
          : (new Date(answers[i].submitted_at).getTime() - new Date(answers[i - 1].submitted_at).getTime()) / 1000;

        if (answers[i].is_correct && time < minTime) {
          const question = await this.gameRepository.findQuestionById(answers[i].question_id);
          best = {
            player: session.player_id,
            question: question.question_title,
            answer: answers[i].answer_text,
            time_taken: time,
          };
          minTime = time;
        }
      }

      return {
        player_id: session.player_id,
        score: correct,
        best_score: best,
      };
    })
  );

  const winners = (() => {
    const maxScore = Math.max(...allResults.map((r) => r.score));
    const topPlayers = allResults.filter((r) => r.score === maxScore);

    if (topPlayers.length === 1) return [topPlayers[0]];
    
    const minTime = Math.min(...topPlayers.map((r) => r.best_score?.time_taken || Infinity));
    return topPlayers.filter((r) => r.best_score?.time_taken === minTime);
  })();

  return {
    difficulty: game.difficulty,
    winners,
    best_score: winners[0]?.best_score,
    scores: allResults.map(r => ({
      player: r.player_id,
      score: r.score,
    })),
  };
}

  
}
