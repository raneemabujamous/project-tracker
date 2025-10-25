import {
  Controller,
  Post,
  Body,
  Param,
  Delete,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import { ApiBearerAuth, ApiParam, ApiTags } from '@nestjs/swagger';
import { UsersService } from './player.service';
@ApiBearerAuth()
@ApiTags('Players')
@Controller({
  path: 'players',
  version: '1',
})
export class UsersController {
  constructor(private readonly usersService: UsersService,
  ) {}

}
