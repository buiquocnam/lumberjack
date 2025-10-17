import { useQuery } from "@tanstack/react-query";
import { AnchorWallet } from "@solana/wallet-adapter-react";
import { anchorProgram } from "@/util/anchorProgram";
import { BN } from "@coral-xyz/anchor";
import { PublicKey } from "@solana/web3.js";

export const fetchPlayerRank = async (wallet: AnchorWallet, wood: number): Promise<number> => {
  try {
    const program = await anchorProgram(wallet as any);
    
    // Lấy histogram PDA
    const [histogramPDA] = PublicKey.findProgramAddressSync(
      [Buffer.from("histogram")],
      program.programId
    );
    
    console.log("Histogram PDA:", histogramPDA.toBase58());
    console.log("Wood amount:", wood);
   
    // Gọi instruction get_player_rank
    const rank = await program.methods
      .getPlayerRank(new BN(wood))
      .accounts({
        histogram: histogramPDA,
      })
      .view() as number;
    
    console.log("Calculated rank:", rank);
    return rank;
  } catch (error) {
    console.error("fetchPlayerRank error:", error);
    throw error;
  }
};

export const usePlayerRank = (wallet: AnchorWallet | null, wood: number) => {
  return useQuery({
    queryKey: ["playerRank", wallet?.publicKey?.toBase58(), wood],
    queryFn: () => {
      if (!wallet) throw new Error("Wallet not connected");
      return fetchPlayerRank(wallet, wood);
    },
    enabled: !!wallet && wood > 0,
    retry: false, // Tắt retry để không spam error
    refetchOnWindowFocus: false, // Tắt refetch khi focus window
    staleTime: 30000, // cache 30s
  });
};
