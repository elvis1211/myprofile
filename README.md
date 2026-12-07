# Anime Custom Profile ✦

Trang **Custom Profile phong cách Anime** với nhiều hiệu ứng động mượt mà và khả năng **lấy Avatar Discord theo thời gian thực (Realtime)** — mỗi khi bạn đổi avatar trên Discord, trang profile sẽ tự động cập nhật!

## Tính năng nổi bật

- **Realtime Discord Avatar & Presence**:
  - Kết nối trực tiếp **Lanyard WebSocket (`wss://api.lanyard.rest/socket`)**: tự động cập nhật **ngay lập tức** khi bạn đổi Avatar (hỗ trợ cả Nitro GIF động), khung Avatar Decoration, trạng thái Online / Idle / DND, Custom Status, Game đang chơi và bài hát đang nghe trên **Spotify**.
  - **Tự động dự phòng (Fallback API)**: ngay cả khi bạn chưa tham gia server Lanyard, trang web vẫn tự động lấy Avatar Discord realtime qua `discordlookup.mesalytic.moe` và kiểm tra cập nhật định kỳ.
- **Hiệu ứng chuẩn Wallpaper Engine Workshop**:
  - **WebGL Live Wallpaper Shader**: tán hoa anh đào đung đưa tự nhiên theo gió (*Foliage Sway*), tia sáng mặt trăng (*Volumetric God Rays*), ánh đèn thành phố lấp lánh (*City Bokeh Shimmer*), giọt mưa khúc xạ trượt trên kính (*Rain-on-Glass*), tách màu RGB theo nhịp bass và **Camera Depth Parallax** theo chuột.
  - **4 chế độ cảnh chuyển đổi tức thì**:
    - `🌸 Sakura` — Hoa anh đào rơi 3D có lực đẩy gió theo chuột, đom đóm phát sáng & sao băng.
    - `🌧️ Rain` — Mưa đêm Neo-Tokyo xiên góc, bọt nước văng, chớp xa & giọt mưa trượt kính.
    - `✨ Starfall` — Mưa sao băng Makoto Shinkai, bầu trời sao nhấp nháy & cực quang Aurora.
    - `⚡ Cyber` — Scanlines CRT, glitch RGB ngẫu nhiên & ký tự Katakana/Matrix bay lên.
  - **Audio-Responsive Visualizer**: Sóng nhạc gương neon chạy dọc viền đáy màn hình + **vòng Halo Spectrum** xoay quanh Avatar Discord (tự đồng bộ theo bass thực tế qua `AnalyserNode` khi bật BGM).
  - **Zen Mode** (nút `Zen` trên HUD): ẩn thẻ profile để ngắm toàn màn hình wallpaper sống kèm đồng hồ anime lớn (bấm `Esc` để quay lại).
  - **FX Studio**: 4 thanh trượt trực tiếp (*Camera Parallax Depth*, *Wind & Foliage Sway*, *Particle Density*, *Bloom & God Rays*) cùng sóng xung kích (*Click Ripple*) mỗi khi bấm lên nền.
- **Quản lý Social & Tùy chỉnh nhanh**:
  - Gắn sẵn **Discord, Facebook, GitHub, Spotify, TikTok, YouTube** (hỗ trợ thêm Instagram, Steam, X, Website).
  - Nút **Setup ID** ngay trên trang giúp bạn nhập Discord User ID để xem trước avatar realtime và xuất ra `config.js` chỉ với 1 bấm.

## Quy trình Sửa → Khóa → Đưa lên GitHub Pages (3 bước)

### Bước 1: Tự chỉnh thông tin cá nhân trên máy bạn
1. Mở trang web trên máy bạn (`http://127.0.0.1:4173`) → bấm nút **FX & ID** ở góc trên bên phải.
2. Điền **Discord User ID** (bấm **Kết nối** để thấy Avatar Discord realtime hiện lên ngay!), **Tên hiển thị**, **Handle**, **các dòng Bio**, bật/tắt và điền link **Facebook / GitHub / Spotify / TikTok / YouTube**, chọn theme & cảnh Wallpaper Engine mặc định.
   - *(Khuyên dùng)* Tham gia https://discord.gg/lanyard 1 lần để có thêm trạng thái Online & nhạc Spotify realtime.

### Bước 2: Khóa chỉnh sửa trước khi công khai
1. Trong bảng **FX & ID**, bấm nút màu xanh **`🔒 Khóa & Tải config.js (GitHub Pages)`**.
2. Chép file `config.js` vừa tải về **đè lên** file `config.js` trong thư mục dự án.
3. Khi `lockEditing: true`:
   - Toàn bộ phần sửa Discord ID, Tên, Bio, Socials bị **gỡ bỏ hoàn toàn khỏi trang**.
   - Bỏ qua `localStorage`, khách mở link luôn thấy đúng profile chính chủ của bạn.
   - *(Tùy chọn)* Nếu muốn ẩn luôn cả bảng kéo hiệu ứng FX của khách, đổi `allowVisitorFX: false` trong `config.js`.

### Bước 3: Push lên GitHub & Bật GitHub Pages
Chạy các lệnh sau trong thư mục dự án (thay `<username>` và `<repo>` bằng tên GitHub của bạn):

```bash
git init
git add .
git commit -m "Launch anime custom profile"
git branch -M main
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```

Sau đó vào GitHub repo của bạn → **Settings** → **Pages** → mục **Build and deployment**:
- **Source**: `Deploy from a branch`
- **Branch**: `main` / `/ (root)` → bấm **Save**.

Sau khoảng 1–2 phút, trang profile của bạn sẽ online vĩnh viễn tại:
`https://<username>.github.io/<repo>/` (hoặc `https://<username>.github.io/` nếu đặt tên repo là `<username>.github.io`).

> **Khi muốn sửa lại sau này**: mở `config.js` đổi `lockEditing: false` → chỉnh trên máy → bấm lại `🔒 Khóa & Tải config.js` → `git add config.js && git commit -m "Update profile" && git push`.
