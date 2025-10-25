import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, Repository } from 'typeorm';
import { PlayerEntity } from '../entities/player.entity'
import { NullableType } from '../../../../../../utils/types/nullable.type';
import { Player } from '../../../../../../packages/domins';
import { PlayerRepository } from '../../player.repository';
import { PlayerMapper } from '../mappers/player.mapper';
import { EntityCondition } from '../../../../../../utils/types/entity-condition.type';

@Injectable()
export class UsersRelationalRepository implements PlayerRepository {
  constructor(
    @InjectRepository(PlayerEntity)
    private readonly usersRepository: Repository<PlayerEntity>
  ) {}

  async create(data: Player): Promise<Player> {
    const persistenceModel = PlayerMapper.toPersistence(data);
    const newEntity = await this.usersRepository.save(
      this.usersRepository.create(persistenceModel)
    );
    return PlayerMapper.toDomain(newEntity);
  }
  async findOne(fields: EntityCondition<Player>): Promise<NullableType<Player>> {
    console.log("fields::",fields)
    const entity = await this.usersRepository.findOne({
      where: fields as FindOptionsWhere<PlayerEntity>,
    });

    return entity ? PlayerMapper.toDomain(entity) : null;
  }

}
