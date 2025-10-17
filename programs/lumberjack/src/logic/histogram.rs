use anchor_lang::prelude::*;
use crate::state::WoodHistogram;

pub fn update_histogram(
    histogram: &mut Account<WoodHistogram>, 
    old_wood: u64, 
    new_wood: u64
) -> Result<()> {
    // Giảm bucket cũ
    let old_bucket = (old_wood / 10).min(19) as usize;
    histogram.buckets[old_bucket] = histogram.buckets[old_bucket].saturating_sub(1);
    
    // Tăng bucket mới
    let new_bucket = (new_wood / 10).min(19) as usize;
    histogram.buckets[new_bucket] = histogram.buckets[new_bucket].saturating_add(1);
    
    // Nếu là lần đầu (old_wood = 0), tăng total_players
    if old_wood == 0 {
        histogram.total_players += 1;
    }
    
    Ok(())
}

pub fn estimate_rank(wood: u64, histogram: &WoodHistogram) -> u32 {
    let bucket = (wood / 10).min(19) as usize;
    let mut rank = 0;
    
    // Đếm tất cả bucket cao hơn
    for i in (bucket + 1)..20 {
        rank += histogram.buckets[i];
    }
    
    // Ước lượng trong bucket hiện tại (giả sử phân bố đều)
    let bucket_start: u64 = (bucket as u64) * 10;
    let bucket_end: u64 = ((bucket as u64) + 1u64) * 10;
    let position_in_bucket = (wood - bucket_start) as f32 / (bucket_end - bucket_start) as f32;
    rank += (histogram.buckets[bucket] as f32 * (1.0 - position_in_bucket)) as u32;
    
    rank + 1
}