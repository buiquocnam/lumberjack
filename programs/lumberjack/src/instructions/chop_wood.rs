use anchor_lang::prelude::*;
use crate::logic::{energy::update_energy, histogram::update_histogram};
use crate::errors::LumberjackError;

pub fn handler(ctx: Context<crate::ChoopWood>) -> Result<()> {
    let account = &mut ctx.accounts.player;
    update_energy(account)?;

    if account.energy == 0 {
        return Err(LumberjackError::NotEnoughEnergy.into());
    }

    let old_wood = account.wood;
    account.wood += 1;
    account.energy -= 1;

    // Cập nhật histogram
    update_histogram(&mut ctx.accounts.histogram, old_wood, account.wood)?;

    Ok(())
}
