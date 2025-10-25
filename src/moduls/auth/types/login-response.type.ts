import { Player } from '@/packages/domins';

export type LoginResponseType = Readonly<{
  token: string;
  refreshToken: string;
  tokenExpires: number;
  user: Player;
}>;
