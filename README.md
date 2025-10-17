## Lumberjack

Lumberjack là mini game on-chain trên Solana: kết nối ví, khởi tạo người chơi, chặt gỗ, và xem chỉ số. Frontend dùng Next.js + React Query; on-chain dùng Anchor với cấu trúc modular.

### How to Play
- Connect your Solana wallet (Phantom) on Devnet.
- Click "Init Histogram" first (one-time setup for the entire game).
- Click "Init Player" if this is your first time.
- Click "Chop Wood" to gain wood. Each chop consumes 1 energy.
- Energy regenerates automatically every set interval (default 60s) up to a max (default 10).
- Watch the Stats panel for current Wood, Energy, and a countdown to the next energy.
- Use "Get Rank" to see your ranking based on wood count compared to all players.
- If you run out of energy, wait for the countdown to reach zero to get +1 energy.

### Features
- **Energy System**: Auto-regenerating energy with configurable intervals
- **Global Ranking**: Histogram-based ranking system showing your position among all players
- **On-chain Stats**: All player data stored on Solana blockchain
- **Modular Architecture**: Clean separation of concerns in the Anchor program

### Yêu cầu
- Node.js 18+
- pnpm/yarn/npm
- Ví Solana (Phantom) trên Devnet
- Anchor CLI (for development)

### Chạy nhanh (Frontend)
```bash
cd web
pnpm install   # hoặc: yarn / npm i
pnpm dev       # hoặc: yarn dev / npm run dev
```

Mở trình duyệt tại `http://localhost:3000`, kết nối ví Devnet và bắt đầu.

### Biến môi trường (tùy chọn)
- `NEXT_PUBLIC_ENERGY_REGEN_INTERVAL_MS` (mặc định 60000)
- `NEXT_PUBLIC_MAX_ENERGY` (mặc định không giới hạn)

### On-chain Development
Hợp đồng Anchor nằm trong `programs/lumberjack` với cấu trúc modular:

```
src/
├── lib.rs                    # Main program với #[program] và account structs
├── state.rs                  # PlayerData, WoodHistogram
├── errors.rs                 # LumberjackError
├── logic/
│   ├── energy.rs            # update_energy function
│   └── histogram.rs         # update_histogram, estimate_rank functions
└── instructions/
    ├── init_player.rs       # init_player handler
    ├── init_histogram.rs    # init_histogram handler
    ├── chop_wood.rs         # chop_wood handler
    └── get_player_rank.rs   # get_player_rank handler
```

#### Build & Deploy
```bash
# Build program
anchor build

# Deploy to devnet
anchor deploy --provider.cluster devnet

# Update IDL for frontend
cp target/idl/lumberjack.json web/idl/lumberjack.json
```

### Game Mechanics
- **Wood Collection**: Each chop adds 1 wood to your total
- **Energy Management**: Energy regenerates every 60 seconds, max 10 energy
- **Global Histogram**: Tracks distribution of wood counts across all players
- **Ranking Algorithm**: Estimates your rank based on histogram buckets (0-9, 10-19, etc.)
- **Player Data**: Stored in PDA with seeds `["player", signer]`
- **Histogram Data**: Global PDA with seed `["histogram"]`


