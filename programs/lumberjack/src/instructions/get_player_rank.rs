use anchor_lang::prelude::*;
use crate::logic::histogram::estimate_rank;

pub fn handler(ctx: Context<crate::GetPlayerRank>, wood: u64) -> Result<u32> {
    let histogram = &ctx.accounts.histogram;
    Ok(estimate_rank(wood, histogram))
}
