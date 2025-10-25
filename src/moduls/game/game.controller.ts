import {
  Controller,
  Post,
  Body,
  Param,
  Put,
  Get,
  Query,
  UseGuards,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import { GamesService } from './game.service';
import { StartGameRequestDto, SubmitAnswerDto } from '@/packages/dto/game';
import { ApiBearerAuth, ApiTags, ApiParam } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { AuthUser } from '../player/player.decorator';
import { JwtPayloadType } from '../auth/strategies/types/jwt-payload.type';

@ApiTags('Players')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller({
  path: 'players',
  version: '1',
})
export class GamesController {
  constructor(private readonly gameService: GamesService) {}

  /**
   * ✅ Start a New Game
   */
  @Post('/start')
  @HttpCode(HttpStatus.CREATED)
  async startGame(
    @AuthUser() jwtPayload: JwtPayloadType,
    @Body() body: StartGameRequestDto
  ) {
    const { game_title, difficulty } = body;
    const player_id = jwtPayload.player_id;
    return this.gameService.startNewGame(game_title, player_id, difficulty);
  }

  /**
   * ✅ Submit an Answer
   */
  @Post('/game/:game_id/submit')
  @HttpCode(HttpStatus.OK)
  async submitAnswer(
    @AuthUser() jwtPayload: JwtPayloadType,
    @Param('game_id') gameId: number,
    @Body() body: SubmitAnswerDto
  ) {
    const player_id = jwtPayload.player_id;
    return this.gameService.submitAnswer(gameId, player_id, body.answer);
  }

  /**
   * ✅ Join a Game
   */
  @Put('/:gameId/join')
  @HttpCode(HttpStatus.OK)
  async joinGame(
    @AuthUser() jwtPayload: JwtPayloadType,
    @Param('gameId') gameId: number
  ) {
    const player_id = jwtPayload.player_id;
    return this.gameService.joinGame(gameId, player_id);
  }

  /**
   * ✅ End an Active Game
   */
  @Get('/:gameId/end')
  @HttpCode(HttpStatus.OK)
  async endGame(
    @AuthUser() jwtPayload: JwtPayloadType,
    @Param('gameId') gameId: number
  ) {
    const player_id = jwtPayload.player_id;
    return this.gameService.endGame(gameId);
  }

  /**
   * ✅ Get Player Result for a Game
   */
  @Get('/result/me/:gameId')
  @HttpCode(HttpStatus.OK)
  async getPlayerResult(
    @AuthUser() jwtPayload: JwtPayloadType,
    @Param('gameId') gameId: number
  ) {
    const player_id = jwtPayload.player_id;
    return this.gameService.getPlayerResult(gameId, player_id);
  }

  /**
   * ✅ Get All Player Results for a Game
   */
  @Get('/player/all/:gameId')
  @HttpCode(HttpStatus.OK)
  async getGameResult(
    @AuthUser() jwtPayload: JwtPayloadType,
    @Param('gameId') gameId: number
  ) {
    return this.gameService.getAllPlayerResults(gameId);
  }
}
