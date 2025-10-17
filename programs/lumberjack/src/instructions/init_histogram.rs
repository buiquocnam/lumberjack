use anchor_lang::prelude::*;

pub fn handler(ctx: Context<crate::InitHistogram>) -> Result<()> {
    let histogram = &mut ctx.accounts.histogram;
    histogram.buckets = [0; 20];
    histogram.total_players = 0;
    Ok(())
}
