import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { Lumberjack } from "../target/types/lumberjack";

describe("lumberjack", () => {
  // Configure the client to use the local cluster.
  anchor.setProvider(anchor.AnchorProvider.env());

  const program = anchor.workspace.lumberjack as Program<Lumberjack>;

  const [playerPDA, _] = anchor.web3.PublicKey.findProgramAddressSync(
    [Buffer.from("player"), anchor.getProvider().publicKey.toBuffer()],
    program.programId
  );

  it("Is initialized!", async () => {
    let account;
    try {
      account = await program.account.playerData.fetch(playerPDA);
      console.log("Account exists");
    } catch (error) {
      await program.methods.initPlayer().accounts({
        player: playerPDA,
        signer: anchor.getProvider().publicKey,
      } as any).rpc();

    }
    account = await program.account.playerData.fetch(playerPDA);
    console.log("energy:", account.energy.toString(), "wood:", account.wood.toString());
    console.log("last login:", account.lastLogin.toString());
  });



  it("Can chop wood!", async () => {

    const tx = await program.methods.chopWood().accounts({
      player: playerPDA,
      signer: anchor.getProvider().publicKey,
    } as any).rpc();
    const account = await program.account.playerData.fetch(playerPDA);
    console.log("energy:", account.energy.toString(), "wood:", account.wood.toString());
    console.log("last login:", account.lastLogin.toString());
  });
});
