## Lumberjack

Lumberjack là mini game on-chain trên Solana: kết nối ví, khởi tạo người chơi, chặt gỗ, và xem chỉ số. Frontend dùng Next.js + React Query; on-chain dùng Anchor.

### How to Play
- Connect your Solana wallet (Phantom) on Devnet.
- Click "Init Player" if this is your first time.
- Click "Chop Wood" to gain wood. Each chop consumes 1 energy.
- Energy regenerates automatically every set interval (default 60s) up to a max (default 10).
- Watch the Stats panel for current Wood, Energy, and a countdown to the next energy.
- If you run out of energy, wait for the countdown to reach zero to get +1 energy.

### Yêu cầu
- Node.js 18+
- pnpm/yarn/npm
- Ví Solana (Phantom) trên Devnet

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

### On-chain (tùy chọn cho phát triển)
Hợp đồng Anchor nằm trong `programs/lumberjack`. Cần cài Anchor/solana-cli nếu muốn build/deploy lại.


