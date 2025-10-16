use anchor_lang::prelude::*;

declare_id!("7LPDu47SWCJ4vxQQSYaDp8Kc9tX3wpKVhcARuaCrtfx4");

const MAX_ENERGY: u64 = 10;
// TIME_TO_REFILL_ENERGY tính theo giây (seconds)
const TIME_TO_REFILL_ENERGY: i64 = 60;
#[program]
pub mod lumberjack {
    use super::*;

    pub fn init_player(ctx: Context<InitPlayer>) -> Result<()> {
        ctx.accounts.player.energy = MAX_ENERGY;
        ctx.accounts.player.last_login = Clock::get()?.unix_timestamp;

        Ok(())
    }

    pub fn chop_wood(ctx: Context<ChoopWood>) -> Result<()> {
        let account = &mut ctx.accounts.player;
        update_energy(account)?;

        if account.energy == 0 {
            return Err(LumberjackError::NotEnoughEnergy.into());
        }

        account.wood += 1;
        account.energy -= 1;

        Ok(())
    }
}

pub fn update_energy(player: &mut Account<PlayerData>) -> Result<()> {
    let mut time_passed = Clock::get()?.unix_timestamp - player.last_login;
    let mut time_spent = 0;

    while time_passed > TIME_TO_REFILL_ENERGY  {
        time_passed -= TIME_TO_REFILL_ENERGY;
        player.energy += 1;
        time_spent += TIME_TO_REFILL_ENERGY;

        if player.energy >= MAX_ENERGY {
            break;
        }
    }

    if player.energy >= MAX_ENERGY {
        player.last_login = Clock::get()?.unix_timestamp;
    } else {
        player.last_login += time_spent;
    }

    Ok(())
}

#[derive(Accounts)]
pub struct InitPlayer<'info> {
    #[account(mut)]
    pub signer: Signer<'info>,

    #[account( init, payer = signer, space = 1000, seeds = [b"player", signer.key().as_ref()], bump)]
    pub player: Account<'info, PlayerData>,
    pub system_program: Program<'info, System>,
}


#[derive(Accounts)]
pub struct ChoopWood<'info> {
    pub signer: Signer<'info>,

    #[account(
        mut,
        seeds = [b"player", signer.key().as_ref()],
        bump
    )]
    pub player: Account<'info, PlayerData>,
}

#[account]
pub struct PlayerData {
    pub name: String,
    pub level: u64,
    pub wood: u64,
    pub xp: u64,
    pub energy: u64,
    pub last_login: i64,
}

#[error_code]
pub enum LumberjackError {
    #[msg("Not enough energy")]
    NotEnoughEnergy,
}