/**
 * Anime Custom Profile — Main Application Controller
 */
(function () {
  const STORAGE_KEY = "anime_profile_custom_overrides_v1";

  // Crisp inline SVG social brand icons (zero broken external icon fonts)
  const SOCIAL_ICONS = {
    discord: `<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
    github: `<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`,
    spotify: `<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.59 14.42c-.18.3-.56.39-.86.21-2.36-1.44-5.33-1.77-8.83-.97-.34.08-.68-.13-.76-.47-.08-.34.13-.68.47-.76 3.83-.87 7.11-.5 9.77 1.13.3.18.39.56.21.86zm1.22-2.72c-.23.37-.71.49-1.08.26-2.7-1.66-6.82-2.14-10.02-1.17-.42.13-.86-.11-.99-.53-.13-.42.11-.86.53-.99 3.65-1.11 8.19-.57 11.3 1.34.37.23.49.71.26 1.09zm.1-2.83C14.67 8.95 9.33 8.77 6.24 9.71c-.5.15-1.02-.13-1.17-.62-.15-.5.13-1.02.62-1.17 3.55-1.08 9.45-.87 13.18 1.34.45.27.59.84.33 1.29-.27.45-.84.59-1.29.32z"/></svg>`,
    tiktok: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>`,
    youtube: `<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>`,
    steam: `<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor"><path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0z"/></svg>`,
    osu: `<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor"><path d="M12 1C5.925 1 1 5.925 1 12s4.925 11 11 11 11-4.925 11-11S18.075 1 12 1zm0 2a9 9 0 1 1 0 18 9 9 0 0 1 0-18zm-4.95 7.2c-1.26 0-2.25.95-2.25 2.25s.99 2.25 2.25 2.25 2.25-.95 2.25-2.25-.99-2.25-2.25-2.25zm0 1.05c.66 0 1.15.51 1.15 1.2s-.49 1.2-1.15 1.2-1.15-.51-1.15-1.2.49-1.2 1.15-1.2zm4.85-1.05c-1.08 0-1.78.56-1.78 1.37 0 .82.61 1.17 1.48 1.37l.48.11c.41.1.62.23.62.47 0 .32-.33.54-.86.54-.55 0-.96-.24-1.14-.63l-.89.49c.34.72 1.09 1.16 2.02 1.16 1.21 0 1.97-.61 1.97-1.51 0-.82-.54-1.22-1.56-1.44l-.48-.11c-.39-.09-.56-.2-.56-.41 0-.25.27-.44.7-.44.45 0 .78.18.95.51l.86-.48c-.31-.64-.95-1.0-1.81-1.0zm3.1.12v2.45c0 1.15.72 1.93 1.85 1.93.62 0 1.12-.24 1.42-.67v.55h1.05v-4.26h-1.08v2.32c0 .69-.39 1.12-1.02 1.12-.59 0-.94-.37-.94-1.04v-2.4H15zm4.85-1.42v4.65h1.08V8.9h-1.08zm0 5.45v1.1h1.08v-1.1h-1.08z"/></svg>`,
    x: `<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
    website: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`
  };

  const STATUS_TEXT = {
    online: "Online",
    idle: "Idle • Đang nghỉ tay",
    dnd: "Do Not Disturb",
    offline: "Offline"
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadEffectiveConfig() {
    const base = deepClone(window.PROFILE_CONFIG || {});
    // When locked for public deployment (GitHub Pages), NEVER allow localStorage overrides
    if (base.lockEditing === true) {
      return base;
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        if (typeof saved.discordId === "string") base.discordId = saved.discordId;
        if (saved.profile) base.profile = { ...base.profile, ...saved.profile };
        if (Array.isArray(saved.socials)) base.socials = saved.socials;
        if (saved.appearance) base.appearance = { ...base.appearance, ...saved.appearance };
      }
    } catch {}
    return base;
  }

  function buildConfigFileContent(cfg, lockForPublish = false) {
    const out = deepClone(cfg);
    out.lockEditing = Boolean(lockForPublish);
    if (typeof out.allowVisitorFX !== "boolean") out.allowVisitorFX = true;
    return [
      "/**",
      " * ANIME CUSTOM PROFILE — CONFIG",
      lockForPublish
        ? " * TRẠNG THÁI: ĐÃ KHÓA CHỈNH SỬA (lockEditing: true) — Sẵn sàng push lên GitHub Pages!"
        : " * TRẠNG THÁI: CHẾ ĐỘ CHỈNH SỬA (lockEditing: false) — Đặt true trước khi push công khai.",
      " * Khi muốn sửa lại sau này: đổi lockEditing: false -> sửa -> khóa lại thành true.",
      " */",
      `window.PROFILE_CONFIG = ${JSON.stringify(out, null, 2)};`,
      ""
    ].join("\n");
  }

  function downloadTextFile(filename, content) {
    const blob = new Blob([content], { type: "application/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function formatDuration(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  document.addEventListener("DOMContentLoaded", () => {
    let config = loadEffectiveConfig();
    let currentDiscordData = null;
    let bgmTimer = null;
    let liveSpotifyTimer = null;
    let toastTimer = null;

    // Elements
    const introSplash = document.getElementById("introSplash");
    const profileCard = document.getElementById("profileCard");
    const cardGlare = document.getElementById("cardGlare");
    const bgWallpaper = document.getElementById("bgWallpaper");
    const bannerImg = document.getElementById("bannerImg");
    const jpTag = document.getElementById("jpTag");
    const liveClock = document.getElementById("liveClock");
    const locationText = document.getElementById("locationText");
    const syncStatusPill = document.getElementById("syncStatusPill");
    const syncStatusText = document.getElementById("syncStatusText");

    const avatarFrame = document.getElementById("avatarFrame");
    const discordAvatar = document.getElementById("discordAvatar");
    const avatarDecoration = document.getElementById("avatarDecoration");
    const statusBadge = document.getElementById("statusBadge");
    const customStatusBubble = document.getElementById("customStatusBubble");
    const customStatusEmoji = document.getElementById("customStatusEmoji");
    const customStatusText = document.getElementById("customStatusText");

    const displayNameEl = document.getElementById("displayName");
    const animatedAvatarTag = document.getElementById("animatedAvatarTag");
    const handleText = document.getElementById("handleText");
    const copyHandleBtn = document.getElementById("copyHandleBtn");
    const presenceLabel = document.getElementById("presenceLabel");
    const badgesList = document.getElementById("badgesList");
    const typewriterText = document.getElementById("typewriterText");
    const socialsGrid = document.getElementById("socialsGrid");

    const activityCard = document.getElementById("activityCard");
    const activityArt = document.getElementById("activityArt");
    const activityKickerText = document.getElementById("activityKickerText");
    const activityTitle = document.getElementById("activityTitle");
    const activitySubtitle = document.getElementById("activitySubtitle");
    const activityProgressFill = document.getElementById("activityProgressFill");
    const activityTimeCurrent = document.getElementById("activityTimeCurrent");
    const activityTimeTotal = document.getElementById("activityTimeTotal");

    const liveSpotifyCard = document.getElementById("liveSpotifyCard");
    const liveSpotifyArt = document.getElementById("liveSpotifyArt");
    const liveSpotifyTitle = document.getElementById("liveSpotifyTitle");
    const liveSpotifySubtitle = document.getElementById("liveSpotifySubtitle");
    const liveSpotifyProgressFill = document.getElementById("liveSpotifyProgressFill");
    const liveSpotifyTimeCurrent = document.getElementById("liveSpotifyTimeCurrent");
    const liveSpotifyTimeTotal = document.getElementById("liveSpotifyTimeTotal");

    const audioToggleBtn = document.getElementById("audioToggleBtn");
    const audioLabel = document.getElementById("audioLabel");
    const zenModeBtn = document.getElementById("zenModeBtn");
    const zenOverlay = document.getElementById("zenOverlay");
    const zenClock = document.getElementById("zenClock");
    const zenDate = document.getElementById("zenDate");
    const exitZenBtn = document.getElementById("exitZenBtn");
    const sakuraBurstBtn = document.getElementById("sakuraBurstBtn");
    const sayonaraOverlay = document.getElementById("sayonaraOverlay");
    const sayonaraReopenBtn = document.getElementById("sayonaraReopenBtn");
    const toastEl = document.getElementById("toast");

    // Drawer Elements
    const openCustomizeBtn = document.getElementById("openCustomizeBtn");
    const closeDrawerBtn = document.getElementById("closeDrawerBtn");
    const drawerBackdrop = document.getElementById("drawerBackdrop");
    const customizeDrawer = document.getElementById("customizeDrawer");
    const drawerTitle = document.getElementById("drawerTitle");
    const drawerSubtitle = document.getElementById("drawerSubtitle");
    const ownerEditSection = document.getElementById("ownerEditSection");
    const ownerDrawerFooter = document.getElementById("ownerDrawerFooter");
    const inputDiscordId = document.getElementById("inputDiscordId");
    const applyDiscordIdBtn = document.getElementById("applyDiscordIdBtn");
    const inputDisplayName = document.getElementById("inputDisplayName");
    const inputHandle = document.getElementById("inputHandle");
    const inputBios = document.getElementById("inputBios");
    const drawerSocialInputs = document.getElementById("drawerSocialInputs");
    const sliderVolume = document.getElementById("sliderVolume");
    const sliderParallax = document.getElementById("sliderParallax");
    const sliderSway = document.getElementById("sliderSway");
    const sliderDensity = document.getElementById("sliderDensity");
    const sliderBloom = document.getElementById("sliderBloom");
    const valVolume = document.getElementById("valVolume");
    const valParallax = document.getElementById("valParallax");
    const valSway = document.getElementById("valSway");
    const valDensity = document.getElementById("valDensity");
    const valBloom = document.getElementById("valBloom");
    const toggleAudioVisualizer = document.getElementById("toggleAudioVisualizer");
    const toggleParticles = document.getElementById("toggleParticles");
    const toggleCursorTrail = document.getElementById("toggleCursorTrail");
    const toggleCardTilt = document.getElementById("toggleCardTilt");
    const exportLockedBtn = document.getElementById("exportLockedBtn");
    const saveLocalBtn = document.getElementById("saveLocalBtn");
    const copyConfigBtn = document.getElementById("copyConfigBtn");
    const resetLocalBtn = document.getElementById("resetLocalBtn");

    const isLocked = config.lockEditing === true;
    const allowVisitorFX = config.allowVisitorFX !== false;

    // Enforce Lock Mode immediately (removes owner editor DOM completely for public GitHub Pages)
    if (isLocked) {
      if (ownerEditSection) ownerEditSection.remove();
      if (ownerDrawerFooter) ownerDrawerFooter.remove();
      if (!allowVisitorFX) {
        if (openCustomizeBtn) openCustomizeBtn.remove();
      } else {
        const labelSpan = openCustomizeBtn?.querySelector(".hud-btn-label");
        if (labelSpan) labelSpan.textContent = "Settings";
        if (openCustomizeBtn) openCustomizeBtn.title = "Settings";
        if (drawerTitle) drawerTitle.textContent = "Settings";
        if (drawerSubtitle) drawerSubtitle.textContent = "Tùy chỉnh âm lượng & hiệu ứng trên trình duyệt của bạn";
      }
    }

    function showToast(msg) {
      toastEl.textContent = msg;
      toastEl.classList.add("show");
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
    }

    async function copyToClipboard(text, label) {
      try {
        await navigator.clipboard.writeText(text);
        showToast(`✦ Đã sao chép ${label || text}`);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        showToast(`✦ Đã sao chép ${label || text}`);
      }
    }

    // 1. Initialize Wallpaper Engine WebGL Shader + Particle & Audio Visualizers
    const isLocalHost = ["127.0.0.1", "localhost"].includes(window.location.hostname);
    const previewEnding =
      isLocalHost && new URLSearchParams(window.location.search).get("previewEnding") === "1";

    const initialAudioStart = previewEnding
      ? 437
      : config.appearance.audioStartAtSeconds ?? 0;

    let sayonaraPhase = 0; // 0: idle, 1: text shown, 2: flash/fade, 3: closed

    const bgmPlayer = new window.AnimeEffects.AmbientAnimeAudio(
      config.appearance.customAudioUrl,
      config.appearance.audioVolume ?? 0.28,
      config.featuredTrack,
      initialAudioStart,
      {
        loop: config.appearance.loopAudio === true,
        onEnded: () => {
          finishSayonaraClose();
        }
      }
    );

    const outerBg = config.profile.outerWallpaper || "./assets/bg-outer.jpg";
    if (bgWallpaper) {
      bgWallpaper.style.backgroundImage = `url("${outerBg}")`;
    }

    const webglWallpaper = window.WebGLWallpaperRenderer
      ? new window.WebGLWallpaperRenderer(
          document.getElementById("webglWallpaper"),
          outerBg,
          {
            theme: config.appearance.defaultTheme,
            scene: config.appearance.defaultScene || "sakura",
            parallax: config.appearance.parallaxDepth ?? 0.85,
            sway: config.appearance.swaySpeed ?? 0.9,
            bloom: config.appearance.bloomIntensity ?? 0.95
          }
        )
      : null;

    const sakuraEngine = new window.AnimeEffects.SakuraCanvasEngine(
      document.getElementById("sakuraCanvas"),
      {
        enabled: config.appearance.enableParticles,
        theme: config.appearance.defaultTheme,
        scene: config.appearance.defaultScene || "sakura",
        density: config.appearance.particleDensity ?? 1.0,
        windSpeed: config.appearance.swaySpeed ?? 0.9
      }
    );

    const audioVisualizer = new window.AnimeEffects.AudioVisualizerEngine(
      document.getElementById("spectrumBottomCanvas"),
      document.getElementById("avatarSpectrumCanvas"),
      bgmPlayer,
      {
        enabled: config.appearance.enableAudioVisualizer !== false,
        theme: config.appearance.defaultTheme,
        onBass: (bass) => {
          sakuraEngine.setBass(bass);
          if (webglWallpaper) webglWallpaper.setParams({ bass });
        }
      }
    );

    const cursorEngine = new window.AnimeEffects.CursorTrailEngine(
      document.getElementById("cursorCanvas"),
      {
        enabled: config.appearance.enableCursorTrail,
        theme: config.appearance.defaultTheme
      }
    );

    const tiltController = window.AnimeEffects.initCardTilt(
      profileCard,
      cardGlare,
      bgWallpaper,
      config.appearance.enableCardTilt
    );
    tiltController.setParallax(config.appearance.parallaxDepth ?? 0.85);

    // Interactive Wallpaper Engine click ripple on empty background stage
    document.addEventListener("pointerdown", (e) => {
      if (
        e.target.closest(".profile-card") ||
        e.target.closest(".top-hud") ||
        e.target.closest(".customize-drawer") ||
        e.target.closest(".intro-splash")
      ) {
        return;
      }
      sakuraEngine.ripple(e.clientX, e.clientY);
      sakuraEngine.burst(e.clientX, e.clientY, 12);
    });

    // 2. Theme & Wallpaper Engine Scene Switching
    function applyTheme(theme) {
      const valid = ["sakura", "cyber", "crimson"].includes(theme) ? theme : "sakura";
      document.documentElement.setAttribute("data-theme", valid);
      config.appearance.defaultTheme = valid;
      sakuraEngine.setTheme(valid);
      cursorEngine.setTheme(valid);
      audioVisualizer.setTheme(valid);
      if (webglWallpaper) webglWallpaper.setParams({ theme: valid });
      document.querySelectorAll("[data-theme-select]").forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-theme-select") === valid);
      });
    }

    function applyScene(scene) {
      const valid = ["sakura", "rain", "starfall", "cyber"].includes(scene) ? scene : "sakura";
      config.appearance.defaultScene = valid;
      sakuraEngine.setScene(valid);
      if (webglWallpaper) webglWallpaper.setParams({ scene: valid });
      document.querySelectorAll("[data-scene-select]").forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-scene-select") === valid);
      });
    }

    const SCENE_LABELS = {
      sakura: "🌸 Chế độ Sakura Breeze + God Rays",
      rain: "🌧️ Chế độ Neon Tokyo Rain + Giọt mưa trên kính",
      starfall: "✨ Chế độ Starfall Mưa sao băng + Cực quang",
      cyber: "⚡ Chế độ Cyber Glitch + Scanlines"
    };

    document.querySelectorAll("[data-theme-select]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const selected = btn.getAttribute("data-theme-select");
        applyTheme(selected);
        sakuraEngine.burst(e.clientX, e.clientY, 16);
      });
    });

    document.querySelectorAll("[data-scene-select]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const selected = btn.getAttribute("data-scene-select");
        applyScene(selected);
        sakuraEngine.ripple(e.clientX, e.clientY);
        showToast(SCENE_LABELS[selected] || selected);
      });
    });

    // Zen Mode (Full Wallpaper Engine View)
    function setZenMode(enabled) {
      document.body.classList.toggle("zen-mode", enabled);
      zenOverlay.classList.toggle("hidden", !enabled);
      zenOverlay.setAttribute("aria-hidden", String(!enabled));
      if (enabled) {
        showToast("✦ Zen Mode — Nhấn Esc hoặc nút giữa màn hình để quay lại");
      }
    }

    zenModeBtn.addEventListener("click", () => {
      setZenMode(!document.body.classList.contains("zen-mode"));
    });
    exitZenBtn.addEventListener("click", () => setZenMode(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && document.body.classList.contains("zen-mode")) {
        setZenMode(false);
      }
    });

    // 3. Intro Splash + Incoming Call Ring (auto-rings on Desktop; plays 1 crisp real ring on Mobile tap -> pickup!)
    const introLoopCfg = config.appearance.introCallLoop;
    let isAnsweringCall = false;

    async function finishEnterProfile(withBurst = true, autoPlayBgm = true) {
      introSplash.classList.remove("is-ringing", "ring-fallback");
      introSplash.classList.add("dismissed");
      profileCard.classList.add("entered");
      if (withBurst) {
        sakuraEngine.burst(window.innerWidth / 2, window.innerHeight / 2, 34);
      }
      if (autoPlayBgm && config.appearance.autoPlayAudioOnEnter !== false) {
        const pickupSec = previewEnding
          ? 437
          : (introLoopCfg?.resumeAtSec ?? config.appearance.audioStartAtSeconds ?? 0.87);
        bgmPlayer.seekToSeconds(pickupSec);
        await bgmPlayer.start();
        if (bgmPlayer.playing) {
          audioToggleBtn.classList.add("playing");
          audioToggleBtn.setAttribute("aria-pressed", "true");
          audioLabel.textContent = "BGM On";
        }
      }
    }

    async function enterSite(withBurst = true, autoPlayBgm = true) {
      if (isAnsweringCall) return;
      isAnsweringCall = true;

      const pickupSec = previewEnding
        ? 437
        : (introLoopCfg?.resumeAtSec ?? config.appearance.audioStartAtSeconds ?? 0.87);

      const wasAlreadyRinging = bgmPlayer.releaseIntroLoop(pickupSec);

      // If browser blocked autoplay before first tap (e.g. Mobile iOS/Android),
      // play 1 full authentic ring.mp3 buzz right on tap (with vibrating button!), then pick up into the song!
      if (
        !wasAlreadyRinging &&
        !previewEnding &&
        autoPlayBgm &&
        introLoopCfg?.enabled &&
        config.appearance.autoPlayAudioOnEnter !== false
      ) {
        introSplash.classList.remove("ring-fallback");
        const titleEl = introSplash.querySelector(".intro-title");
        if (titleEl) titleEl.textContent = "ANSWERING...";
        bgmPlayer.playOneRingThenCallback(
          introLoopCfg.ringUrl || "./assets/ring.mp3",
          pickupSec,
          (ringing) => introSplash.classList.toggle("is-ringing", Boolean(ringing)),
          () => finishEnterProfile(withBurst, autoPlayBgm)
        );
        return;
      }

      await finishEnterProfile(withBurst, autoPlayBgm);
    }

    if (!config.appearance.enableIntroSplash) {
      introSplash.classList.add("dismissed");
      requestAnimationFrame(() => profileCard.classList.add("entered"));
    } else {
      // Always pre-buffer ambient.mp3 at pickup click (0.87s) in the background for 0ms tap response
      const pickupSec = introLoopCfg?.resumeAtSec ?? config.appearance.audioStartAtSeconds ?? 0.87;
      bgmPlayer.preload(previewEnding ? 437 : pickupSec);

      // Play dedicated tiny 29KB ring.mp3 on intro splash (works independently of AudioContext & ambient.mp3!)
      if (!previewEnding && introLoopCfg?.enabled) {
        const setSplashRinging = (ringing) => {
          introSplash.classList.toggle("is-ringing", Boolean(ringing));
        };
        bgmPlayer
          .startIntroLoop(
            introLoopCfg.ringUrl || "./assets/ring.mp3",
            introLoopCfg.pauseBetweenMs ?? 1050,
            setSplashRinging
          )
          .then((started) => {
            if (started) {
              introSplash.classList.remove("ring-fallback");
            } else {
              // Browser blocked unmuted autoplay before first gesture -> gentle visual pulse fallback
              introSplash.classList.add("ring-fallback");
            }
          });
      } else {
        introSplash.classList.add("ring-fallback");
      }

      introSplash.addEventListener("click", () => enterSite(true, true));
      introSplash.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          enterSite(true, true);
        }
      });
    }

    // 4. Audio Toggle
    audioToggleBtn.addEventListener("click", async () => {
      const playing = await bgmPlayer.toggle();
      audioToggleBtn.classList.toggle("playing", playing);
      audioToggleBtn.setAttribute("aria-pressed", String(playing));
      audioLabel.textContent = playing ? "BGM On" : "BGM Off";
      showToast(playing ? "♪ Đang phát nhạc nền" : "♪ Đã tắt nhạc nền");
    });

    // 5. Sakura Burst Button
    sakuraBurstBtn.addEventListener("click", (e) => {
      const rect = sakuraBurstBtn.getBoundingClientRect();
      sakuraEngine.burst(rect.left + rect.width / 2, rect.top, 36);
    });

    // 6. Live Clock (HUD + Zen Mode Clock)
    function updateClock() {
      try {
        const now = new Date();
        const tz = config.profile.timezone || "Asia/Ho_Chi_Minh";
        const timeStr = new Intl.DateTimeFormat("vi-VN", {
          timeZone: tz,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false
        }).format(now);
        const dateStr = new Intl.DateTimeFormat("en-US", {
          timeZone: tz,
          weekday: "short",
          month: "short",
          day: "2-digit"
        }).format(now);
        liveClock.textContent = timeStr;
        if (zenClock) zenClock.textContent = timeStr;
        if (zenDate) zenDate.textContent = `${dateStr} • ${config.profile.location || "VN"}`;
      } catch {
        const fallback = new Date().toLocaleTimeString();
        liveClock.textContent = fallback;
        if (zenClock) zenClock.textContent = fallback;
      }
    }
    updateClock();
    setInterval(updateClock, 1000);

    // 7. Typewriter Bio
    let bioIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let typeTimer = null;

    function runTypewriter() {
      if (typeTimer) clearTimeout(typeTimer);
      const bios = Array.isArray(config.profile.bios) && config.profile.bios.length
        ? config.profile.bios
        : ["Welcome to my anime profile ✦"];
      const full = bios[bioIdx % bios.length];

      if (!deleting) {
        charIdx++;
        typewriterText.textContent = full.slice(0, charIdx);
        if (charIdx >= full.length) {
          deleting = true;
          typeTimer = setTimeout(runTypewriter, 2500);
          return;
        }
        typeTimer = setTimeout(runTypewriter, 44);
      } else {
        charIdx--;
        typewriterText.textContent = full.slice(0, charIdx);
        if (charIdx <= 0) {
          deleting = false;
          bioIdx = (bioIdx + 1) % bios.length;
          typeTimer = setTimeout(runTypewriter, 380);
          return;
        }
        typeTimer = setTimeout(runTypewriter, 24);
      }
    }

    // 8. Render Static & Dynamic Profile Fields
    function renderProfileBase() {
      const p = config.profile;
      const nameToUse = p.displayName || currentDiscordData?.displayName || "Anime Profile";
      const handleToUse = p.handle || (currentDiscordData?.username ? `@${currentDiscordData.username}` : "@user");

      displayNameEl.textContent = nameToUse;
      displayNameEl.setAttribute("data-text", nameToUse);
      document.title = `${nameToUse} ✦ Profile`;

      handleText.textContent = handleToUse;
      if (jpTag) jpTag.textContent = p.japaneseTitle || "アニメプロフィール";
      locationText.textContent = p.location || "VN";

      if (!currentDiscordData?.bannerUrl && p.bannerImage) {
        bannerImg.src = p.bannerImage;
      }
      if (!currentDiscordData?.avatarUrl && p.fallbackAvatar) {
        discordAvatar.src = p.fallbackAvatar;
      }

      // Render Badges
      badgesList.innerHTML = (p.badges || [])
        .map(
          (b) => `
          <span class="vibe-badge" data-accent="${escapeHtml(b.accent || "pink")}">
            <span class="vibe-icon">${escapeHtml(b.icon || "✦")}</span>
            <span>${escapeHtml(b.label)}</span>
          </span>`
        )
        .join("");

      renderSocials();
      renderActivityOrFeatured();
    }

    // 9. Render Social Bento Cards
    function renderSocials() {
      const socials = (config.socials || []).filter((s) => s.enabled !== false);
      socialsGrid.innerHTML = socials
        .map((s, idx) => {
          let href = s.url || "#";
          if (s.id === "discord" && config.discordId && href.endsWith("/users/")) {
            href = `https://discord.com/users/${config.discordId}`;
          }
          const iconSvg = SOCIAL_ICONS[s.icon] || SOCIAL_ICONS.website;
          const copyValue = s.copyText || (s.id === "discord" ? s.username : "");

          const isMailto = href.startsWith("mailto:");
          return `
            <a class="social-card"
               href="${escapeHtml(href)}"
               ${isMailto ? "" : 'target="_blank" rel="noopener noreferrer"'}
               style="--brand: ${escapeHtml(s.color || "#ff7eb6")}; --idx: ${idx};"
               data-social-id="${escapeHtml(s.id || idx)}">
              <div class="social-icon-box">${iconSvg}</div>
              <div class="social-meta">
                <div class="social-name-row">
                  <span class="social-name">${escapeHtml(s.name)}</span>
                  <span class="social-stat-pill hidden" data-github-stat="${escapeHtml(s.id)}"></span>
                </div>
                <div class="social-user">${escapeHtml(s.username || s.subtitle || "")}</div>
              </div>
              <div class="social-actions">
                ${
                  copyValue
                    ? `<button type="button" class="social-copy-btn" data-copy="${escapeHtml(copyValue)}" data-copy-name="${escapeHtml(s.name)}" title="Sao chép ${escapeHtml(s.name)}">
                        <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                      </button>`
                    : ""
                }
                <span class="social-arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
                </span>
              </div>
            </a>`;
        })
        .join("");

      // Bind copy buttons inside social cards
      socialsGrid.querySelectorAll(".social-copy-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          copyToClipboard(btn.getAttribute("data-copy"), btn.getAttribute("data-copy-name"));
        });
      });

      // Optional GitHub live repo counter
      socials.forEach(async (s) => {
        if (s.icon === "github" && s.fetchGithubStats && s.username && s.username !== "your-github") {
          try {
            const cleanUser = s.username.replace(/^@/, "").trim();
            const res = await fetch(`https://api.github.com/users/${encodeURIComponent(cleanUser)}`);
            if (!res.ok) return;
            const gh = await res.json();
            const pill = socialsGrid.querySelector(`[data-github-stat="${CSS.escape(s.id)}"]`);
            if (pill && typeof gh.public_repos === "number") {
              pill.textContent = `${gh.public_repos} repos`;
              pill.classList.remove("hidden");
            }
          } catch {}
        }
      });
    }

    // 10. Render Website BGM Player Card (always synced with actual BGM) + Separate Live Discord Spotify Card
    function renderActivityOrFeatured() {
      // Card 1: Website BGM Player (always shows SEISHUN://NO_HACKING synced with actual playing audio!)
      if (bgmTimer) {
        clearInterval(bgmTimer);
        bgmTimer = null;
      }
      const ft = config.featuredTrack || {};
      activityKickerText.textContent = "NOW PLAYING • BGM";
      activityTitle.textContent = ft.title || "SEISHUN://NO_HACKING";
      activityTitle.href = ft.url || "https://open.spotify.com/";
      activitySubtitle.textContent = ft.artist || "takehirotei";
      const desiredCover = ft.coverUrl || config.profile.fallbackAvatar;
      if (activityArt.getAttribute("src") !== desiredCover) {
        activityArt.src = desiredCover;
      }

      const syncLocalBgmProgress = () => {
        const st = bgmPlayer.getPlaybackState();
        if (st.hasAudio && st.durationMs > 0) {
          // While ringing on intro splash, keep progress bar at 00:00 and NEVER trigger Sayonara!
          if (bgmPlayer.isIntroLooping()) {
            activityProgressFill.style.width = "0%";
            activityTimeCurrent.textContent = "00:00";
            activityTimeTotal.textContent = formatDuration(st.durationMs);
            return;
          }

          const pct = Math.min(100, Math.max(0, (st.currentMs / st.durationMs) * 100));
          activityProgressFill.style.width = `${pct.toFixed(1)}%`;
          activityTimeCurrent.textContent = formatDuration(st.currentMs);
          activityTimeTotal.textContent = formatDuration(st.durationMs);
          activityCard.classList.toggle("is-spotify-live", st.playing);

          // Sayonara Finale Choreography synced to exact song timestamps
          const finale = config.appearance.sayonaraFinale;
          if (finale?.enabled && st.playing && !bgmPlayer.isIntroLooping()) {
            const sec = st.currentMs / 1000;

            // Vibrate profile card cleanly during the two incoming-call ring bursts before Sayonara
            const windows = Array.isArray(finale.vibrateWindows)
              ? finale.vibrateWindows
              : [[439.0, 440.1], [440.95, 442.15]];
            const shouldVibrate =
              sayonaraPhase === 0 &&
              windows.some(([startS, endS]) => sec >= startS && sec <= endS);

            if (shouldVibrate !== profileCard.classList.contains("card-vibrating")) {
              if (shouldVibrate && document.body.classList.contains("zen-mode")) {
                setZenMode(false);
              }
              profileCard.classList.toggle("card-vibrating", shouldVibrate);
              tiltController.setEnabled(shouldVibrate ? false : config.appearance.enableCardTilt);
            }

            if (sayonaraPhase === 0 && sec >= (finale.triggerAtSeconds ?? 442.45)) {
              profileCard.classList.remove("card-vibrating");
              tiltController.setEnabled(config.appearance.enableCardTilt);
              triggerSayonaraReveal();
            }
            if (sayonaraPhase === 1 && sec >= (finale.flashAtSeconds ?? 444.64)) {
              triggerSayonaraFlashAndFade();
            }
            if (sayonaraPhase === 2 && sec >= (finale.closeAtSeconds ?? 446.6)) {
              finishSayonaraClose();
            }
          } else if (profileCard.classList.contains("card-vibrating")) {
            profileCard.classList.remove("card-vibrating");
            tiltController.setEnabled(config.appearance.enableCardTilt);
          }
        } else {
          activityProgressFill.style.width = "0%";
          activityTimeCurrent.textContent = "00:00";
          activityTimeTotal.textContent = ft.durationText || "07:27";
        }
      };

      syncLocalBgmProgress();
      bgmTimer = setInterval(syncLocalBgmProgress, 120);

      // Card 2: Separate Live Discord Spotify Card (auto-shown ONLY when listening to Spotify on Discord)
      if (liveSpotifyTimer) {
        clearInterval(liveSpotifyTimer);
        liveSpotifyTimer = null;
      }

      if (liveSpotifyCard && currentDiscordData?.spotify) {
        const sp = currentDiscordData.spotify;
        const bgmTrackIdMatch = (ft.url || "").match(/\/track\/([A-Za-z0-9]+)/);
        const bgmTrackId = bgmTrackIdMatch ? bgmTrackIdMatch[1] : null;
        const sameTrackId = Boolean(bgmTrackId && sp.trackId && sp.trackId === bgmTrackId);
        const norm = (s) => String(s || "").trim().toLowerCase();
        const sameTitle = Boolean(ft.title && sp.song && norm(sp.song) === norm(ft.title));
        const isSameAsBgm = sameTrackId || sameTitle;

        if (isSameAsBgm) {
          liveSpotifyCard.classList.add("hidden");
        } else {
          liveSpotifyCard.classList.remove("hidden");
          liveSpotifyTitle.textContent = sp.song || "Unknown Track";
          liveSpotifyTitle.href = sp.trackId
            ? `https://open.spotify.com/track/${sp.trackId}`
            : "https://open.spotify.com";
          liveSpotifySubtitle.textContent = `${sp.artist || ""}${sp.album ? ` • ${sp.album}` : ""}`;
          if (sp.albumArtUrl && liveSpotifyArt.src !== sp.albumArtUrl) {
            liveSpotifyArt.src = sp.albumArtUrl;
          }

          const updateSpotifyProgress = () => {
            if (!sp.start || !sp.end) return;
            const total = Math.max(1, sp.end - sp.start);
            const elapsed = Math.min(total, Math.max(0, Date.now() - sp.start));
            const pct = (elapsed / total) * 100;
            liveSpotifyProgressFill.style.width = `${pct.toFixed(1)}%`;
            liveSpotifyTimeCurrent.textContent = formatDuration(elapsed);
            liveSpotifyTimeTotal.textContent = formatDuration(total);
          };

          updateSpotifyProgress();
          liveSpotifyTimer = setInterval(updateSpotifyProgress, 1000);
        }
      } else if (liveSpotifyCard) {
        liveSpotifyCard.classList.add("hidden");
      }
    }

    // Sayonara Ending Finale Sequence (07:22.45 reveal -> 07:24.64 flash & audio fade -> close tab)
    function triggerSayonaraReveal() {
      if (!sayonaraOverlay || sayonaraPhase >= 1) return;
      sayonaraPhase = 1;
      setZenMode(false);
      document.body.classList.add("sayonara-active");
      sayonaraOverlay.classList.remove("hidden", "flashing", "closing", "closed");
      sayonaraOverlay.setAttribute("aria-hidden", "false");
      requestAnimationFrame(() => {
        sayonaraOverlay.classList.add("active");
      });

      // Sweeping sakura petal bursts across the screen
      const w = window.innerWidth;
      const h = window.innerHeight;
      sakuraEngine.burst(w * 0.5, h * 0.5, 42);
      setTimeout(() => sakuraEngine.burst(w * 0.25, h * 0.45, 24), 260);
      setTimeout(() => sakuraEngine.burst(w * 0.75, h * 0.55, 24), 520);
    }

    function triggerSayonaraFlashAndFade() {
      if (!sayonaraOverlay || sayonaraPhase >= 2) return;
      sayonaraPhase = 2;
      sayonaraOverlay.classList.add("flashing");
      bgmPlayer.fadeOutAndStop(1.85);
      setTimeout(() => {
        sayonaraOverlay.classList.remove("flashing");
        sayonaraOverlay.classList.add("closing");
      }, 240);
      // Guarantee close transition fires right as audio finishes fading out
      setTimeout(() => {
        finishSayonaraClose();
      }, 1950);
    }

    function finishSayonaraClose() {
      if (!sayonaraOverlay || sayonaraPhase >= 3) return;
      if (sayonaraPhase < 1) triggerSayonaraReveal();
      sayonaraPhase = 3;
      bgmPlayer.stop();
      audioToggleBtn.classList.remove("playing");
      audioToggleBtn.setAttribute("aria-pressed", "false");
      audioLabel.textContent = "BGM Off";

      sayonaraOverlay.classList.remove("flashing");
      sayonaraOverlay.classList.add("closing", "closed");

      // Close tab cleanly when allowed by browser; otherwise keep serene closed curtain
      setTimeout(() => {
        try {
          window.close();
        } catch {}
      }, 450);
    }

    if (sayonaraReopenBtn) {
      sayonaraReopenBtn.addEventListener("click", () => {
        sayonaraPhase = 0;
        profileCard.classList.remove("card-vibrating");
        tiltController.setEnabled(config.appearance.enableCardTilt);
        document.body.classList.remove("sayonara-active");
        sayonaraOverlay.classList.remove("active", "flashing", "closing", "closed");
        sayonaraOverlay.classList.add("hidden");
        sayonaraOverlay.setAttribute("aria-hidden", "true");
        bgmPlayer.seekToSeconds(0);
        bgmPlayer.start().then(() => {
          if (bgmPlayer.playing) {
            audioToggleBtn.classList.add("playing");
            audioToggleBtn.setAttribute("aria-pressed", "true");
            audioLabel.textContent = "BGM On";
          }
        });
      });
    }

    // Allow clicking progress track on BGM card to seek local BGM
    const progressTrackEl = activityCard?.querySelector(".progress-track");
    if (progressTrackEl) {
      progressTrackEl.style.cursor = "pointer";
      progressTrackEl.title = "Bấm để tua nhạc nền";
      progressTrackEl.addEventListener("click", (e) => {
        const rect = progressTrackEl.getBoundingClientRect();
        const ratio = (e.clientX - rect.left) / Math.max(1, rect.width);
        bgmPlayer.seekToRatio(ratio);
        if (sayonaraPhase > 0 && ratio < 0.96) {
          sayonaraPhase = 0;
        }
      });
    }

    // Allow clicking vinyl disc to toggle BGM play/pause
    const vinylDiscEl = document.getElementById("vinylDisc");
    if (vinylDiscEl) {
      vinylDiscEl.style.cursor = "pointer";
      vinylDiscEl.title = "Bấm để Phát / Tạm dừng nhạc nền";
      vinylDiscEl.addEventListener("click", () => {
        audioToggleBtn.click();
      });
    }

    // 11. Realtime Discord Sync Integration
    const discordSync = new window.DiscordRealtimeSync({
      userId: config.discordId,
      pollSeconds: config.fallbackPollSeconds || 60,
      onStatusChange: (statusInfo) => {
        if (syncStatusPill) {
          syncStatusPill.className = `sync-pill mode-${statusInfo.mode}`;
          syncStatusPill.title = statusInfo.detail;
        }
        if (syncStatusText) {
          syncStatusText.textContent = statusInfo.label;
        }
      },
      onUpdate: (data) => {
        currentDiscordData = data;

        // Realtime Avatar Update (with smooth flash animation when changed!)
        if (data.avatarUrl) {
          if (discordAvatar.src !== data.avatarUrl) {
            discordAvatar.src = data.avatarUrl;
            if (data.avatarChanged) {
              discordAvatar.classList.remove("avatar-updated");
              void discordAvatar.offsetWidth;
              discordAvatar.classList.add("avatar-updated");
              showToast("✦ Avatar Discord vừa được cập nhật realtime!");
            }
          }
          // Also update favicon dynamically to match Discord avatar!
          let fav = document.querySelector("link[rel='icon']");
          if (!fav) {
            fav = document.createElement("link");
            fav.rel = "icon";
            document.head.appendChild(fav);
          }
          fav.href = data.avatarUrl;
        }

        // Animated Nitro Avatar badge
        animatedAvatarTag.classList.toggle("hidden", !data.isAnimatedAvatar);

        // Avatar Decoration Overlay
        if (data.decorationUrl) {
          if (avatarDecoration.src !== data.decorationUrl) {
            avatarDecoration.src = data.decorationUrl;
          }
          avatarDecoration.classList.remove("hidden");
        } else {
          avatarDecoration.classList.add("hidden");
        }

        // Discord Nitro Banner (supports animated GIF banners without restarting on presence updates)
        if (data.bannerUrl && bannerImg.src !== data.bannerUrl) {
          bannerImg.src = data.bannerUrl;
        }

        // Status Ring & Badge
        const st = ["online", "idle", "dnd", "offline"].includes(data.status) ? data.status : "online";
        avatarFrame.className = `avatar-frame status-${st}`;
        statusBadge.className = `status-badge status-${st}`;
        statusBadge.title = `Discord Status: ${STATUS_TEXT[st]}`;
        presenceLabel.textContent = data.activity?.name
          ? `${STATUS_TEXT[st]} • Playing ${data.activity.name}`
          : STATUS_TEXT[st];

        // Custom Status Bubble
        if (data.customStatus && (data.customStatus.text || data.customStatus.emojiHtml)) {
          customStatusEmoji.innerHTML = data.customStatus.emojiHtml || "";
          customStatusText.textContent = data.customStatus.text || "";
          customStatusBubble.classList.remove("hidden");
        } else {
          customStatusBubble.classList.add("hidden");
        }

        // Auto-sync display name & handle if user didn't override
        if (!config.profile.displayName && data.displayName) {
          displayNameEl.textContent = data.displayName;
          displayNameEl.setAttribute("data-text", data.displayName);
          document.title = `${data.displayName} ✦ Profile`;
        }
        if (data.username && (!config.profile.handle || config.profile.handle === "@kuroki.dev")) {
          handleText.textContent = `@${data.username}`;
        }

        renderActivityOrFeatured();
      }
    });

    // Copy handle click
    copyHandleBtn.addEventListener("click", () => {
      copyToClipboard(handleText.textContent.replace(/^@/, ""), "username");
    });

    // Clicking sync pill opens drawer when unlocked, or shows sync info toast when locked
    if (syncStatusPill) {
      syncStatusPill.addEventListener("click", () => {
        if (isLocked) {
          showToast(`✦ ${syncStatusPill.title || "Realtime Discord Sync"}`);
        } else {
          openDrawer();
        }
      });
    }

    // 12. Quick Customize & FX Studio Drawer
    function syncSliderLabels() {
      const v = Number(sliderVolume.value);
      const p = Number(sliderParallax.value);
      const s = Number(sliderSway.value);
      const d = Number(sliderDensity.value);
      const b = Number(sliderBloom.value);
      valVolume.textContent = `${Math.round(v * 100)}%`;
      valParallax.textContent = `${Math.round(p * 100)}%`;
      valSway.textContent = `${Math.round(s * 100)}%`;
      valDensity.textContent = `${Math.round(d * 100)}%`;
      valBloom.textContent = `${Math.round(b * 100)}%`;
    }

    sliderVolume.addEventListener("input", () => {
      const v = Number(sliderVolume.value);
      config.appearance.audioVolume = v;
      bgmPlayer.setVolume(v);
      syncSliderLabels();
    });

    function applyLiveFXParams() {
      const p = Number(sliderParallax.value);
      const s = Number(sliderSway.value);
      const d = Number(sliderDensity.value);
      const b = Number(sliderBloom.value);
      config.appearance.parallaxDepth = p;
      config.appearance.swaySpeed = s;
      config.appearance.particleDensity = d;
      config.appearance.bloomIntensity = b;
      syncSliderLabels();

      tiltController.setParallax(p);
      sakuraEngine.setWindSpeed(s);
      if (webglWallpaper) {
        webglWallpaper.setParams({ parallax: p, sway: s, bloom: b });
      }
    }

    [sliderParallax, sliderSway, sliderBloom].forEach((sl) => {
      sl.addEventListener("input", applyLiveFXParams);
    });
    sliderDensity.addEventListener("input", () => {
      applyLiveFXParams();
      sakuraEngine.setDensity(Number(sliderDensity.value));
    });

    [toggleAudioVisualizer, toggleParticles, toggleCursorTrail, toggleCardTilt].forEach((chk) => {
      chk.addEventListener("change", () => {
        config.appearance.enableAudioVisualizer = toggleAudioVisualizer.checked;
        config.appearance.enableParticles = toggleParticles.checked;
        config.appearance.enableCursorTrail = toggleCursorTrail.checked;
        config.appearance.enableCardTilt = toggleCardTilt.checked;
        applyEffectsToggles();
      });
    });

    function openDrawer() {
      sliderVolume.value = config.appearance.audioVolume ?? 0.22;
      sliderParallax.value = config.appearance.parallaxDepth ?? 0.85;
      sliderSway.value = config.appearance.swaySpeed ?? 0.9;
      sliderDensity.value = config.appearance.particleDensity ?? 1.0;
      sliderBloom.value = config.appearance.bloomIntensity ?? 0.95;
      syncSliderLabels();
      toggleAudioVisualizer.checked = config.appearance.enableAudioVisualizer !== false;
      toggleParticles.checked = config.appearance.enableParticles !== false;
      toggleCursorTrail.checked = config.appearance.enableCursorTrail !== false;
      toggleCardTilt.checked = config.appearance.enableCardTilt !== false;

      if (!isLocked) {
        inputDiscordId.value = config.discordId || "";
        inputDisplayName.value = config.profile.displayName || "";
        inputHandle.value = config.profile.handle || "";
        inputBios.value = (config.profile.bios || []).join("\n");

        drawerSocialInputs.innerHTML = (config.socials || [])
          .map(
            (s, idx) => `
            <div class="drawer-social-item" data-idx="${idx}">
              <div class="drawer-social-item-head">
                <label class="drawer-social-toggle">
                  <input type="checkbox" data-field="enabled" ${s.enabled !== false ? "checked" : ""} />
                  <span>${escapeHtml(s.name)}</span>
                </label>
                <span style="color:${escapeHtml(s.color)};font-size:0.7rem;">●</span>
              </div>
              <div class="drawer-social-grid">
                <input type="text" data-field="username" value="${escapeHtml(s.username || "")}" placeholder="Username / tên hiển thị" />
                <input type="url" data-field="url" value="${escapeHtml(s.url || "")}" placeholder="https://..." />
              </div>
            </div>`
          )
          .join("");
      }

      drawerBackdrop.classList.remove("hidden");
      customizeDrawer.classList.remove("hidden");
    }

    function closeDrawer() {
      drawerBackdrop.classList.add("hidden");
      customizeDrawer.classList.add("hidden");
    }

    function collectDrawerIntoConfig() {
      config.appearance.parallaxDepth = Number(sliderParallax.value);
      config.appearance.swaySpeed = Number(sliderSway.value);
      config.appearance.particleDensity = Number(sliderDensity.value);
      config.appearance.bloomIntensity = Number(sliderBloom.value);
      config.appearance.enableAudioVisualizer = toggleAudioVisualizer.checked;
      config.appearance.enableParticles = toggleParticles.checked;
      config.appearance.enableCursorTrail = toggleCursorTrail.checked;
      config.appearance.enableCardTilt = toggleCardTilt.checked;

      if (isLocked) return;

      config.discordId = inputDiscordId.value.trim();
      config.profile.displayName = inputDisplayName.value.trim();
      config.profile.handle = inputHandle.value.trim();

      const bioLines = inputBios.value
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);
      if (bioLines.length > 0) {
        config.profile.bios = bioLines;
      }

      drawerSocialInputs.querySelectorAll(".drawer-social-item").forEach((row) => {
        const idx = Number(row.getAttribute("data-idx"));
        if (!config.socials[idx]) return;
        const enabled = row.querySelector('[data-field="enabled"]').checked;
        const u = row.querySelector('[data-field="username"]').value.trim();
        const url = row.querySelector('[data-field="url"]').value.trim();
        config.socials[idx].enabled = enabled;
        config.socials[idx].username = u;
        config.socials[idx].url = url;
        if (config.socials[idx].id === "discord") {
          config.socials[idx].copyText = u;
        }
      });
    }

    function applyEffectsToggles() {
      audioVisualizer.setEnabled(config.appearance.enableAudioVisualizer !== false);
      sakuraEngine.setEnabled(config.appearance.enableParticles);
      sakuraEngine.setDensity(config.appearance.particleDensity ?? 1.0);
      sakuraEngine.setWindSpeed(config.appearance.swaySpeed ?? 0.9);
      cursorEngine.setEnabled(config.appearance.enableCursorTrail);
      tiltController.setEnabled(config.appearance.enableCardTilt);
      tiltController.setParallax(config.appearance.parallaxDepth ?? 0.85);
      if (webglWallpaper) {
        webglWallpaper.setParams({
          parallax: config.appearance.parallaxDepth ?? 0.85,
          sway: config.appearance.swaySpeed ?? 0.9,
          bloom: config.appearance.bloomIntensity ?? 0.95
        });
      }
    }

    if (openCustomizeBtn) openCustomizeBtn.addEventListener("click", openDrawer);
    closeDrawerBtn.addEventListener("click", closeDrawer);
    drawerBackdrop.addEventListener("click", closeDrawer);

    if (!isLocked) {
      applyDiscordIdBtn.addEventListener("click", () => {
        const id = inputDiscordId.value.trim();
        if (!/^\d{17,20}$/.test(id)) {
          showToast("⚠ Discord User ID phải gồm 17–20 chữ số!");
          return;
        }
        config.discordId = id;
        discordSync.start(id);
        renderSocials();
        showToast("✦ Đang đồng bộ Avatar Discord realtime...");
      });

      saveLocalBtn.addEventListener("click", () => {
        collectDrawerIntoConfig();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
        applyEffectsToggles();
        renderProfileBase();
        discordSync.start(config.discordId);
        closeDrawer();
        showToast("✦ Đã lưu bản xem trước trên máy bạn!");
      });

      exportLockedBtn.addEventListener("click", () => {
        collectDrawerIntoConfig();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
        applyEffectsToggles();
        renderProfileBase();
        discordSync.start(config.discordId);

        const lockedContent = buildConfigFileContent(config, true);
        downloadTextFile("config.js", lockedContent);
        copyToClipboard(
          lockedContent,
          "config.js ĐÃ KHÓA — hãy chép đè vào thư mục dự án rồi push GitHub!"
        );
      });

      copyConfigBtn.addEventListener("click", () => {
        collectDrawerIntoConfig();
        const content = buildConfigFileContent(config, false);
        copyToClipboard(content, "nội dung file config.js");
      });

      resetLocalBtn.addEventListener("click", () => {
        localStorage.removeItem(STORAGE_KEY);
        config = deepClone(window.PROFILE_CONFIG);
        currentDiscordData = null;
        applyTheme(config.appearance.defaultTheme);
        applyScene(config.appearance.defaultScene || "sakura");
        applyEffectsToggles();
        renderProfileBase();
        discordSync.start(config.discordId);
        closeDrawer();
        showToast("↺ Đã khôi phục cấu hình gốc từ config.js");
      });
    }

    // 13. Boot Sequence
    applyTheme(config.appearance.defaultTheme);
    applyScene(config.appearance.defaultScene || "sakura");
    renderProfileBase();
    runTypewriter();
    discordSync.start(config.discordId);

    // URL shortcut: ?edit=1 opens drawer automatically ONLY when unlocked
    if (!isLocked && new URLSearchParams(window.location.search).get("edit") === "1") {
      enterSite(false);
      openDrawer();
    }
  });
})();
