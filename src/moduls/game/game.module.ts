import { Module } from '@nestjs/common';

import { GamesController } from './game.controller';

import { GamesService } from './game.service';
import { RelationalGamePersistenceModule } from './infrastructure/persistence/relational/relational-persistence.module';
import { AuthModule } from '../auth/auth.module';
import { PlayerModule } from '../player/player.module';
const infrastructurePersistenceModule = RelationalGamePersistenceModule;

@Module({
  imports: [infrastructurePersistenceModule,   PlayerModule, AuthModule, // <- VERY IMPORTANT!
],
  controllers: [GamesController],
  providers: [GamesService],
  exports: [GamesService, infrastructurePersistenceModule],
})
export class GameModule {}
