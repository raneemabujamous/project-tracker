import { Player } from '../../../../../../packages/domins';
import { PlayerEntity } from '../entities/player.entity'

export class PlayerMapper {
  static toDomain(raw: PlayerEntity): Player {
    const user = new Player();
    user.player_id = raw.player_id;
    user.email = raw.email;
    user.password = raw.password;
    user.previousPassword = raw.previousPassword;
    user.first_name = raw.first_name;
    user.last_name = raw.last_name;
    user.createdAt = raw.createdAt;
    user.updatedAt = raw.updatedAt;
    user.deletedAt = raw.deletedAt;
    return user;
  }

  static toPersistence(user: Player): PlayerEntity {
    const userEntity = new PlayerEntity();
    if (user.player_id && typeof user.player_id === 'number') {
      userEntity.player_id = user.player_id;
    }
    userEntity.email = user.email;
    userEntity.password = user.password;
    userEntity.previousPassword = user.previousPassword;
    userEntity.first_name = user.first_name;
    userEntity.last_name = user.last_name;
    userEntity.createdAt = user.createdAt;
    userEntity.updatedAt = user.updatedAt;
    userEntity.deletedAt = user.deletedAt;
    return userEntity;
  }
}
