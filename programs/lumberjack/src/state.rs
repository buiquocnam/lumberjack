use anchor_lang::prelude::*;

#[account]
pub struct PlayerData {
    pub name: String,
    pub level: u64,
    pub wood: u64,
    pub xp: u64,
    pub energy: u64,
    pub last_login: i64,
}

#[account]
pub struct WoodHistogram {
    pub buckets: [u32; 20], // 0-9, 10-19, 20-29, ..., 190-199
    pub total_players: u32,
}
