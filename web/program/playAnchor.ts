import { anchorProgram } from "@/util/anchorProgram";
import { getPlayerPDA } from "@/types/lumberjack";
import * as anchor from "@coral-xyz/anchor";

export const initPlayer = async (wallet: anchor.Wallet) => {
    try {
        const program = await anchorProgram(wallet);
        const [playerPDA, _] = getPlayerPDA(wallet.publicKey);
        
        // Check if account already exists
        try {
            await (program.account as any).playerData.fetch(playerPDA);
            console.log("Player already exists");
            return { error: false, player: "already_exists" };
        } catch {
            console.log("Player does not exist, creating new account");
        }
        
        const initPlayer = await program.methods.initPlayer().accounts({
            player: playerPDA,
            signer: wallet.publicKey,
        } as any).rpc();
        return { error: false, player: initPlayer };
    } catch (error) {
        console.error("initPlayer error:", error);
        return { error: true, message: error instanceof Error ? error.message : String(error) };
    }
};

export const chopWood = async (wallet: anchor.Wallet) => {
    const program = await anchorProgram(wallet);
    const [playerPDA, _] = getPlayerPDA(wallet.publicKey);
    
    
    const chopWood = await program.methods.chopWood().accounts({
        player: playerPDA,
        signer: wallet.publicKey,
    } as any).rpc({
        skipPreflight: true,   
    });
    return { error: false, player: chopWood };
};