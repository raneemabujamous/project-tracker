import { DeepPartial } from '../../../../utils/types/deep-partial.type';
import { EntityCondition } from '../../../../utils/types/entity-condition.type';
import { NullableType } from '../../../../utils/types/nullable.type';
import { Player } from '../../../../packages/domins';

export abstract class PlayerRepository {
  abstract create(
    data: Omit<Player, 'player_id' | 'createdAt' | 'deletedAt' | 'updatedAt'>
  ): Promise<Player>;



  abstract findOne(fields: EntityCondition<Player>): Promise<Player>;

}
