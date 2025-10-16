import { ConfirmOptions, Connection } from "@solana/web3.js";
import { Idl, Program, AnchorProvider, Wallet, Provider } from "@coral-xyz/anchor";
import { WalletNotConnectedError } from "@solana/wallet-adapter-base";


export const getProvider = (wallet: Wallet, network?: string) => {
  const opts = {
    preflightCommitment: "confirmed" as ConfirmOptions,
    endpoint: (process.env.NEXT_PUBLIC_DEVNET_RPC as string),
  };
  console.log("opts.endpoint", opts.endpoint);
  const connection = new Connection(opts.endpoint, opts.preflightCommitment);
  const provider = new AnchorProvider(connection, wallet, opts.preflightCommitment);
  return provider;
};
export const anchorProgram = async (wallet: Wallet, network?: string) => {
    if (!wallet || !wallet.publicKey) {
      throw new WalletNotConnectedError();
    }
  
    const provider = getProvider(wallet, network);
    
    // Dynamic import IDL qua alias @ (await tới @lumberjack.json)
    const idl = (await import("@/idl/lumberjack.json")).default as Idl;
    const program = new Program<Idl>(idl , provider);
    
    console.log("programId", program.programId.toBase58());
    return program;
};