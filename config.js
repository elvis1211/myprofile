/**
 * ============================================================
 *  ANIME CUSTOM PROFILE — CẤU HÌNH CÁ NHÂN (CONFIG)
 * ============================================================
 */
window.PROFILE_CONFIG = {
  // 0. CHẾ ĐỘ KHÓA CHỈNH SỬA (DÀNH CHO GITHUB PAGES)
  // - false: Chế độ của BẠN (mở bảng FX & ID để điền Discord ID rồi bấm "Khóa & Tải config.js")
  // - true:  Chế độ CÔNG KHAI (KHÓA hoàn toàn chỉnh sửa, khách chỉ xem profile chính chủ)
  lockEditing: true,

  // Cho phép khách tùy chỉnh thanh trượt hiệu ứng Wallpaper Engine trên máy họ khi đã khóa
  allowVisitorFX: true,

  // 1. DISCORD REALTIME AVATAR & PRESENCE
  // Dán Discord User ID của bạn vào đây (dãy 17-20 chữ số)
  discordId: "584275045954748466",

  // Tự động kiểm tra lại avatar dự phòng sau mỗi X giây (khi chưa dùng Lanyard WebSocket)
  fallbackPollSeconds: 60,

  // 2. THÔNG TIN HIỂN THỊ CƠ BẢN
  profile: {
    displayName: "Elvis",
    handle: "@elvis1211",
    japaneseTitle: "アニメプロフィール",
    location: "Vietnam",
    timezone: "Asia/Ho_Chi_Minh",
    fallbackAvatar: "./assets/default-avatar.jpg",
    outerWallpaper: "./assets/bg-outer.jpg",
    bannerImage: "./assets/bg-outer.jpg",
    // Các dòng bio sẽ chạy hiệu ứng gõ chữ (typewriter) luân phiên (kẹp Nhật - Anh)
    bios: [
      "「音楽を聴くのが好き」— Loving listen to music ♪",
      "「ゲーマー・夜更かし」— Gamer ✦ Night owl",
      "「夢を追いかけ続けよう」— Keep chasing your dreams",
      "「気軽に絡んでね」— Feel free to connect with me"
    ],
    // Các thẻ sở thích / vai trò
    badges: [
      { label: "Developer", icon: "⌘", accent: "cyan" },
      { label: "Gamer", icon: "◈", accent: "purple" },
      { label: "Music", icon: "♪", accent: "amber" }
    ]
  },

  // 3. DANH SÁCH MẠNG XÃ HỘI (SOCIAL LINKS)
  socials: [
    {
      id: "discord",
      name: "Discord",
      username: "Elvis_1211",
      subtitle: "Add friend / Chat",
      url: "https://discord.com/users/584275045954748466",
      icon: "discord",
      color: "#5865F2",
      copyText: "Elvis_1211",
      enabled: true
    },
    {
      id: "facebook",
      name: "Facebook",
      username: "elvis.121105",
      subtitle: "Kết nối hàng ngày",
      url: "https://www.facebook.com/elvis.121105",
      icon: "facebook",
      color: "#1877F2",
      enabled: true
    },
    {
      id: "github",
      name: "GitHub",
      username: "elvis1211",
      subtitle: "Open Source & Code",
      url: "https://github.com/elvis1211",
      icon: "github",
      color: "#E2E8F0",
      fetchGithubStats: false,
      enabled: true
    },
    {
      id: "steam",
      name: "Steam",
      username: "Elvis • Steam",
      subtitle: "Game Profile",
      url: "https://steamcommunity.com/profiles/76561199092056930/",
      icon: "steam",
      color: "#66C0F4",
      enabled: true
    },
    {
      id: "osu",
      name: "osu!",
      username: "Elvis_1211",
      subtitle: "osu! Player Profile",
      url: "https://osu.ppy.sh/users/19542495",
      icon: "osu",
      color: "#FF66AA",
      enabled: true
    },
    {
      id: "email",
      name: "Contact Mail",
      username: "elvis12112005@gmail.com",
      subtitle: "Gửi email liên hệ",
      url: "mailto:elvis12112005@gmail.com",
      icon: "mail",
      color: "#EA4335",
      copyText: "elvis12112005@gmail.com",
      enabled: true
    },
    {
      id: "spotify",
      name: "Spotify",
      username: "Spotify Profile",
      subtitle: "Playlist yêu thích",
      url: "https://open.spotify.com/",
      icon: "spotify",
      color: "#1DB954",
      enabled: false
    },
    {
      id: "tiktok",
      name: "TikTok",
      username: "@tiktok",
      subtitle: "Anime Edits & Clips",
      url: "https://tiktok.com/",
      icon: "tiktok",
      color: "#FF2D55",
      enabled: false
    },
    {
      id: "youtube",
      name: "YouTube",
      username: "YouTube Channel",
      subtitle: "AMV & Highlights",
      url: "https://youtube.com/",
      icon: "youtube",
      color: "#FF0033",
      enabled: false
    }
  ],

  // 4. BÀI HÁT NHẠC NỀN CHÍNH THỨC (khớp với nhạc nền đang phát; sẽ tự chuyển sang Spotify live nếu bạn nghe bài khác trên Discord)
  featuredTrack: {
    title: "SEISHUN://NO_HACKING",
    artist: "takehirotei",
    album: "SEISHUN://NO_HACKING",
    coverUrl: "./assets/track-cover.jpg",
    url: "https://open.spotify.com/track/6tLD3FlTDepqIsN4q8kexk",
    durationText: "07:27"
  },

  // 5. GIAO DIỆN & HIỆU ỨNG (PHONG CÁCH WALLPAPER ENGINE WORKSHOP)
  appearance: {
    defaultTheme: "sakura",
    defaultScene: "sakura",
    parallaxDepth: 0.85,
    swaySpeed: 0.9,
    particleDensity: 1.0,
    bloomIntensity: 0.95,
    enableAudioVisualizer: true,
    enableIntroSplash: true,
    enableParticles: true,
    enableCursorTrail: true,
    enableCardTilt: true,
    // Nhạc nền ẩn tên file (bản full 07:27), vừa bấm nghe là vang đúng tiếng "cạch" bắt máy (0.87s - cắt sạch 100% đuôi tít) rồi vào nhạc
    customAudioUrl: "./assets/ambient.mp3",
    audioVolume: 0.28,
    audioStartAtSeconds: 0.87,
    loopAudio: false,
    // File tiếng rung riêng siêu nhẹ (~29 KB, tách nguyên bản từ 440.95s -> 442.16s, tải tức thì không cần tua cuối bài)
    // Đồng bộ rung icon 1:1; khi khách bấm nghe -> ngắt chuông -> vang đúng tiếng "cạch!" tại 0.87s -> vào nhạc SEISHUN://NO_HACKING!
    introCallLoop: {
      enabled: true,
      ringUrl: "./assets/ring.mp3",
      pauseBetweenMs: 1050,
      resumeAtSec: 0.87
    },
    // Hiệu ứng Sayonara kết thúc bài:
    // 07:19.00 -> 07:20.10 (Hồi rung 1) -> nghỉ -> 07:20.95 -> 07:22.15 (Hồi rung 2)
    // -> 07:22.45 hiện Sayonara -> 07:24.64 flash trắng & nhỏ dần nhạc -> 07:26.6 đóng web
    sayonaraFinale: {
      enabled: true,
      vibrateWindows: [
        [439.0, 440.1],
        [440.95, 442.15]
      ],
      triggerAtSeconds: 442.45,
      flashAtSeconds: 444.64,
      closeAtSeconds: 446.6
    },
    autoPlayAudioOnEnter: true
  }
};
