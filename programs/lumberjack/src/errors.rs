use anchor_lang::prelude::*;

#[error_code]
pub enum LumberjackError {
    #[msg("Not enough energy")]
    NotEnoughEnergy,
}
