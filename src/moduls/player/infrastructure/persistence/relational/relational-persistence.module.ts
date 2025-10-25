import { Module } from '@nestjs/common';
import { PlayerRepository } from '../player.repository';
import { UsersRelationalRepository } from './repositories/player.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PlayerEntity } from './entities/player.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PlayerEntity])],
  providers: [
    {
      provide: PlayerRepository,
      useClass: UsersRelationalRepository,
    },
  ],
  exports: [PlayerRepository],
})
export class RelationalUserPersistenceModule {}
