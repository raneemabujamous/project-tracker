import { Player } from '@/packages/domins';

export type JwtPayloadType = Pick<Player, 'player_id'> & {
  session_id: string;
  iat: number;
  exp: number;
};
