use anchor_lang::prelude::*;

pub fn handler(ctx: Context<crate::InitPlayer>) -> Result<()> {
    ctx.accounts.player.energy = 10; // MAX_ENERGY
    ctx.accounts.player.last_login = Clock::get()?.unix_timestamp;
    Ok(())
}
