import { anchorProgram } from "@/util/anchorProgram";
import { getPlayerPDA } from "@/types/lumberjack";
import * as anchor from "@coral-xyz/anchor";
import { PublicKey } from "@solana/web3.js";

export const initPlayer = async (wallet: anchor.Wallet) => {
    const program = await anchorProgram(wallet);
    try {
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
    
    // Lấy histogram PDA
    const [histogramPDA] = PublicKey.findProgramAddressSync(
        [Buffer.from("histogram")],
        program.programId
    );
    
    const chopWood = await program.methods.chopWood().accounts({
        player: playerPDA,
        histogram: histogramPDA,
        signer: wallet.publicKey,
    } as any).rpc({
        skipPreflight: true,   
    });
    return { error: false, player: chopWood };
};

export const initHistogram = async (wallet: anchor.Wallet) => {
    const program = await anchorProgram(wallet);

    const [histogramPDA] = PublicKey.findProgramAddressSync(
        [Buffer.from("histogram")],
        program.programId
    );

    // Check if histogram already exists
    try {
        await (program.account as any).woodHistogram.fetch(histogramPDA);
        console.log("Histogram already exists");
        return { error: false, histogram: "already_exists" };
    } catch {
        console.log("Histogram does not exist, creating new account");
    }

    try {
        const signature = await program.methods
            .initHistogram()
            .accounts({
                histogram: histogramPDA,
                signer: wallet.publicKey,
            } as any)
            .rpc({ skipPreflight: true });

            console.log("Histogram created successfully");
            console.log("Signature:", signature);
            return { error: false, histogram: signature };
    } catch (error) {
        // If send error, check if histogram exists anyway (e.g. "already processed")
        try {
            await (program.account as any).woodHistogram.fetch(histogramPDA);
            console.log("Histogram created despite send error");
            return { error: false, histogram: "created" };
        } catch {
            throw error;
        }
    }
};