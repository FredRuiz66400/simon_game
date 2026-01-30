export type Color = 'green' | 'red' | 'yellow' | 'blue';

export const GameStatus = {
  IDLE: 'IDLE',
  PLAYING_SEQUENCE: 'PLAYING_SEQUENCE',
  WAITING_FOR_INPUT: 'WAITING_FOR_INPUT',
  GAME_OVER: 'GAME_OVER'
} as const;

export type GameStatus = typeof GameStatus[keyof typeof GameStatus];

export interface GameState {
  sequence: Color[];
  userSequence: Color[];
  score: number;
  bestScore: number;
  status: GameStatus;
  isStrictMode: boolean;
}
