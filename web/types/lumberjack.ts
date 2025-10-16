import { PublicKey } from '@solana/web3.js';

export interface PlayerData {
  name: string;
  level: number;
  wood: number;
  xp: number;
  energy: number;
  lastLogin: number;
}


export const LUMBERJACK_PROGRAM_ID = new PublicKey('7LPDu47SWCJ4vxQQSYaDp8Kc9tX3wpKVhcARuaCrtfx4');

export const PLAYER_SEED = 'player';

export function getPlayerPDA(signer: PublicKey, programId: PublicKey = LUMBERJACK_PROGRAM_ID): [PublicKey, number] {
  return PublicKey.findProgramAddressSync(
    [Buffer.from(PLAYER_SEED), signer.toBuffer()],
    programId
  );
}
