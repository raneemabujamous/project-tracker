import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { DataSource, DataSourceOptions } from 'typeorm';
import { PlayerModule } from './moduls/player/player.module';
import { AuthModule } from './moduls/auth/auth.module';
import { GameModule } from './moduls/game/game.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: 'postgres',
        host: 'localhost',
        port: 5432,
        username: 'postgres',
        password: 'MYDKHDR@2018',
        database: 'postgres',
        autoLoadEntities: true,
        synchronize: true,
      }),
      dataSourceFactory: async (options: DataSourceOptions | undefined) => {
        if (!options) {
          throw new Error('TypeORM options are undefined.');
        }
        return new DataSource(options).initialize();
      },
    }),
    PlayerModule,
    AuthModule,
    GameModule
  ],
})
export class AppModule {}
