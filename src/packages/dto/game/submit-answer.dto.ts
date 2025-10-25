import { Transform, Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsOptional, MinLength } from 'class-validator';

export class SubmitAnswerDto {

  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  player_id: number;

  @ApiProperty({ example: 'Doe' })
  @IsNotEmpty()
  answer: number ;
}




export class JoinGameDto {
  player_id: number;
}
