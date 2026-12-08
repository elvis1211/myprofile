/**
 * Anime Visual Effects Engine — Wallpaper Engine Workshop Edition
 * - Multi-Scene Particle Engine: Sakura Breeze | Neon Tokyo Rain | Starfall Aurora | Cyber Glitch
 * - Interactive Click Shockwave Ripples & Petal/Spark Bursts
 * - Real-time Audio-Responsive Spectrum Visualizer (Bottom Edge Bars + Circular Avatar Halo)
 * - Cursor Sparkle Trail + 3D Perspective Card Tilt
 * - Ambient Anime Lo-Fi Synth with Live Web Audio AnalyserNode
 */
(function () {
  const THEME_PALETTES = {
    sakura: {
      petals: ["#ffb7d5", "#ff85b3", "#ffd6e7", "#f472b6", "#ffe4f0"],
      fireflies: ["#ff9ed2", "#7dd3fc", "#fde68a"],
      trail: ["#ff85b3", "#c084fc", "#7dd3fc"],
      spectrum: ["#ff7eb6", "#c084fc", "#38bdf8"]
    },
    cyber: {
      petals: ["#38bdf8", "#818cf8", "#e879f9", "#22d3ee", "#f472b6"],
      fireflies: ["#22d3ee", "#f0abfc", "#38bdf8"],
      trail: ["#22d3ee", "#e879f9", "#818cf8"],
      spectrum: ["#22d3ee", "#818cf8", "#e879f9"]
    },
    crimson: {
      petals: ["#fb7185", "#f43f5e", "#fda4af", "#e11d48", "#fecdd3"],
      fireflies: ["#fb7185", "#fbbf24", "#fda4af"],
      trail: ["#f43f5e", "#fb923c", "#fda4af"],
      spectrum: ["#f43f5e", "#fb7185", "#fb923c"]
    }
  };

  class SakuraCanvasEngine {
    constructor(canvas, options = {}) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.enabled = options.enabled !== false;
      this.theme = options.theme || "sakura";
      this.scene = options.scene || "sakura"; // sakura | rain | starfall | cyber
      this.density = options.density ?? 1.0;
      this.windSpeed = options.windSpeed ?? 1.0;
      this.bassLevel = 0;

      this.petals = [];
      this.fireflies = [];
      this.rainDrops = [];
      this.rainSplashes = [];
      this.stars = [];
      this.cyberEmbers = [];
      this.shootingStars = [];
      this.burstPetals = [];
      this.ripples = [];

      this.mouse = { x: -9999, y: -9999 };
      this.width = 0;
      this.height = 0;
      this.rafId = null;
      this.time = 0;

      this.resize = this.resize.bind(this);
      this.loop = this.loop.bind(this);
      this.handleMouseMove = this.handleMouseMove.bind(this);

      this.resize();
      this.seed();
      window.addEventListener("resize", this.resize);
      window.addEventListener("pointermove", this.handleMouseMove, { passive: true });
      this.start();
    }

    setTheme(theme) {
      this.theme = THEME_PALETTES[theme] ? theme : "sakura";
      const pal = THEME_PALETTES[this.theme];
      this.petals.forEach((p) => {
        p.color = pal.petals[Math.floor(Math.random() * pal.petals.length)];
      });
      this.fireflies.forEach((f) => {
        f.color = pal.fireflies[Math.floor(Math.random() * pal.fireflies.length)];
      });
      this.cyberEmbers.forEach((c) => {
        c.color = pal.trail[Math.floor(Math.random() * pal.trail.length)];
      });
    }

    setScene(scene) {
      const valid = ["sakura", "rain", "starfall", "cyber"].includes(scene) ? scene : "sakura";
      this.scene = valid;
    }

    setDensity(val) {
      this.density = Math.max(0.25, Math.min(2.0, Number(val) || 1));
      this.seed();
    }

    setWindSpeed(val) {
      this.windSpeed = Math.max(0.2, Math.min(2.2, Number(val) || 1));
    }

    setBass(level) {
      this.bassLevel = level;
    }

    setEnabled(enabled) {
      this.enabled = enabled;
      if (!enabled) {
        this.ctx.clearRect(0, 0, this.width, this.height);
      }
    }

    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = Math.floor(this.width * dpr);
      this.canvas.height = Math.floor(this.height * dpr);
      this.canvas.style.width = `${this.width}px`;
      this.canvas.style.height = `${this.height}px`;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    handleMouseMove(e) {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    }

    createPetal(randomY = false) {
      const pal = THEME_PALETTES[this.theme];
      const depth = 0.45 + Math.random() * 0.95;
      return {
        x: Math.random() * (this.width + 240) - 100,
        y: randomY ? Math.random() * this.height : -30 - Math.random() * 90,
        size: (7 + Math.random() * 10) * depth,
        speedY: (0.65 + Math.random() * 1.2) * depth,
        speedX: (-0.55 - Math.random() * 0.95) * depth,
        swayAmp: 0.45 + Math.random() * 1.1,
        swayFreq: 0.008 + Math.random() * 0.015,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.045,
        flip: Math.random() * Math.PI,
        flipSpeed: 0.02 + Math.random() * 0.035,
        opacity: 0.45 + Math.random() * 0.48,
        color: pal.petals[Math.floor(Math.random() * pal.petals.length)],
        phase: Math.random() * Math.PI * 2
      };
    }

    createFirefly() {
      const pal = THEME_PALETTES[this.theme];
      return {
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        r: 1.2 + Math.random() * 2.5,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -0.15 - Math.random() * 0.38,
        phase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.02 + Math.random() * 0.032,
        color: pal.fireflies[Math.floor(Math.random() * pal.fireflies.length)]
      };
    }

    createRainDrop(randomY = false) {
      const depth = 0.5 + Math.random() * 0.9;
      return {
        x: Math.random() * (this.width + 300) - 80,
        y: randomY ? Math.random() * this.height : -40 - Math.random() * 140,
        len: (18 + Math.random() * 28) * depth,
        vy: (13 + Math.random() * 10) * depth,
        vx: (-3.2 - Math.random() * 2.2) * depth,
        opacity: 0.18 + Math.random() * 0.38,
        width: 0.8 + depth * 0.7
      };
    }

    createStar() {
      return {
        x: Math.random() * this.width,
        y: Math.random() * this.height * 0.85,
        r: 0.7 + Math.random() * 2.1,
        phase: Math.random() * Math.PI * 2,
        speed: 0.015 + Math.random() * 0.038,
        isCross: Math.random() > 0.72
      };
    }

    createCyberEmber(randomY = false) {
      const pal = THEME_PALETTES[this.theme];
      const glyphs = ["0", "1", "桜", "電", "脳", "✦", "❖", "カ", "ナ"];
      return {
        x: Math.random() * this.width,
        y: randomY ? Math.random() * this.height : this.height + 20 + Math.random() * 80,
        vy: -0.8 - Math.random() * 1.9,
        vx: (Math.random() - 0.5) * 0.4,
        size: 10 + Math.random() * 10,
        glyph: glyphs[Math.floor(Math.random() * glyphs.length)],
        opacity: 0.25 + Math.random() * 0.55,
        color: pal.trail[Math.floor(Math.random() * pal.trail.length)],
        phase: Math.random() * Math.PI * 2
      };
    }

    seed() {
      const isMobile = this.width < 768;
      const mult = (isMobile ? 0.55 : 1) * this.density;

      this.petals = Array.from({ length: Math.round(48 * mult) }, () => this.createPetal(true));
      this.fireflies = Array.from({ length: Math.round(34 * mult) }, () => this.createFirefly());
      this.rainDrops = Array.from({ length: Math.round(115 * mult) }, () => this.createRainDrop(true));
      this.stars = Array.from({ length: Math.round(95 * mult) }, () => this.createStar());
      this.cyberEmbers = Array.from({ length: Math.round(44 * mult) }, () => this.createCyberEmber(true));
    }

    ripple(x, y) {
      if (!this.enabled) return;
      const pal = THEME_PALETTES[this.theme];
      this.ripples.push({
        x,
        y,
        r: 8,
        maxR: 120 + Math.random() * 55,
        life: 1,
        color: pal.trail[0]
      });
    }

    burst(x, y, count = 26) {
      if (!this.enabled) return;
      this.ripple(x, y);
      const pal = THEME_PALETTES[this.theme];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
        const speed = 2.4 + Math.random() * 5.2;
        this.burstPetals.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.4,
          size: 7 + Math.random() * 8,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.16,
          life: 1,
          decay: 0.011 + Math.random() * 0.01,
          color: pal.petals[Math.floor(Math.random() * pal.petals.length)]
        });
      }
    }

    spawnShootingStar(intense = false) {
      const pal = THEME_PALETTES[this.theme];
      this.shootingStars.push({
        x: Math.random() * this.width * 0.9 + this.width * 0.1,
        y: Math.random() * this.height * 0.38,
        vx: -(9 + Math.random() * (intense ? 9 : 6)),
        vy: 4 + Math.random() * 4,
        length: (intense ? 110 : 75) + Math.random() * 80,
        life: 1,
        color: pal.spectrum[Math.floor(Math.random() * pal.spectrum.length)]
      });
    }

    drawPetalShape(ctx, size, color, alpha, scaleY = 1) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.scale(1, Math.max(0.22, Math.abs(scaleY)));
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 9;

      ctx.beginPath();
      ctx.moveTo(0, -size * 0.6);
      ctx.bezierCurveTo(size * 0.65, -size * 0.9, size * 0.95, 0, 0, size * 0.85);
      ctx.bezierCurveTo(-size * 0.95, 0, -size * 0.65, -size * 0.9, 0, -size * 0.6);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "rgba(255,255,255,0.28)";
      ctx.beginPath();
      ctx.ellipse(-size * 0.14, -size * 0.1, size * 0.14, size * 0.3, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    start() {
      if (!this.rafId) {
        this.rafId = requestAnimationFrame(this.loop);
      }
    }

    loop() {
      this.rafId = requestAnimationFrame(this.loop);
      if (!this.enabled) return;

      const ctx = this.ctx;
      const wind = this.windSpeed;
      const bassBoost = 1 + this.bassLevel * 0.65;
      this.time += 1;
      ctx.clearRect(0, 0, this.width, this.height);

      // 1. Shooting stars (occasional in Sakura, frequent Makoto Shinkai comet shower in Starfall)
      const meteorChance = this.scene === "starfall" ? 0.042 : this.scene === "sakura" ? 0.005 : 0.002;
      const maxMeteors = this.scene === "starfall" ? 6 : 2;
      if (Math.random() < meteorChance && this.shootingStars.length < maxMeteors) {
        this.spawnShootingStar(this.scene === "starfall");
      }

      for (let i = this.shootingStars.length - 1; i >= 0; i--) {
        const s = this.shootingStars[i];
        s.x += s.vx * (0.8 + wind * 0.2);
        s.y += s.vy * (0.8 + wind * 0.2);
        s.life -= 0.02;
        if (s.life <= 0) {
          this.shootingStars.splice(i, 1);
          continue;
        }
        const tailX = s.x - s.vx * (s.length / 13);
        const tailY = s.y - s.vy * (s.length / 13);
        const grad = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${s.life})`);
        grad.addColorStop(0.35, s.color);
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.save();
        ctx.strokeStyle = grad;
        ctx.lineWidth = this.scene === "starfall" ? 2.6 : 2;
        ctx.lineCap = "round";
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // Bright comet head
        ctx.fillStyle = `rgba(255,255,255,${s.life})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 2. Scene-specific particle layers
      if (this.scene === "sakura") {
        this.renderFireflies(ctx, bassBoost);
        this.renderPetals(ctx, wind);
      } else if (this.scene === "rain") {
        this.renderRain(ctx, wind);
      } else if (this.scene === "starfall") {
        this.renderStarfield(ctx, bassBoost);
        this.renderFireflies(ctx, bassBoost);
      } else if (this.scene === "cyber") {
        this.renderCyberEmbers(ctx, wind, bassBoost);
      }

      // 3. Click Shockwave Ripples
      for (let i = this.ripples.length - 1; i >= 0; i--) {
        const rp = this.ripples[i];
        rp.r += 3.6;
        rp.life = 1 - rp.r / rp.maxR;
        if (rp.life <= 0) {
          this.ripples.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = rp.life * 0.65;
        ctx.strokeStyle = rp.color;
        ctx.shadowColor = rp.color;
        ctx.shadowBlur = 14;
        ctx.lineWidth = 2 * rp.life;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 4. Interactive Burst Petals
      for (let i = this.burstPetals.length - 1; i >= 0; i--) {
        const b = this.burstPetals[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vx *= 0.975;
        b.vy = b.vy * 0.975 + 0.06;
        b.angle += b.spin;
        b.life -= b.decay;

        if (b.life <= 0) {
          this.burstPetals.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.angle);
        this.drawPetalShape(ctx, b.size, b.color, b.life * 0.95, 0.85);
        ctx.restore();
      }
    }

    renderFireflies(ctx, bassBoost) {
      for (const f of this.fireflies) {
        f.x += f.vx + Math.sin(this.time * 0.01 + f.phase) * 0.25;
        f.y += f.vy * bassBoost;
        f.phase += f.pulseSpeed;

        if (f.y < -20) {
          f.y = this.height + 20;
          f.x = Math.random() * this.width;
        }
        if (f.x < -20) f.x = this.width + 20;
        if (f.x > this.width + 20) f.x = -20;

        const glow = 0.25 + (Math.sin(f.phase) * 0.5 + 0.5) * 0.68;
        ctx.save();
        ctx.globalAlpha = glow;
        ctx.fillStyle = f.color;
        ctx.shadowColor = f.color;
        ctx.shadowBlur = 14 * bassBoost;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * (0.9 + this.bassLevel * 0.35), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    renderPetals(ctx, wind) {
      for (let i = 0; i < this.petals.length; i++) {
        const p = this.petals[i];
        p.x += (p.speedX * wind) + Math.sin(this.time * p.swayFreq + p.phase) * p.swayAmp;
        p.y += p.speedY * (0.75 + wind * 0.25);
        p.angle += p.spin * wind;
        p.flip += p.flipSpeed;

        // Gentle mouse breeze repulsion
        const dx = p.x - this.mouse.x;
        const dy = p.y - this.mouse.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 14500 && distSq > 1) {
          const dist = Math.sqrt(distSq);
          const force = (120 - dist) / 120;
          p.x += (dx / dist) * force * 2.4;
          p.y += (dy / dist) * force * 1.5;
        }

        if (p.y > this.height + 40 || p.x < -120) {
          this.petals[i] = this.createPetal(false);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        this.drawPetalShape(ctx, p.size, p.color, p.opacity, Math.cos(p.flip));
        ctx.restore();
      }
    }

    renderRain(ctx, wind) {
      const pal = THEME_PALETTES[this.theme];
      ctx.save();
      ctx.lineCap = "round";
      for (let i = 0; i < this.rainDrops.length; i++) {
        const r = this.rainDrops[i];
        r.x += r.vx * wind;
        r.y += r.vy * (0.75 + wind * 0.3);

        // Deflect lightly around cursor
        const dx = r.x - this.mouse.x;
        const dy = r.y - this.mouse.y;
        if (dx * dx + dy * dy < 6400) {
          r.x += dx > 0 ? 2.5 : -2.5;
        }

        if (r.y > this.height - 8 || r.x < -80) {
          if (r.y > this.height - 14 && Math.random() < 0.28 && this.rainSplashes.length < 30) {
            this.rainSplashes.push({
              x: r.x,
              y: this.height - 6 - Math.random() * 14,
              rx: 2,
              life: 1
            });
          }
          this.rainDrops[i] = this.createRainDrop(false);
          continue;
        }

        ctx.globalAlpha = r.opacity;
        ctx.strokeStyle = i % 4 === 0 ? pal.spectrum[0] : "#bae6fd";
        ctx.lineWidth = r.width;
        ctx.beginPath();
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x - r.vx * 1.4, r.y - r.len);
        ctx.stroke();
      }

      // Ground splash rings
      for (let i = this.rainSplashes.length - 1; i >= 0; i--) {
        const sp = this.rainSplashes[i];
        sp.rx += 1.4;
        sp.life -= 0.06;
        if (sp.life <= 0) {
          this.rainSplashes.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = sp.life * 0.45;
        ctx.strokeStyle = pal.spectrum[2];
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(sp.x, sp.y, sp.rx, sp.rx * 0.3, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    renderStarfield(ctx, bassBoost) {
      const pal = THEME_PALETTES[this.theme];
      for (const st of this.stars) {
        st.phase += st.speed;
        const alpha = 0.25 + (Math.sin(st.phase) * 0.5 + 0.5) * 0.75;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = st.isCross ? "#ffffff" : pal.spectrum[2];
        ctx.shadowColor = pal.spectrum[0];
        ctx.shadowBlur = 10 * bassBoost;

        if (st.isCross) {
          const r = st.r * 2.6 * (0.85 + Math.sin(st.phase) * 0.25);
          ctx.translate(st.x, st.y);
          ctx.beginPath();
          ctx.moveTo(0, -r);
          ctx.quadraticCurveTo(0, 0, r, 0);
          ctx.quadraticCurveTo(0, 0, 0, r);
          ctx.quadraticCurveTo(0, 0, -r, 0);
          ctx.quadraticCurveTo(0, 0, 0, -r);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    renderCyberEmbers(ctx, wind, bassBoost) {
      ctx.save();
      ctx.textAlign = "center";
      for (let i = 0; i < this.cyberEmbers.length; i++) {
        const c = this.cyberEmbers[i];
        c.y += c.vy * wind * bassBoost;
        c.x += c.vx + Math.sin(this.time * 0.02 + c.phase) * 0.3;

        if (c.y < -30) {
          this.cyberEmbers[i] = this.createCyberEmber(false);
          continue;
        }

        ctx.globalAlpha = c.opacity * (0.65 + 0.35 * Math.sin(this.time * 0.06 + c.phase));
        ctx.font = `700 ${c.size}px "JetBrains Mono", "Zen Maru Gothic", monospace`;
        ctx.fillStyle = c.color;
        ctx.shadowColor = c.color;
        ctx.shadowBlur = 12;
        ctx.fillText(c.glyph, c.x, c.y);
      }
      ctx.restore();
    }
  }

  /**
   * Wallpaper Engine Style Audio-Responsive Spectrum Visualizer
   * - Renders full-width bottom-edge glowing neon bars
   * - Renders circular frequency halo around the Discord Avatar
   */
  class AudioVisualizerEngine {
    constructor(bottomCanvas, avatarCanvas, audioPlayer, options = {}) {
      this.bottomCanvas = bottomCanvas;
      this.bottomCtx = bottomCanvas ? bottomCanvas.getContext("2d") : null;
      this.avatarCanvas = avatarCanvas;
      this.avatarCtx = avatarCanvas ? avatarCanvas.getContext("2d") : null;
      this.audioPlayer = audioPlayer;

      this.enabled = options.enabled !== false;
      this.theme = options.theme || "sakura";
      this.onBass = options.onBass || (() => {});
      this.time = 0;
      this.smoothBars = new Float32Array(64);
      this.smoothBass = 0;

      this.resize = this.resize.bind(this);
      this.loop = this.loop.bind(this);

      this.resize();
      window.addEventListener("resize", this.resize);
      requestAnimationFrame(this.loop);
    }

    setTheme(theme) {
      this.theme = THEME_PALETTES[theme] ? theme : "sakura";
    }

    setEnabled(enabled) {
      this.enabled = enabled;
      if (!enabled) {
        if (this.bottomCtx) this.bottomCtx.clearRect(0, 0, this.bottomCanvas.width, this.bottomCanvas.height);
        if (this.avatarCtx) this.avatarCtx.clearRect(0, 0, this.avatarCanvas.width, this.avatarCanvas.height);
        this.onBass(0);
      }
    }

    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (this.bottomCanvas) {
        const w = window.innerWidth;
        const h = 110;
        this.bottomCanvas.width = Math.floor(w * dpr);
        this.bottomCanvas.height = Math.floor(h * dpr);
        this.bottomCanvas.style.width = `${w}px`;
        this.bottomCanvas.style.height = `${h}px`;
        this.bottomCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        this.bw = w;
        this.bh = h;
      }
      if (this.avatarCanvas) {
        const size = 176;
        this.avatarCanvas.width = Math.floor(size * dpr);
        this.avatarCanvas.height = Math.floor(size * dpr);
        this.avatarCanvas.style.width = `${size}px`;
        this.avatarCanvas.style.height = `${size}px`;
        this.avatarCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        this.asize = size;
      }
    }

    loop() {
      requestAnimationFrame(this.loop);
      if (!this.enabled) return;

      this.time += 0.032;
      const barsCount = 64;
      const freqData = this.audioPlayer?.getFrequencyData?.();
      let bassSum = 0;

      for (let i = 0; i < barsCount; i++) {
        let target = 0;
        if (freqData && this.audioPlayer.playing) {
          const idx = Math.min(freqData.length - 1, Math.floor((i / barsCount) * (freqData.length * 0.65)));
          target = freqData[idx] / 255;
          target = Math.min(1, Math.pow(target, 0.78) * 1.25);
        } else if (this.audioPlayer?.playing) {
          // Lively playing spectrum wave on mobile when direct HTMLAudioElement bypasses WebKit AnalyserNode
          const beat = Math.pow(Math.sin(this.time * 3.1) * 0.5 + 0.5, 2.2);
          const wave1 = Math.sin(this.time * 2.9 + i * 0.34) * 0.5 + 0.5;
          const wave2 = Math.cos(this.time * 2.1 - i * 0.21) * 0.5 + 0.5;
          const bell = Math.exp(-Math.pow((i - barsCount * 0.5) / (barsCount * 0.42), 2));
          target = (0.18 + wave1 * wave2 * 0.55 + beat * 0.24) * (0.45 + 0.65 * bell);
        } else {
          // Gentle Wallpaper Engine ambient idle breathing wave
          const wave1 = Math.sin(this.time * 1.7 + i * 0.28) * 0.5 + 0.5;
          const wave2 = Math.cos(this.time * 1.15 - i * 0.16) * 0.5 + 0.5;
          const bell = Math.exp(-Math.pow((i - barsCount * 0.5) / (barsCount * 0.38), 2));
          target = (0.1 + wave1 * wave2 * 0.34) * (0.45 + 0.65 * bell);
        }
        this.smoothBars[i] += (target - this.smoothBars[i]) * 0.22;
        if (i < 10) bassSum += this.smoothBars[i];
      }

      const rawBass = bassSum / 10;
      this.smoothBass += (rawBass - this.smoothBass) * 0.18;
      this.onBass(this.smoothBass);

      const pal = THEME_PALETTES[this.theme].spectrum;

      // 1. Bottom-Edge Neon Spectrum Bars
      if (this.bottomCtx) {
        const ctx = this.bottomCtx;
        ctx.clearRect(0, 0, this.bw, this.bh);

        const grad = ctx.createLinearGradient(0, 0, this.bw, 0);
        grad.addColorStop(0, pal[0]);
        grad.addColorStop(0.5, pal[1]);
        grad.addColorStop(1, pal[2]);

        const totalBars = this.bw < 640 ? 36 : 64;
        const barSlot = this.bw / totalBars;
        const barW = Math.max(3, barSlot * 0.48);

        ctx.save();
        ctx.fillStyle = grad;
        ctx.shadowColor = pal[0];
        ctx.shadowBlur = 14;

        for (let i = 0; i < totalBars; i++) {
          // Symmetric Wallpaper Engine mirror layout
          const mirrorIdx = Math.abs(i - totalBars / 2) / (totalBars / 2);
          const sampleIdx = Math.min(barsCount - 1, Math.floor(mirrorIdx * (barsCount - 1)));
          const val = this.smoothBars[sampleIdx];
          const h = Math.max(3, val * (this.bh - 18));
          const x = i * barSlot + (barSlot - barW) * 0.5;
          const y = this.bh - h;

          ctx.globalAlpha = 0.24 + val * 0.62;
          ctx.beginPath();
          ctx.roundRect(x, y, barW, h + 4, [barW / 2, barW / 2, 0, 0]);
          ctx.fill();
        }
        ctx.restore();
      }

      // 2. Circular Halo Spectrum Ring around Discord Avatar
      if (this.avatarCtx) {
        const ctx = this.avatarCtx;
        const size = this.asize;
        const cx = size / 2;
        const cy = size / 2;
        const baseR = 62;
        ctx.clearRect(0, 0, size, size);

        const ringBars = 48;
        ctx.save();
        ctx.lineCap = "round";
        for (let i = 0; i < ringBars; i++) {
          const angle = (i / ringBars) * Math.PI * 2 - Math.PI / 2 + this.time * 0.12;
          const val = this.smoothBars[Math.floor((i / ringBars) * (barsCount * 0.75))];
          const len = 3 + val * 19;
          const x1 = cx + Math.cos(angle) * baseR;
          const y1 = cy + Math.sin(angle) * baseR;
          const x2 = cx + Math.cos(angle) * (baseR + len);
          const y2 = cy + Math.sin(angle) * (baseR + len);

          const cIdx = i % 3;
          ctx.strokeStyle = pal[cIdx];
          ctx.shadowColor = pal[cIdx];
          ctx.shadowBlur = 8;
          ctx.globalAlpha = 0.35 + val * 0.65;
          ctx.lineWidth = 2.4;

          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
        ctx.restore();
      }
    }
  }

  class CursorTrailEngine {
    constructor(canvas, options = {}) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.enabled = options.enabled !== false && !window.matchMedia("(pointer: coarse)").matches;
      this.theme = options.theme || "sakura";
      this.sparks = [];
      this.lastPos = null;

      this.resize = this.resize.bind(this);
      this.onMove = this.onMove.bind(this);
      this.loop = this.loop.bind(this);

      this.resize();
      window.addEventListener("resize", this.resize);
      window.addEventListener("pointermove", this.onMove, { passive: true });
      requestAnimationFrame(this.loop);
    }

    setTheme(theme) {
      this.theme = THEME_PALETTES[theme] ? theme : "sakura";
    }

    setEnabled(enabled) {
      this.enabled = enabled;
      if (!enabled) {
        this.sparks = [];
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      }
    }

    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = Math.floor(this.width * dpr);
      this.canvas.height = Math.floor(this.height * dpr);
      this.canvas.style.width = `${this.width}px`;
      this.canvas.style.height = `${this.height}px`;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    onMove(e) {
      if (!this.enabled) return;
      const x = e.clientX;
      const y = e.clientY;
      if (this.lastPos) {
        const dx = x - this.lastPos.x;
        const dy = y - this.lastPos.y;
        if (dx * dx + dy * dy < 36) return;
      }
      this.lastPos = { x, y };

      const colors = THEME_PALETTES[this.theme].trail;
      for (let i = 0; i < 2; i++) {
        this.sparks.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 1.1,
          vy: (Math.random() - 0.5) * 1.1 - 0.3,
          size: 2 + Math.random() * 3.5,
          life: 1,
          color: colors[Math.floor(Math.random() * colors.length)],
          isStar: Math.random() > 0.45
        });
      }
      if (this.sparks.length > 65) {
        this.sparks.splice(0, this.sparks.length - 65);
      }
    }

    loop() {
      requestAnimationFrame(this.loop);
      if (!this.enabled || this.sparks.length === 0) return;

      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);

      for (let i = this.sparks.length - 1; i >= 0; i--) {
        const s = this.sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.036;
        if (s.life <= 0) {
          this.sparks.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = s.life * 0.9;
        ctx.fillStyle = s.color;
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 10;

        if (s.isStar) {
          const r = s.size * 1.45 * s.life;
          ctx.translate(s.x, s.y);
          ctx.beginPath();
          ctx.moveTo(0, -r);
          ctx.quadraticCurveTo(0, 0, r, 0);
          ctx.quadraticCurveTo(0, 0, 0, r);
          ctx.quadraticCurveTo(0, 0, -r, 0);
          ctx.quadraticCurveTo(0, 0, 0, -r);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * s.life * 0.65, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }
  }

  /**
   * 3D Card Tilt & Fallback CSS Parallax Controller
   */
  function initCardTilt(cardEl, glareEl, bgEl, enabled = true) {
    let isEnabled = enabled;
    let parallaxStrength = 1;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return { setEnabled: () => {}, setParallax: () => {} };

    let targetRx = 0;
    let targetRy = 0;
    let currentRx = 0;
    let currentRy = 0;

    function onCardMove(e) {
      if (!isEnabled) return;
      const rect = cardEl.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      targetRy = (px - 0.5) * 9;
      targetRx = (0.5 - py) * 7;

      if (glareEl) {
        glareEl.style.opacity = "1";
        glareEl.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,0.16), transparent 55%)`;
      }
    }

    function onCardLeave() {
      targetRx = 0;
      targetRy = 0;
      if (glareEl) glareEl.style.opacity = "0";
    }

    function onWindowMove(e) {
      if (!bgEl) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * -22 * parallaxStrength;
      const ny = (e.clientY / window.innerHeight - 0.5) * -16 * parallaxStrength;
      bgEl.style.transform = `scale(1.07) translate3d(${nx}px, ${ny}px, 0)`;
    }

    cardEl.addEventListener("pointermove", onCardMove);
    cardEl.addEventListener("pointerleave", onCardLeave);
    window.addEventListener("pointermove", onWindowMove, { passive: true });

    function tick() {
      currentRx += (targetRx - currentRx) * 0.1;
      currentRy += (targetRy - currentRy) * 0.1;
      if (isEnabled && (Math.abs(currentRx) > 0.01 || Math.abs(currentRy) > 0.01)) {
        cardEl.style.transform = `perspective(1200px) rotateX(${currentRx.toFixed(2)}deg) rotateY(${currentRy.toFixed(2)}deg)`;
      } else {
        cardEl.style.transform = "";
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    return {
      setEnabled(val) {
        isEnabled = val;
        if (!val) {
          targetRx = 0;
          targetRy = 0;
          cardEl.style.transform = "";
        }
      },
      setParallax(val) {
        parallaxStrength = Number(val) || 0;
      }
    };
  }

  /**
   * Ambient Anime Lo-Fi Synth Player with Live AnalyserNode for Audio-Responsive Visualizers
   */
  const IS_MOBILE_AUDIO =
    /iPhone|iPad|iPod|Android|Mobile|Mobi/i.test(navigator.userAgent || "") ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  class AmbientAnimeAudio {
    constructor(customUrl = "", volume = 0.22, trackMeta = null, startAtSeconds = 0, options = {}) {
      this.customUrl = (customUrl || "").trim();
      this.trackMeta = trackMeta;
      this.isMobile = IS_MOBILE_AUDIO;
      const parsedStart = Number(startAtSeconds);
      this.startAtSeconds = Number.isFinite(parsedStart) && parsedStart > 0 ? parsedStart : 0;
      this.hasAppliedInitialSeek = false;
      this.shouldLoop = options.loop !== false;
      this.onEnded = typeof options.onEnded === "function" ? options.onEnded : null;
      this.introLoop = { active: false, startSec: 0.08, endSec: 0.68, pauseBetweenMs: 0, inPause: false, onRingState: null };
      this.introLoopTimer = null;
      this.introGapTimeout = null;
      this.introBeepBuffer = null;
      this.introBeepSource = null;
      this.introBeepGain = null;
      this.introCycleTimer = null;
      const parsedVol = Number(volume);
      this.volume = Number.isFinite(parsedVol) ? Math.max(0, Math.min(1, parsedVol)) : 0.22;
      this.playing = false;
      this.audioEl = null;
      this.mediaSource = null;
      this.mediaGain = null;
      this.ctx = null;
      this.analyser = null;
      this.freqBuffer = null;
      this.masterGain = null;
      this.noteTimer = null;
      this.step = 0;

      this.melody = [
        369.99, 440.0, 493.88, 554.37, 659.25, 554.37, 493.88, 440.0,
        329.63, 440.0, 493.88, 659.25, 739.99, 659.25, 554.37, 493.88
      ];
      this.chords = [
        [185.0, 277.18, 369.99],
        [164.81, 246.94, 329.63],
        [146.83, 220.0, 293.66],
        [164.81, 246.94, 369.99]
      ];
    }

    ensureContext() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.analyser = this.ctx.createAnalyser();
        this.analyser.fftSize = 256;
        this.analyser.smoothingTimeConstant = 0.78;
        this.freqBuffer = new Uint8Array(this.analyser.frequencyBinCount);

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.001;
        this.masterGain.connect(this.analyser);
        this.masterGain.connect(this.ctx.destination);
      }
      return true;
    }

    getFrequencyData() {
      if (!this.analyser || !this.freqBuffer || !this.playing) return null;
      this.analyser.getByteFrequencyData(this.freqBuffer);
      return this.freqBuffer;
    }

    async toggle() {
      if (this.playing) {
        this.stop();
        return false;
      } else {
        await this.start();
        return true;
      }
    }

    // Perceptual quadratic gain curve so volume feels natural to human ears (loud mastered tracks stay gentle!)
    toPerceptualGain(v) {
      const clamped = Math.max(0, Math.min(1, Number(v) || 0));
      const base = clamped * clamped;
      // On mobile phone speakers, boost low curve slightly so default BGM is clearly audible
      return this.isMobile ? Math.min(1, Math.pow(clamped, 1.35)) : base;
    }

    setVolume(val) {
      this.volume = Math.max(0, Math.min(1, Number(val)));
      const gainVal = this.toPerceptualGain(this.volume);
      if (this.mediaGain && this.ctx) {
        this.mediaGain.gain.setTargetAtTime(gainVal, this.ctx.currentTime, 0.05);
      } else if (this.audioEl) {
        this.audioEl.volume = gainVal;
      }
    }

    getPlaybackState() {
      if (this.audioEl && Number.isFinite(this.audioEl.duration) && this.audioEl.duration > 0) {
        return {
          hasAudio: true,
          playing: this.playing && !this.audioEl.paused,
          currentMs: this.audioEl.currentTime * 1000,
          durationMs: this.audioEl.duration * 1000
        };
      }
      return {
        hasAudio: false,
        playing: this.playing,
        currentMs: 0,
        durationMs: 0
      };
    }

    seekToRatio(ratio) {
      if (this.audioEl && Number.isFinite(this.audioEl.duration) && this.audioEl.duration > 0) {
        const clamped = Math.max(0, Math.min(1, ratio));
        this.audioEl.currentTime = clamped * this.audioEl.duration;
      }
    }

    seekToSeconds(sec) {
      const target = Math.max(0, Number(sec) || 0);
      if (this.audioEl && Number.isFinite(this.audioEl.duration) && this.audioEl.duration > 0) {
        this.audioEl.currentTime = Math.min(this.audioEl.duration - 0.1, target);
        this.hasAppliedInitialSeek = true;
      } else {
        this.startAtSeconds = target;
        this.hasAppliedInitialSeek = false;
      }
    }

    fadeOutAndStop(durationSec = 1.6) {
      if (!this.playing) return;
      const dur = Math.max(0.2, Number(durationSec) || 1.6);
      if (this.mediaGain && this.ctx) {
        const now = this.ctx.currentTime;
        this.mediaGain.gain.cancelScheduledValues(now);
        this.mediaGain.gain.setValueAtTime(Math.max(0.0001, this.mediaGain.gain.value), now);
        this.mediaGain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        setTimeout(() => {
          this.stop();
        }, Math.round(dur * 1000) + 60);
      } else if (this.audioEl) {
        const startVol = this.audioEl.volume;
        const startTs = performance.now();
        const stepFade = () => {
          const elapsed = (performance.now() - startTs) / 1000;
          const p = Math.min(1, elapsed / dur);
          this.audioEl.volume = Math.max(0, startVol * (1 - p));
          if (p < 1 && this.playing) {
            requestAnimationFrame(stepFade);
          } else {
            this.stop();
          }
        };
        requestAnimationFrame(stepFade);
      } else {
        this.stop();
      }
    }

    createAudioElement() {
      if (this.audioEl) return this.audioEl;
      const el = new Audio(this.customUrl);
      el.playsInline = true;
      el.setAttribute("playsinline", "");
      el.setAttribute("webkit-playsinline", "");
      el.preload = "auto";
      if (!this.isMobile && window.location.protocol !== "file:") {
        el.crossOrigin = "anonymous";
      }

      // Loop opening calling segment while waiting on intro splash (desktop only)
      el.addEventListener("timeupdate", () => {
        if (
          this.introLoop.active &&
          !this.introLoop.inPause &&
          this.playing &&
          el.currentTime >= this.introLoop.endSec
        ) {
          this.scheduleNextIntroRing();
        }
      });

      // Play full song to the end; loop only if configured, otherwise stop and notify finale
      el.loop = false;
      el.volume = this.isMobile ? this.toPerceptualGain(this.volume) : 1.0;
      el.addEventListener("ended", () => {
        if (this.shouldLoop) {
          el.currentTime = 0;
          if (this.playing) {
            el.play().catch(() => {});
          }
        } else {
          this.playing = false;
          if (this.onEnded) this.onEnded();
        }
      });

      const applyInitialOffset = () => {
        if (
          !this.hasAppliedInitialSeek &&
          this.startAtSeconds > 0 &&
          Number.isFinite(el.duration) &&
          this.startAtSeconds < el.duration - 1
        ) {
          try {
            el.currentTime = this.startAtSeconds;
            this.hasAppliedInitialSeek = true;
          } catch {}
        }
      };
      el.addEventListener("loadedmetadata", applyInitialOffset);
      el.addEventListener("canplay", applyInitialOffset);

      // On Desktop: route through Web Audio AnalyserNode + perceptual GainNode for vivid beat-reactive spectrum.
      // On Mobile (iOS/Android): play HTMLAudioElement directly (avoids iOS WebKit silent MediaElementSource bug & silent-switch mute!)
      if (!this.isMobile && this.ensureContext()) {
        try {
          this.mediaSource = this.ctx.createMediaElementSource(el);
          this.mediaGain = this.ctx.createGain();
          this.mediaGain.gain.value = this.toPerceptualGain(this.volume);

          this.mediaSource.connect(this.analyser);
          this.mediaSource.connect(this.mediaGain);
          this.mediaGain.connect(this.ctx.destination);
        } catch {
          el.volume = this.toPerceptualGain(this.volume);
        }
      } else {
        el.volume = this.toPerceptualGain(this.volume);
      }

      this.audioEl = el;
      return el;
    }

    // Pre-create & buffer the start of the MP3 in the background (without calling play())
    // so tapping "Click to Answer" on mobile plays with ZERO network/buffer delay!
    preload(initialSeekSec = null) {
      if (!this.customUrl) return;
      if (initialSeekSec !== null && Number.isFinite(Number(initialSeekSec))) {
        this.startAtSeconds = Math.max(0, Number(initialSeekSec));
        this.hasAppliedInitialSeek = false;
      }
      const el = this.createAudioElement();
      try {
        el.load();
      } catch {}
    }

    async start(isAutoplayAttempt = false) {
      if (this.playing) return;

      if (this.customUrl) {
        // IMPORTANT: Call ctx.resume() & audioEl.play() SYNCHRONOUSLY inside user gesture (no await before play()!)
        if (!this.isMobile && this.ensureContext() && this.ctx.state === "suspended") {
          this.ctx.resume().catch(() => {});
        }

        const el = this.createAudioElement();

        try {
          const gainVal = this.toPerceptualGain(this.volume);
          if (this.mediaGain && this.ctx) {
            this.mediaGain.gain.setTargetAtTime(gainVal, this.ctx.currentTime, 0.05);
          } else {
            el.volume = gainVal;
          }
          if (
            !this.hasAppliedInitialSeek &&
            this.startAtSeconds > 0 &&
            Number.isFinite(el.duration) &&
            this.startAtSeconds < el.duration - 1
          ) {
            try {
              el.currentTime = this.startAtSeconds;
              this.hasAppliedInitialSeek = true;
            } catch {}
          }

          // Synchronous play() call preserves iOS Safari / Android Chrome user-gesture activation!
          const playPromise = el.play();
          await playPromise;

          // Re-check initial seek right after play() starts (iOS Safari only allows seeking once playback begins)
          if (
            !this.hasAppliedInitialSeek &&
            this.startAtSeconds > 0 &&
            Number.isFinite(el.duration) &&
            this.startAtSeconds < el.duration - 1
          ) {
            try {
              el.currentTime = this.startAtSeconds;
              this.hasAppliedInitialSeek = true;
            } catch {}
          }

          if (!this.isMobile && this.ctx && this.ctx.state === "suspended") {
            if (isAutoplayAttempt) {
              el.pause();
              this.introLoop.active = false;
              return;
            }
            try { await this.ctx.resume(); } catch {}
          }

          this.playing = true;
          if ("mediaSession" in navigator && this.trackMeta) {
            try {
              navigator.mediaSession.metadata = new MediaMetadata({
                title: this.trackMeta.title || "Ambient Mix",
                artist: this.trackMeta.artist || "",
                album: this.trackMeta.album || "",
                artwork: this.trackMeta.coverUrl
                  ? [{ src: this.trackMeta.coverUrl, sizes: "300x300", type: "image/jpeg" }]
                  : []
              });
            } catch {}
          }
          return;
        } catch (err) {
          if (isAutoplayAttempt || err?.name === "NotAllowedError") {
            this.introLoop.active = false;
            return;
          }
        }
      }

      if (isAutoplayAttempt) return;
      if (!this.ensureContext()) return;
      if (this.ctx.state === "suspended") {
        try { await this.ctx.resume(); } catch {}
      }

      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.22, now, 0.3);

      this.playing = true;
      this.playStep();
      this.noteTimer = setInterval(() => this.playStep(), 680);
    }

    playStep() {
      if (!this.playing || !this.ctx) return;
      const now = this.ctx.currentTime;

      // Soft warm lo-fi sub-bass kick pulse every 2 steps for audio-reactive visualizer thump!
      if (this.step % 2 === 0) {
        const bassOsc = this.ctx.createOscillator();
        const bassGain = this.ctx.createGain();
        bassOsc.type = "sine";
        bassOsc.frequency.setValueAtTime(105, now);
        bassOsc.frequency.exponentialRampToValueAtTime(46, now + 0.22);
        bassGain.gain.setValueAtTime(0.0001, now);
        bassGain.gain.exponentialRampToValueAtTime(0.24, now + 0.02);
        bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
        bassOsc.connect(bassGain);
        bassGain.connect(this.masterGain);
        bassOsc.start(now);
        bassOsc.stop(now + 0.38);
      }

      // Dreamy anime chord pad every 4 steps
      if (this.step % 4 === 0) {
        const chord = this.chords[(this.step / 4) % this.chords.length];
        chord.forEach((freq) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now);
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.exponentialRampToValueAtTime(0.085, now + 0.55);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.9);
          osc.connect(gain);
          gain.connect(this.masterGain);
          osc.start(now);
          osc.stop(now + 3.0);
        });
      }

      // Music-box / anime bell melody note
      const freq = this.melody[this.step % this.melody.length];
      if (Math.random() > 0.12) {
        const osc = this.ctx.createOscillator();
        const overtone = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const overtoneGain = this.ctx.createGain();

        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now);
        overtone.type = "sine";
        overtone.frequency.setValueAtTime(freq * 2, now);
        overtoneGain.gain.value = 0.26;

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.16, now + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);

        osc.connect(gain);
        overtone.connect(overtoneGain);
        overtoneGain.connect(gain);
        gain.connect(this.masterGain);

        osc.start(now);
        overtone.start(now);
        osc.stop(now + 1.6);
        overtone.stop(now + 1.6);
      }

      this.step += 1;
    }

    isIntroLooping() {
      return Boolean(this.introLoop && this.introLoop.active);
    }

    scheduleNextIntroRing() {
      if (!this.introLoop.active || this.introLoop.inPause || !this.audioEl) return;
      if (this.introLoop.pauseBetweenMs <= 0) {
        // Seamless continuous loop without pausing audio element
        this.audioEl.currentTime = this.introLoop.startSec;
        if (this.introLoop.onRingState) this.introLoop.onRingState(true);
        return;
      }
      this.introLoop.inPause = true;
      this.audioEl.pause();
      this.audioEl.currentTime = this.introLoop.startSec;
      if (this.introLoop.onRingState) this.introLoop.onRingState(false);
      if (this.introGapTimeout) clearTimeout(this.introGapTimeout);
      this.introGapTimeout = setTimeout(() => {
        if (!this.introLoop.active || !this.playing || !this.audioEl) return;
        this.introLoop.inPause = false;
        this.audioEl.currentTime = this.introLoop.startSec;
        this.audioEl.play().then(() => {
          if (this.introLoop.active && this.introLoop.onRingState) {
            this.introLoop.onRingState(true);
          }
        }).catch(() => {});
      }, this.introLoop.pauseBetweenMs);
    }

    findZeroCrossing(channelData, targetSample, searchRadius = 600) {
      const len = channelData.length;
      const start = Math.max(1, targetSample - searchRadius);
      const end = Math.min(len - 2, targetSample + searchRadius);
      let best = targetSample;
      let bestDist = Infinity;
      for (let i = start; i <= end; i++) {
        if (channelData[i - 1] <= 0 && channelData[i] > 0) {
          const d = Math.abs(i - targetSample);
          if (d < bestDist) {
            bestDist = d;
            best = i;
          }
        }
      }
      return best;
    }

    stopBeepBufferNodes() {
      if (this.introCycleTimer) {
        clearTimeout(this.introCycleTimer);
        this.introCycleTimer = null;
      }
      if (this.introBeepGain && this.ctx) {
        try {
          const now = this.ctx.currentTime;
          this.introBeepGain.gain.cancelScheduledValues(now);
          this.introBeepGain.gain.setTargetAtTime(0.0001, now, 0.015);
        } catch {}
      }
      if (Array.isArray(this.introBeepSource)) {
        const nodes = this.introBeepSource;
        this.introBeepSource = null;
        setTimeout(() => {
          nodes.forEach((n) => {
            try { n.stop(); } catch {}
            try { n.disconnect(); } catch {}
          });
        }, 50);
      } else if (this.introBeepSource) {
        const src = this.introBeepSource;
        this.introBeepSource = null;
        setTimeout(() => {
          try { src.stop(); } catch {}
          try { src.disconnect(); } catch {}
        }, 50);
      }
    }

    // Exact noise-free reconstruction of SEISHUN://NO_HACKING's opening phone ringtone
    // Measured via FFT on 0.36s..0.86s: 2097.7Hz (C7) + 4195Hz + 6300Hz harmonics with 12.5Hz (80ms) pulse!
    playOneAnimePhoneRing(ringDurationSec, pauseSec) {
      if (!this.introLoop.active || !this.playing || !this.ctx) return;
      const now = this.ctx.currentTime;
      const dur = Math.max(0.4, ringDurationSec);

      // Fundamental 2097.7Hz (94%) + subtle 2nd & 3rd harmonics matching the track's exact timbre
      const f1 = this.ctx.createOscillator();
      f1.type = "sine";
      f1.frequency.setValueAtTime(2097.7, now);

      const f2 = this.ctx.createOscillator();
      f2.type = "sine";
      f2.frequency.setValueAtTime(4195.3, now);
      const f2Gain = this.ctx.createGain();
      f2Gain.gain.value = 0.042;

      const f3 = this.ctx.createOscillator();
      f3.type = "sine";
      f3.frequency.setValueAtTime(6293.0, now);
      const f3Gain = this.ctx.createGain();
      f3Gain.gain.value = 0.055;

      // Exact 12.5Hz (80ms period) electronic trill matching 0.40 / 0.48 / 0.56 / 0.64 / 0.72 / 0.80s peaks!
      const lfo = this.ctx.createOscillator();
      lfo.type = "sine";
      lfo.frequency.setValueAtTime(12.5, now);

      const amDepth = this.ctx.createGain();
      amDepth.gain.value = 0.24;

      const fmDepth = this.ctx.createGain();
      fmDepth.gain.value = 95; // Recreates the exact ~1969Hz / ~2220Hz electronic ring shimmer

      const amGain = this.ctx.createGain();
      amGain.gain.value = 0.76;

      // Gentle lowpass to keep high C7 silky & completely free of harshness/noise
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(6800, now);

      const env = this.ctx.createGain();
      const peakGain = Math.max(0.018, this.toPerceptualGain(this.volume) * 0.62);
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(peakGain, now + 0.015);
      env.gain.setValueAtTime(peakGain, now + Math.max(0.08, dur - 0.025));
      env.gain.linearRampToValueAtTime(0.0001, now + dur);

      lfo.connect(amDepth);
      amDepth.connect(amGain.gain);
      lfo.connect(fmDepth);
      fmDepth.connect(f1.frequency);

      f1.connect(amGain);
      f2.connect(f2Gain);
      f2Gain.connect(amGain);
      f3.connect(f3Gain);
      f3Gain.connect(amGain);

      amGain.connect(filter);
      filter.connect(env);
      env.connect(this.analyser);
      env.connect(this.ctx.destination);

      this.introBeepSource = [f1, f2, f3, lfo];
      this.introBeepGain = env;

      f1.start(now);
      f2.start(now);
      f3.start(now);
      lfo.start(now);

      const stopAt = now + dur + 0.025;
      f1.stop(stopAt);
      f2.stop(stopAt);
      f3.stop(stopAt);
      lfo.stop(stopAt);

      if (this.introLoop.onRingState) this.introLoop.onRingState(true);

      this.introCycleTimer = setTimeout(() => {
        if (!this.introLoop.active || !this.playing) return;
        if (this.introLoop.onRingState) this.introLoop.onRingState(false);
        this.introCycleTimer = setTimeout(() => {
          if (this.introLoop.active && this.playing) {
            this.playOneAnimePhoneRing(ringDurationSec, pauseSec);
          }
        }, Math.round(pauseSec * 1000));
      }, Math.round(dur * 1000));
    }

    async startIntroLoop(startSec = 440.95, endSec = 442.16, pauseBetweenMs = 1050, onRingState = null) {
      // Mobile browsers strictly block unmuted autoplay before first tap; don't taint audio element on load!
      if (this.isMobile) {
        return false;
      }
      if (this.introLoopTimer) {
        clearInterval(this.introLoopTimer);
        this.introLoopTimer = null;
      }
      if (this.introGapTimeout) {
        clearTimeout(this.introGapTimeout);
        this.introGapTimeout = null;
      }
      this.stopBeepBufferNodes();

      const parsedPause = Number(pauseBetweenMs);
      const pauseMs = Number.isFinite(parsedPause) && parsedPause >= 0 ? parsedPause : 1050;

      this.introLoop = {
        active: true,
        startSec: Math.max(0, Number(startSec) || 441.08),
        endSec: Math.max(0.5, Number(endSec) || 441.92),
        pauseBetweenMs: pauseMs,
        inPause: false,
        onRingState: typeof onRingState === "function" ? onRingState : null
      };

      this.startAtSeconds = this.introLoop.startSec;
      this.hasAppliedInitialSeek = false;
      try {
        await this.start(true);
        if (this.audioEl && this.playing) {
          this.audioEl.currentTime = this.introLoop.startSec;
          if (this.introLoop.onRingState) this.introLoop.onRingState(true);
          this.introLoopTimer = setInterval(() => {
            if (
              this.introLoop.active &&
              !this.introLoop.inPause &&
              this.playing &&
              this.audioEl &&
              this.audioEl.currentTime >= this.introLoop.endSec
            ) {
              this.scheduleNextIntroRing();
            }
          }, 25);
        }
        return this.playing;
      } catch {
        this.introLoop.active = false;
        if (this.introLoop.onRingState) this.introLoop.onRingState(false);
        return false;
      }
    }

    releaseIntroLoop(resumeAtSec = null) {
      const wasRinging = this.introLoop.active && this.playing;
      const usedBuffer = Boolean(this.introBeepSource || this.introCycleTimer);
      const cb = this.introLoop.onRingState;
      this.introLoop.active = false;
      this.introLoop.inPause = false;
      this.introLoop.onRingState = null;
      if (cb) cb(false);
      this.stopBeepBufferNodes();
      if (this.introLoopTimer) {
        clearInterval(this.introLoopTimer);
        this.introLoopTimer = null;
      }
      if (this.introGapTimeout) {
        clearTimeout(this.introGapTimeout);
        this.introGapTimeout = null;
      }
      if (usedBuffer) {
        // Transition from stretched beep buffer -> main HTMLAudioElement at exact pickup click
        this.playing = false;
        if (resumeAtSec !== null) {
          this.seekToSeconds(resumeAtSec);
        }
        return false; // tells enterSite() to call bgmPlayer.start() cleanly on audioEl
      }
      if (wasRinging && this.audioEl) {
        if (resumeAtSec !== null && Number.isFinite(this.audioEl.duration)) {
          const target = Math.max(0, Math.min(this.audioEl.duration - 1, Number(resumeAtSec) || 0));
          this.audioEl.currentTime = target;
        }
        if (this.audioEl.paused) {
          this.audioEl.play().catch(() => {});
        }
      }
      return wasRinging;
    }

    stop() {
      this.playing = false;
      const cb = this.introLoop.onRingState;
      this.introLoop.active = false;
      this.introLoop.inPause = false;
      this.introLoop.onRingState = null;
      if (cb) cb(false);
      this.stopBeepBufferNodes();
      if (this.introLoopTimer) {
        clearInterval(this.introLoopTimer);
        this.introLoopTimer = null;
      }
      if (this.introGapTimeout) {
        clearTimeout(this.introGapTimeout);
        this.introGapTimeout = null;
      }
      if (this.audioEl) {
        this.audioEl.pause();
      }
      if (this.noteTimer) {
        clearInterval(this.noteTimer);
        this.noteTimer = null;
      }
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(0.0001, now, 0.18);
      }
    }
  }

  window.AnimeEffects = {
    SakuraCanvasEngine,
    AudioVisualizerEngine,
    CursorTrailEngine,
    initCardTilt,
    AmbientAnimeAudio
  };
})();
