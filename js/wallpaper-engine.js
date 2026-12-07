/**
 * WebGL Live Wallpaper Engine Shader Renderer
 * Inspired by Steam Wallpaper Engine Workshop (Sakura Wind Sway, Volumetric God Rays,
 * Rain-on-Glass Refraction, Cyber Chromatic Glitch, Audio Bass Bloom & Depth Parallax)
 */
(function () {
  const VERT_SRC = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      v_uv.y = 1.0 - v_uv.y;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const FRAG_SRC = `
    precision highp float;
    varying vec2 v_uv;

    uniform sampler2D u_tex;
    uniform vec2 u_res;
    uniform vec2 u_texRes;
    uniform vec2 u_mouse;
    uniform float u_time;
    uniform float u_parallax;
    uniform float u_sway;
    uniform float u_bloom;
    uniform float u_bass;
    uniform float u_rainMode;
    uniform float u_starMode;
    uniform float u_cyberMode;
    uniform vec3 u_tint;

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    // Cover-fit UV calculation so image never stretches
    vec2 coverUV(vec2 uv, vec2 screenRes, vec2 texRes) {
      float screenAspect = screenRes.x / max(1.0, screenRes.y);
      float texAspect = texRes.x / max(1.0, texRes.y);
      vec2 scale = vec2(1.0);
      if (screenAspect > texAspect) {
        scale.y = texAspect / screenAspect;
      } else {
        scale.x = screenAspect / texAspect;
      }
      return (uv - 0.5) * scale + 0.5;
    }

    // Procedural rain-on-glass refraction droplets (Wallpaper Engine style)
    vec2 rainLayer(vec2 uv, float t, float scale) {
      vec2 aspect = vec2(2.0, 1.0);
      vec2 st = uv * scale * aspect;
      st.y += t * 0.25;
      vec2 gv = fract(st) - 0.5;
      vec2 id = floor(st);
      float n = hash21(id);
      t += n * 6.2831;

      float w = uv.y * 10.0;
      float x = (n - 0.5) * 0.8;
      x += (0.4 - abs(x)) * sin(3.0 * w) * pow(sin(w), 6.0) * 0.45;
      float y = -sin(t + sin(t + sin(t) * 0.5)) * 0.42;
      y -= (gv.x - x) * (gv.x - x);

      vec2 dropPos = (gv - vec2(x, y)) / aspect;
      float drop = smoothstep(0.055, 0.025, length(dropPos));

      vec2 trailPos = (gv - vec2(x, t * 0.25)) / aspect;
      trailPos.y = (fract(trailPos.y * 8.0) - 0.5) / 8.0;
      float trail = smoothstep(0.03, 0.01, length(trailPos));
      float fogTrail = smoothstep(-0.05, 0.05, dropPos.y);
      fogTrail *= smoothstep(0.5, y, gv.y);
      trail *= fogTrail;

      return dropPos * drop * 1.45 + dropPos * trail * 0.45;
    }

    void main() {
      // Base cover UV with gentle room for smooth camera parallax
      vec2 baseUV = coverUV(v_uv, u_res, u_texRes);
      float zoom = 1.045;
      vec2 uv = (baseUV - 0.5) / zoom + 0.5;

      // Smooth uniform camera parallax (keeps tree trunks 100% straight and undistorted!)
      vec2 parallaxOffset = (u_mouse - 0.5) * 0.024 * u_parallax;
      uv += parallaxOffset;

      // Ultra-subtle blossom rustle ONLY in upper-right petals (tree trunks on left stay 100% solid!)
      float blossomMask = smoothstep(0.44, 0.76, v_uv.x) * smoothstep(0.58, 0.10, v_uv.y);
      float swayWave = sin(u_time * 1.15 + uv.y * 6.0 + uv.x * 3.5);
      vec2 swayOffset = vec2(swayWave * 0.0014, cos(u_time * 1.4 - uv.x * 5.0) * 0.0008) * u_sway * blossomMask;
      uv += swayOffset;

      // Rain-on-glass refraction ONLY when Rain mode active
      vec2 rainRefract = vec2(0.0);
      if (u_rainMode > 0.01) {
        rainRefract += rainLayer(v_uv, u_time * 0.75, 7.5);
        rainRefract += rainLayer(v_uv + vec2(0.37, 0.19), u_time * 0.55, 11.5) * 0.65;
        uv += rainRefract * 0.14 * u_rainMode;
      }

      // Chromatic split ONLY in Cyber mode (zero RGB fringing on tree trunks in Sakura/Rain/Starfall!)
      float chromaShift = u_cyberMode * 0.0045;
      if (u_cyberMode > 0.01) {
        float glitchBand = step(0.965, fract(sin(floor(v_uv.y * 34.0 + floor(u_time * 5.0)) * 91.7) * 43758.5453));
        uv.x += (glitchBand - 0.5) * 0.014 * u_cyberMode * step(0.82, sin(u_time * 3.1));
      }

      vec3 col;
      if (chromaShift > 0.0001) {
        vec2 edgeDir = (v_uv - 0.5) * chromaShift;
        col.r = texture2D(u_tex, clamp(uv + edgeDir, 0.002, 0.998)).r;
        col.g = texture2D(u_tex, clamp(uv, 0.002, 0.998)).g;
        col.b = texture2D(u_tex, clamp(uv - edgeDir, 0.002, 0.998)).b;
      } else {
        col = texture2D(u_tex, clamp(uv, 0.002, 0.998)).rgb;
      }

      // Very gentle warm sunlight sheen in upper-right sky (preserves original painting colors)
      vec2 rayOrigin = vec2(0.82, 0.12);
      vec2 toRay = v_uv - rayOrigin;
      float angle = atan(toRay.y, toRay.x);
      float rays = sin(angle * 9.0 + u_time * 0.28) * 0.5 + 0.5;
      float rayFade = smoothstep(0.95, 0.05, length(toRay)) * smoothstep(0.85, 0.0, v_uv.y);
      col += vec3(1.0, 0.92, 0.96) * rays * rayFade * (0.055 + u_bass * 0.04) * u_bloom;

      // Starfall aurora shimmer when Starfall mode active
      if (u_starMode > 0.01) {
        float aurora = sin(v_uv.x * 5.0 + u_time * 0.4 + sin(v_uv.y * 4.0 - u_time * 0.25)) * 0.5 + 0.5;
        float skyMask = smoothstep(0.7, 0.02, v_uv.y);
        vec3 auroraCol = mix(vec3(0.18, 0.72, 1.0), vec3(0.85, 0.35, 0.95), sin(v_uv.x * 3.0 + u_time * 0.3) * 0.5 + 0.5);
        col += auroraCol * aurora * skyMask * 0.16 * u_starMode * u_bloom;
      }

      // Rain wet glow & subtle distant lightning
      if (u_rainMode > 0.01) {
        float dropSparkle = smoothstep(0.01, 0.06, length(rainRefract));
        col += u_tint * dropSparkle * 0.28 * u_rainMode;
        float flash = pow(max(0.0, sin(u_time * 0.55) * sin(u_time * 2.7 + 1.3)), 28.0);
        col += vec3(0.65, 0.82, 1.0) * flash * 0.30 * u_rainMode;
      }

      // Cyber subtle CRT scanlines
      if (u_cyberMode > 0.01) {
        float scan = sin(v_uv.y * u_res.y * 1.15) * 0.045 * u_cyberMode;
        col -= scan;
      }

      // Keep original painting colors crisp & faithful
      float vig = smoothstep(1.22, 0.35, length((v_uv - 0.5) * vec2(1.15, 1.04)));
      col *= (0.84 + 0.16 * vig);

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  const THEME_TINTS = {
    sakura: [1.0, 0.56, 0.78],
    cyber: [0.22, 0.86, 1.0],
    crimson: [1.0, 0.32, 0.44]
  };

  class WebGLWallpaperRenderer {
    constructor(canvas, imageSrc, options = {}) {
      this.canvas = canvas;
      this.imageSrc = imageSrc;
      this.active = false;
      this.gl = null;
      this.program = null;
      this.texture = null;
      this.texRes = [1920, 1080];
      this.startTime = performance.now();

      this.state = {
        theme: options.theme || "sakura",
        scene: options.scene || "sakura",
        parallax: options.parallax ?? 0.8,
        sway: options.sway ?? 0.85,
        bloom: options.bloom ?? 0.9,
        bass: 0
      };

      this.targetMouse = { x: 0.5, y: 0.5 };
      this.mouse = { x: 0.5, y: 0.5 };
      this.smoothRain = this.state.scene === "rain" ? 1 : 0;
      this.smoothStar = this.state.scene === "starfall" ? 1 : 0;
      this.smoothCyber = this.state.scene === "cyber" ? 1 : 0;

      this.resize = this.resize.bind(this);
      this.onPointerMove = this.onPointerMove.bind(this);
      this.render = this.render.bind(this);

      this.init();
    }

    init() {
      // Skip WebGL image texture on file:// to avoid SecurityError tainted canvas
      if (window.location.protocol === "file:") {
        return;
      }

      const gl = this.canvas.getContext("webgl", {
        alpha: false,
        antialias: false,
        powerPreference: "high-performance"
      });
      if (!gl) return;
      this.gl = gl;

      const vs = this.compile(gl.VERTEX_SHADER, VERT_SRC);
      const fs = this.compile(gl.FRAGMENT_SHADER, FRAG_SRC);
      if (!vs || !fs) return;

      const program = gl.createProgram();
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        console.warn("[WebGLWallpaper] Link failed:", gl.getProgramInfoLog(program));
        return;
      }
      this.program = program;
      gl.useProgram(program);

      // Fullscreen quad
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
        gl.STATIC_DRAW
      );
      const loc = gl.getAttribLocation(program, "a_pos");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

      // Uniform locations
      this.u = {
        tex: gl.getUniformLocation(program, "u_tex"),
        res: gl.getUniformLocation(program, "u_res"),
        texRes: gl.getUniformLocation(program, "u_texRes"),
        mouse: gl.getUniformLocation(program, "u_mouse"),
        time: gl.getUniformLocation(program, "u_time"),
        parallax: gl.getUniformLocation(program, "u_parallax"),
        sway: gl.getUniformLocation(program, "u_sway"),
        bloom: gl.getUniformLocation(program, "u_bloom"),
        bass: gl.getUniformLocation(program, "u_bass"),
        rainMode: gl.getUniformLocation(program, "u_rainMode"),
        starMode: gl.getUniformLocation(program, "u_starMode"),
        cyberMode: gl.getUniformLocation(program, "u_cyberMode"),
        tint: gl.getUniformLocation(program, "u_tint")
      };

      this.loadTexture(this.imageSrc);
      this.resize();
      window.addEventListener("resize", this.resize);
      window.addEventListener("pointermove", this.onPointerMove, { passive: true });
    }

    compile(type, src) {
      const gl = this.gl;
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        console.warn("[WebGLWallpaper] Shader error:", gl.getShaderInfoLog(sh));
        return null;
      }
      return sh;
    }

    loadTexture(src) {
      const gl = this.gl;
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        try {
          const tex = gl.createTexture();
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);

          this.texture = tex;
          this.texRes = [img.naturalWidth || 1920, img.naturalHeight || 1080];
          this.active = true;
          this.canvas.classList.add("webgl-ready");
          requestAnimationFrame(this.render);
        } catch (err) {
          console.warn("[WebGLWallpaper] Texture upload failed, falling back to CSS wallpaper:", err);
        }
      };
      img.src = src;
    }

    resize() {
      if (!this.gl) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = Math.floor(window.innerWidth * dpr);
      const h = Math.floor(window.innerHeight * dpr);
      this.canvas.width = w;
      this.canvas.height = h;
      this.canvas.style.width = `${window.innerWidth}px`;
      this.canvas.style.height = `${window.innerHeight}px`;
      this.gl.viewport(0, 0, w, h);
    }

    onPointerMove(e) {
      this.targetMouse.x = e.clientX / Math.max(1, window.innerWidth);
      this.targetMouse.y = e.clientY / Math.max(1, window.innerHeight);
    }

    setParams(patch) {
      Object.assign(this.state, patch);
    }

    render() {
      requestAnimationFrame(this.render);
      if (!this.active || !this.gl || !this.texture) return;

      const gl = this.gl;
      const t = (performance.now() - this.startTime) * 0.001;

      // Smoothly damp camera & mode transitions
      this.mouse.x += (this.targetMouse.x - this.mouse.x) * 0.06;
      this.mouse.y += (this.targetMouse.y - this.mouse.y) * 0.06;

      const targetRain = this.state.scene === "rain" ? 1 : 0;
      const targetStar = this.state.scene === "starfall" ? 1 : 0;
      const targetCyber = this.state.scene === "cyber" ? 1 : 0;
      this.smoothRain += (targetRain - this.smoothRain) * 0.06;
      this.smoothStar += (targetStar - this.smoothStar) * 0.06;
      this.smoothCyber += (targetCyber - this.smoothCyber) * 0.06;

      const tint = THEME_TINTS[this.state.theme] || THEME_TINTS.sakura;

      gl.useProgram(this.program);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, this.texture);
      gl.uniform1i(this.u.tex, 0);
      gl.uniform2f(this.u.res, this.canvas.width, this.canvas.height);
      gl.uniform2f(this.u.texRes, this.texRes[0], this.texRes[1]);
      gl.uniform2f(this.u.mouse, this.mouse.x, this.mouse.y);
      gl.uniform1f(this.u.time, t);
      gl.uniform1f(this.u.parallax, this.state.parallax);
      gl.uniform1f(this.u.sway, this.state.sway);
      gl.uniform1f(this.u.bloom, this.state.bloom);
      gl.uniform1f(this.u.bass, this.state.bass);
      gl.uniform1f(this.u.rainMode, this.smoothRain);
      gl.uniform1f(this.u.starMode, this.smoothStar);
      gl.uniform1f(this.u.cyberMode, this.smoothCyber);
      gl.uniform3f(this.u.tint, tint[0], tint[1], tint[2]);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }
  }

  window.WebGLWallpaperRenderer = WebGLWallpaperRenderer;
})();
