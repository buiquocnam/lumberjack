use anchor_lang::prelude::*;

declare_id!("7LPDu47SWCJ4vxQQSYaDp8Kc9tX3wpKVhcARuaCrtfx4");

pub mod state;
pub mod errors;
pub mod logic;
pub mod instructions;

// Import account structs and handlers
use instructions::init_player::handler as init_player_handler;
use instructions::init_histogram::handler as init_histogram_handler;
use instructions::chop_wood::handler as chop_wood_handler;
use instructions::get_player_rank::handler as get_player_rank_handler;

// Account structs need to be in the same module as #[program]
#[derive(Accounts)]
pub struct InitPlayer<'info> {
    #[account(mut)]
    pub signer: Signer<'info>,

    #[account( init, payer = signer, space = 1000, seeds = [b"player", signer.key().as_ref()], bump)]
    pub player: Account<'info, state::PlayerData>,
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
    pub player: Account<'info, state::PlayerData>,
    
    #[account(
        mut,
        seeds = [b"histogram"],
        bump
    )]
    pub histogram: Account<'info, state::WoodHistogram>,
}

#[derive(Accounts)]
pub struct InitHistogram<'info> {
    #[account(mut)]
    pub signer: Signer<'info>,
    
    #[account(
        init,
        payer = signer,
        space = 8 + (20 * 4) + 4, // discriminator + buckets + total_players
        seeds = [b"histogram"],
        bump
    )]
    pub histogram: Account<'info, state::WoodHistogram>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct GetPlayerRank<'info> {
    pub histogram: Account<'info, state::WoodHistogram>,
}

#[program]
pub mod lumberjack {
    use super::*;

    pub fn init_player(ctx: Context<InitPlayer>) -> Result<()> {
        init_player_handler(ctx)
    }

    pub fn chop_wood(ctx: Context<ChoopWood>) -> Result<()> {
        chop_wood_handler(ctx)
    }

    pub fn init_histogram(ctx: Context<InitHistogram>) -> Result<()> {
        init_histogram_handler(ctx)
    }

    pub fn get_player_rank(ctx: Context<GetPlayerRank>, wood: u64) -> Result<u32> {
        get_player_rank_handler(ctx, wood)
    }
}