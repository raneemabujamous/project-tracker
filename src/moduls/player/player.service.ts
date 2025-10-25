import {
  Injectable,
} from '@nestjs/common';
import { CreateUserDto } from '../../packages/dto/player';
import { PlayerRepository } from './infrastructure/persistence/player.repository';
import { Player } from '../../packages/domins'
import { NullableType } from '@/utils/types/nullable.type';
import { EntityCondition } from '@/utils/types/entity-condition.type';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: PlayerRepository) {}

  async create(createProfileDto: CreateUserDto): Promise<Player> {
    const clonedPayload = {
      provider: createProfileDto.email,
      ...createProfileDto,
    };
    if (clonedPayload.password) {
      clonedPayload.password = clonedPayload.password
    }

    if (clonedPayload.email) {
      const userObject = await this.usersRepository.findOne({
        email: clonedPayload.email,
      });
      if (userObject) {

        return  userObject
      }
    }

    return this.usersRepository.create(clonedPayload);
  }
  findOne(fields: EntityCondition<Player>): Promise<NullableType<Player>> {
    return this.usersRepository.findOne(fields);
  }


  
}
