## Lumberjack — Các đầu việc tiếp theo

Tài liệu này liệt kê các tính năng sẽ làm tiếp. Đầu tiên sẽ là Bảng Xếp Hạng (Leaderboard), sau đó đến Hệ Thống Chế Tác (Crafting).

### 1) Bảng Xếp Hạng (Leaderboard - top người chơi nhiều gỗ nhất)
- Mục tiêu: Duy trì top-N người chơi sở hữu nhiều gỗ, dữ liệu lưu on-chain và hiển thị lên UI.
- On-chain (Anchor):
  - Thêm PDA `GlobalLeaderboard` (seed: ["leaderboard"]). Trường dữ liệu: `entries: Vec<{ player: Pubkey, wood: u64 }>` kích thước tối đa N.
  - Thêm hàm lệnh `update_leaderboard`, gọi sau mỗi lần `chop_wood`. Thêm/cập nhật thông tin người chơi nếu đủ điều kiện, luôn giữ mảng đúng thứ tự và không vượt quá N.
  - Tuỳ chọn: Trường `last_updated` để hạn chế tần suất cập nhật.
- Frontend (Next.js):
  - Viết hook `useLeaderboard` để lấy dữ liệu của account `GlobalLeaderboard`.
  - Tạo component `Leaderboard.tsx` hiển thị top N; đánh dấu tài khoản ví hiện tại.
  - Làm mới (invalidate) query leaderboard sau mỗi lần `chopWood` hoặc `initPlayer`.
- Điều kiện hoàn thành:
  - Sau khi chặt gỗ, nếu đủ điều kiện thì tài khoản xuất hiện vào top N mà không cần reload thủ công.
  - Dữ liệu ổn định khi reload/trang mới; vẫn hiển thị được nếu số người chơi < N.

### 2) Hệ Thống Chế Tác (Rìu giúp chặt được nhiều gỗ hơn)
- Mục tiêu: Cho phép người chơi chế/upgrade rìu để tăng lượng gỗ chặt và thêm độ bền cho rìu.
- On-chain (Anchor):
  - Thêm PDA `ToolData` (seed: ["tool", player]). Trường: `axe_level: u8`, `durability: u32`.
  - Thêm hàm lệnh `craft_axe(level)` (tốn gỗ theo cấp độ), `repair_axe(amount)` (tiêu tốn gỗ để sửa rìu).
  - Cập nhật `chop_wood`: số gỗ nhận = `1 + axe_level`; giảm độ bền; không cho chặt nếu `durability == 0`.
- Frontend (Next.js):
  - Viết hook `useTools` thao tác dữ liệu `ToolData`.
  - Component `Crafting.tsx` hiển thị chi phí, cấp rìu, độ bền, nút Chế tạo/Sửa chữa.
  - Cập nhật `Actions.tsx` để hiện lượng gỗ nhận được tương ứng mỗi lần chặt.
- Điều kiện hoàn thành:
  - Chế rìu trừ đúng số gỗ, nâng cấp rìu, lưu on-chain.
  - Chặt được nhiều gỗ hơn khi nâng cấp, dừng lại khi hết độ bền.

### Ghi chú
- Chỉ nên chọn N nhỏ (ví dụ 50) cho bảng xếp hạng on-chain để tránh tốn tài nguyên.
- Cân nhắc bổ sung index/off-chain nếu quy mô lớn trong tương lai.
- Các hằng số nên để on-chain để dễ cân bằng, minh bạch.

### Kế tiếp
1. Cài đặt PDA Leaderboard, instruction và UI.
2. Cài đặt PDA Crafting, instruction và UI.

