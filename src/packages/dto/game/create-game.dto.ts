import { Transform, Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsOptional, MinLength } from 'class-validator';

export class StartGameRequestDto {

  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  difficulty: number;

  @ApiProperty({ example: 'Doe' })
  @IsNotEmpty()
  game_title: string ;

  @ApiProperty({ example:1 })
  @IsNotEmpty()
  player_id: number ;
}
