use anchor_lang::prelude::*;
use crate::state::PlayerData;

const MAX_ENERGY: u64 = 10;
// TIME_TO_REFILL_ENERGY tính theo giây (seconds)
const TIME_TO_REFILL_ENERGY: i64 = 60;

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