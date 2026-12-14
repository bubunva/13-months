/* ==========================================================================
   JN'S PINK TREE — COMPLETE INTERACTIVE ENGINE
   --------------------------------------------------------------------------
   Includes:
   1. Opening Intro Animation: Big JN Heart -> Shrinks & Goes Into the Tree
   2. 13 Personal Hand-Cut Glowing Paper Notes + Songs
   3. 5 Live Weather Modes: Pink Day, Dusk, Rainy, Windy, Starry Night
   4. Live Distant Animated Waterfall, Mist & Shimmering Stream
   5. Butterflies, Fireflies, Falling Petals, Stars, Raindrops & Swaying Grass
   6. Optional Soft Web-Audio Waterfall + Rain Ambience & Gentle Chimes
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. ALL 13 PERSONAL NOTES & SONGS
     ------------------------------------------------------------------------ */
  const NOTES = [
    {
      id: 1,
      title: "you make my days better",
      fact: "I don't think you realize how much you affect my mood, even on the most random days. Talking to you somehow makes everything feel a little better.",
      song: "Glue Song",
      artist: "beabadoobee",
      x: 10,
      y: 41,
      stringLen: 22,
      swayDeg: 3.1,
      swayDur: 4.9,
      swayDelay: -0.4
    },
    {
      id: 2,
      title: "things i love about you",
      fact: "I love how you are — your personality, your thoughts, your reactions, the way you talk, and how cute you are. I love that about you.",
      song: "Hold On, We're Going Home",
      artist: "Drake",
      x: 17,
      y: 27,
      stringLen: 26,
      swayDeg: 3.6,
      swayDur: 5.3,
      swayDelay: -1.6
    },
    {
      id: 3,
      title: "if you're feeling insecure",
      fact: "I wish you could see yourself from my perspective sometime. You spend so much time noticing things you don't like about yourself, but I see so many things worth appreciating.",
      song: "Just The Way You Are",
      artist: "Bruno Mars",
      x: 25,
      y: 40,
      stringLen: 28,
      swayDeg: 3.0,
      swayDur: 4.7,
      swayDelay: -2.5
    },
    {
      id: 4,
      title: "my favorite little things",
      fact: "I love your random messages, your voice, the way you get excited about things, how cute you are sometimes, and yeah, just everything about you.",
      song: "seasons",
      artist: "wave to earth",
      x: 28,
      y: 17,
      stringLen: 24,
      swayDeg: 3.8,
      swayDur: 5.5,
      swayDelay: -0.9
    },
    {
      id: 5,
      title: "a little reminder",
      fact: "You're genuinely so pretty, and I'm not just saying this just to make you happy. It's the little expressions, your smile, your eyes, and the way you look when you're being yourself.",
      song: "so american",
      artist: "Olivia Rodrigo",
      x: 36,
      y: 30,
      stringLen: 25,
      swayDeg: 3.4,
      swayDur: 4.8,
      swayDelay: -3.1
    },
    {
      id: 6,
      title: "i wish you were here",
      fact: "Sometimes I wish you were here and I could just be sitting next to you and do absolutely nothing — just be with you and spend time with you.",
      song: "Passionfruit",
      artist: "Drake",
      x: 42,
      y: 13,
      stringLen: 22,
      swayDeg: 3.2,
      swayDur: 5.1,
      swayDelay: -1.2
    },
    {
      id: 7,
      title: "you don't have to pretend with me",
      fact: "You don't always have to be happy, energetic, or in a good mood around me. You can have bad days, be quiet, overthink, or just not feel like talking.",
      song: "hope ur ok",
      artist: "Olivia Rodrigo",
      x: 50,
      y: 26,
      stringLen: 24,
      swayDeg: 3.3,
      swayDur: 4.9,
      swayDelay: -2.1
    },
    {
      id: 8,
      title: "things i want to do with you",
      fact: "I want to play games with you, watch movies, share music, talk to you, and just spend time with you in general.",
      song: "Pink + White",
      artist: "Frank Ocean",
      x: 58,
      y: 13,
      stringLen: 22,
      swayDeg: 3.4,
      swayDur: 5.2,
      swayDelay: -0.6
    },
    {
      id: 9,
      title: "your impact on me",
      fact: "It's crazy how someone can become such an important part of my life without even being physically around. You give me so many reasons to smile, and so many moments I'll always appreciate.",
      song: "blue",
      artist: "yung kai",
      x: 64,
      y: 30,
      stringLen: 25,
      swayDeg: 3.6,
      swayDur: 5.0,
      swayDelay: -1.8
    },
    {
      id: 10,
      title: "nobody is quite like you",
      fact: "I don't love you because you're exactly what I imagined someone would be. I love you because you are you.",
      song: "Lover",
      artist: "Taylor Swift",
      x: 72,
      y: 17,
      stringLen: 24,
      swayDeg: 3.7,
      swayDur: 4.8,
      swayDelay: -2.9
    },
    {
      id: 11,
      title: "read this when you're not okay",
      fact: "Even when we disagree or misunderstand each other, I don't want you to think that one bad moment defines everything between us.",
      song: "Sparks",
      artist: "Coldplay",
      x: 75,
      y: 40,
      stringLen: 28,
      swayDeg: 3.1,
      swayDur: 5.1,
      swayDelay: -0.8
    },
    {
      id: 12,
      title: "things i'm looking forward to",
      fact: "I'm looking forward to finally seeing you, spending actual time together, taking pictures, going places, and experiencing all the little things we've only talked about.",
      song: "Dandelions",
      artist: "Ruth B.",
      x: 83,
      y: 27,
      stringLen: 26,
      swayDeg: 3.8,
      swayDur: 5.4,
      swayDelay: -2.0
    },
    {
      id: 13,
      title: "why i chose you",
      fact: "If you ever wonder why I chose you, it's not one particular reason. It's everything — the way you make me feel, the way I enjoy talking to you, the person you are, and the fact that out of all the people I could have met, I'm so glad I met you. I hope I make you feel as appreciated as you deserve to be.",
      song: "Best Part",
      artist: "Daniel Caesar",
      special: true,
      x: 90,
      y: 41,
      stringLen: 22,
      swayDeg: 3.2,
      swayDur: 4.7,
      swayDelay: -1.3
    }
  ];

  const SECRET_HEART_MESSAGES = [
    "j + n, always.",
    "you mean so much more to me than you know.",
    "so glad i met you.",
    "i really love having you in my life.",
    "this whole little tree is for you."
  ];

  const STORAGE_KEYS = {
    opened: "jn_tree_opened_v2",
    weather: "jn_tree_weather_v2"
  };

  const VALID_WEATHERS = ["day", "dusk", "rain", "windy", "night"];

  /* ------------------------------------------------------------------------
     2. STATE & STORAGE HELPERS
     ------------------------------------------------------------------------ */
  const savedWeather = localStorage.getItem(STORAGE_KEYS.weather);

  const state = {
    openedIds: loadOpenedIds(),
    activeCardIndex: 0,
    isFlipped: false,
    weather: VALID_WEATHERS.includes(savedWeather) ? savedWeather : "day",
    soundOn: false,
    finaleShown: false,
    heartClickCount: 0,
    introStarted: false,
    mouseX: window.innerWidth * 0.5,
    mouseY: window.innerHeight * 0.5,
    mouseNormX: 0,
    mouseNormY: 0,
    parallaxX: 0,
    parallaxY: 0,
    wfConfig: { x: 0.522, topY: 0.365, bottomY: 0.528, widthScale: 1.0 }
  };

  function loadOpenedIds() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.opened);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (_) {
      return new Set();
    }
  }

  function saveOpenedIds() {
    try {
      localStorage.setItem(STORAGE_KEYS.opened, JSON.stringify([...state.openedIds]));
    } catch (_) {}
  }

  /* ------------------------------------------------------------------------
     3. DOM REFERENCES
     ------------------------------------------------------------------------ */
  const dom = {
    body: document.body,
    introOverlay: document.getElementById("intro-overlay"),
    introHeartWrap: document.getElementById("intro-heart-wrap"),
    bgParallax: document.getElementById("bg-parallax"),
    treeParallax: document.getElementById("tree-parallax"),
    bgImg: document.getElementById("scene-bg-img"),
    treeImg: document.getElementById("tree-img"),
    cardsLayer: document.getElementById("hanging-cards-layer"),
    jnHeartBtn: document.getElementById("jn-heart-hotspot"),
    heartToast: document.getElementById("heart-toast"),
    heartToastText: document.getElementById("heart-toast-text"),

    // Canvases
    starsCanvas: document.getElementById("stars-canvas"),
    wfCanvas: document.getElementById("waterfall-canvas"),
    farCanvas: document.getElementById("far-nature-canvas"),
    nearCanvas: document.getElementById("near-nature-canvas"),
    weatherCanvas: document.getElementById("weather-canvas"),
    grassCanvas: document.getElementById("grass-canvas"),
    fxCanvas: document.getElementById("fx-canvas"),

    // Bottom Bar
    progressLabel: document.getElementById("progress-label"),
    progressFill: document.getElementById("progress-bar-fill"),
    btnNextUnread: document.getElementById("btn-next-unread"),
    weatherButtons: Array.from(document.querySelectorAll(".weather-btn")),
    btnSound: document.getElementById("btn-sound"),
    btnShakePetals: document.getElementById("btn-shake-petals"),

    // Paper Flashcard Modal
    cardBackdrop: document.getElementById("card-modal-backdrop"),
    btnCloseCard: document.getElementById("btn-close-card-modal"),
    flipCardInner: document.getElementById("flip-card-inner"),
    frontNum: document.getElementById("front-card-number"),
    frontSpecialMark: document.getElementById("front-special-mark"),
    frontTitle: document.getElementById("modal-card-title"),
    frontHint: document.getElementById("front-card-hint"),
    backNum: document.getElementById("back-card-number"),
    backTitle: document.getElementById("back-card-title"),
    backFact: document.getElementById("back-fact-text"),
    backSongTitle: document.getElementById("back-song-title"),
    backSongArtist: document.getElementById("back-song-artist"),
    linkYoutube: document.getElementById("link-youtube"),
    linkSpotify: document.getElementById("link-spotify"),
    btnPlayChime: document.getElementById("btn-play-chime"),
    btnFlipBack: document.getElementById("btn-flip-back"),
    btnPrevCard: document.getElementById("btn-prev-card"),
    btnNextCard: document.getElementById("btn-next-card"),
    modalDots: document.getElementById("modal-dots-indicator"),

    // Finale Modal
    finaleBackdrop: document.getElementById("finale-modal-backdrop"),
    btnCloseFinale: document.getElementById("btn-close-finale"),
    btnFinalePetals: document.getElementById("btn-finale-petals"),
    btnFinaleDone: document.getElementById("btn-finale-done")
  };

  /* ------------------------------------------------------------------------
     4. SOFT WEB-AUDIO ENGINE (Waterfall Breeze + Rain Layer + Gentle Chimes)
     ------------------------------------------------------------------------ */
  class SoftAudioEngine {
    constructor() {
      this.ctx = null;
      this.waterfallGain = null;
      this.rainGain = null;
      this.waterfallSrc = null;
      this.rainSrc = null;
      this.isPlayingAmbient = false;
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      return this.ctx;
    }

    createPinkNoiseBuffer(ctx, seconds = 4) {
      const size = ctx.sampleRate * seconds;
      const buffer = ctx.createBuffer(1, size, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < size; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + w * 0.0555179;
        b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.96900 * b2 + w * 0.1538520;
        b3 = 0.86650 * b3 + w * 0.3104856;
        b4 = 0.55000 * b4 + w * 0.5329522;
        b5 = -0.7616 * b5 - w * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.045;
        b6 = w * 0.115926;
      }
      return buffer;
    }

    toggleAmbient() {
      const ctx = this.ensureContext();
      if (!ctx) return false;

      if (this.isPlayingAmbient) {
        const now = ctx.currentTime;
        if (this.waterfallGain) {
          this.waterfallGain.gain.cancelScheduledValues(now);
          this.waterfallGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
        }
        if (this.rainGain) {
          this.rainGain.gain.cancelScheduledValues(now);
          this.rainGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
        }
        setTimeout(() => {
          [this.waterfallSrc, this.rainSrc].forEach((node) => {
            if (node) {
              try { node.stop(); } catch (_) {}
              node.disconnect();
            }
          });
          this.waterfallSrc = null;
          this.rainSrc = null;
        }, 500);
        this.isPlayingAmbient = false;
        return false;
      }

      const noiseBuf = this.createPinkNoiseBuffer(ctx, 4);
      const now = ctx.currentTime;

      // Distant waterfall gentle roar
      const wfSrc = ctx.createBufferSource();
      wfSrc.buffer = noiseBuf;
      wfSrc.loop = true;

      const wfFilter = ctx.createBiquadFilter();
      wfFilter.type = "bandpass";
      wfFilter.frequency.value = 520;
      wfFilter.Q.value = 0.65;

      const wfGain = ctx.createGain();
      wfGain.gain.setValueAtTime(0.0001, now);
      wfGain.gain.exponentialRampToValueAtTime(0.24, now + 1.0);

      wfSrc.connect(wfFilter);
      wfFilter.connect(wfGain);
      wfGain.connect(ctx.destination);
      wfSrc.start();

      // Soft rainfall layer (fades up automatically when Rainy weather is active)
      const rSrc = ctx.createBufferSource();
      rSrc.buffer = noiseBuf;
      rSrc.loop = true;

      const rFilter = ctx.createBiquadFilter();
      rFilter.type = "highpass";
      rFilter.frequency.value = 1150;

      const rGain = ctx.createGain();
      rGain.gain.setValueAtTime(0.0001, now);
      if (state.weather === "rain") {
        rGain.gain.exponentialRampToValueAtTime(0.22, now + 1.0);
      }

      rSrc.connect(rFilter);
      rFilter.connect(rGain);
      rGain.connect(ctx.destination);
      rSrc.start();

      this.waterfallSrc = wfSrc;
      this.waterfallGain = wfGain;
      this.rainSrc = rSrc;
      this.rainGain = rGain;
      this.isPlayingAmbient = true;
      this.playMelody("welcome");
      return true;
    }

    syncWeatherAudio() {
      if (!this.isPlayingAmbient || !this.ctx || !this.rainGain) return;
      const now = this.ctx.currentTime;
      const target = state.weather === "rain" ? 0.24 : 0.0001;
      this.rainGain.gain.cancelScheduledValues(now);
      this.rainGain.gain.setValueAtTime(Math.max(0.0001, this.rainGain.gain.value), now);
      this.rainGain.gain.exponentialRampToValueAtTime(target, now + 0.8);
    }

    playMelody(kind = "flip", cardIndex = 0) {
      const ctx = this.ensureContext();
      if (!ctx) return;

      const scales = [
        [523.25, 659.25, 783.99, 1046.5],
        [587.33, 739.99, 880.0, 1174.66],
        [493.88, 659.25, 783.99, 987.77],
        [523.25, 587.33, 783.99, 880.0]
      ];

      let notes;
      if (kind === "heart") {
        notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
      } else if (kind === "finale") {
        notes = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
      } else if (kind === "welcome") {
        notes = [523.25, 659.25, 783.99];
      } else {
        notes = scales[cardIndex % scales.length];
      }

      const now = ctx.currentTime;
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const overtone = ctx.createOscillator();
        const env = ctx.createGain();
        const overtoneGain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.11);

        overtone.type = "triangle";
        overtone.frequency.setValueAtTime(freq * 2, now + idx * 0.11);
        overtoneGain.gain.value = 0.1;

        env.gain.setValueAtTime(0.0001, now + idx * 0.11);
        env.gain.linearRampToValueAtTime(0.075, now + idx * 0.11 + 0.025);
        env.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.11 + 1.15);

        osc.connect(env);
        overtone.connect(overtoneGain);
        overtoneGain.connect(env);
        env.connect(ctx.destination);

        osc.start(now + idx * 0.11);
        overtone.start(now + idx * 0.11);
        osc.stop(now + idx * 0.11 + 1.2);
        overtone.stop(now + idx * 0.11 + 1.2);
      });
    }
  }

  const audioEngine = new SoftAudioEngine();

  /* ------------------------------------------------------------------------
     5. TWINKLING STARS & SHOOTING STARS ENGINE (Night & Dusk)
     ------------------------------------------------------------------------ */
  class StarsEngine {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.w = 1;
      this.h = 1;
      this.dpr = 1;
      this.stars = [];
      this.shooter = null;
      this.nextShooter = 3.5;
      this.visibility = 0;
    }

    resize() {
      const rect = this.canvas.parentElement.getBoundingClientRect();
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = Math.max(1, rect.width);
      this.h = Math.max(1, rect.height);
      this.canvas.width = Math.round(this.w * this.dpr);
      this.canvas.height = Math.round(this.h * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

      this.stars = Array.from({ length: 115 }, () => ({
        x: Math.random() * this.w,
        y: Math.random() * this.h * 0.44,
        r: 0.7 + Math.random() * 1.6,
        phase: Math.random() * Math.PI * 2,
        speed: 1.0 + Math.random() * 2.4,
        tint: Math.random() < 0.35 ? "255, 224, 240" : "255, 250, 242"
      }));
    }

    updateAndDraw(dt, time) {
      const targetVis = state.weather === "night" ? 1 : state.weather === "dusk" ? 0.34 : 0;
      this.visibility += (targetVis - this.visibility) * Math.min(1, dt * 2.2);

      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.w, this.h);
      if (this.visibility < 0.01) return;

      for (const s of this.stars) {
        const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(time * s.speed + s.phase));
        const a = twinkle * this.visibility * 0.9;
        ctx.fillStyle = `rgba(${s.tint}, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Occasional gentle shooting star in Starry Night mode
      if (state.weather === "night") {
        this.nextShooter -= dt;
        if (!this.shooter && this.nextShooter <= 0) {
          this.shooter = {
            x: this.w * (0.12 + Math.random() * 0.6),
            y: this.h * (0.06 + Math.random() * 0.2),
            vx: 320 + Math.random() * 180,
            vy: 95 + Math.random() * 65,
            life: 0,
            maxLife: 0.75
          };
          this.nextShooter = 5 + Math.random() * 7;
        }
      }

      if (this.shooter) {
        const sh = this.shooter;
        sh.life += dt;
        sh.x += sh.vx * dt;
        sh.y += sh.vy * dt;
        const env = Math.sin((sh.life / sh.maxLife) * Math.PI) * this.visibility;
        if (sh.life >= sh.maxLife) {
          this.shooter = null;
        } else {
          const grad = ctx.createLinearGradient(sh.x, sh.y, sh.x - sh.vx * 0.16, sh.y - sh.vy * 0.16);
          grad.addColorStop(0, `rgba(255, 244, 250, ${(env * 0.92).toFixed(3)})`);
          grad.addColorStop(1, "rgba(255, 224, 240, 0)");
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(sh.x, sh.y);
          ctx.lineTo(sh.x - sh.vx * 0.16, sh.y - sh.vy * 0.16);
          ctx.stroke();
        }
      }
    }
  }

  /* ------------------------------------------------------------------------
     6. LIVE DISTANT WATERFALL, MIST & SHIMMERING STREAM ENGINE
     ------------------------------------------------------------------------ */
  class WaterfallEngine {
    constructor(canvas, bgImg) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.bgImg = bgImg;
      this.w = 1;
      this.h = 1;
      this.dpr = 1;

      this.strands = [];
      this.droplets = [];
      this.mists = [];
      this.ripples = [];
      this.initParticles();
    }

    initParticles() {
      this.strands = Array.from({ length: 16 }, (_, i) => ({
        offset: (i / 15 - 0.5) * 1.45,
        phase: Math.random() * Math.PI * 2,
        speed: 0.9 + Math.random() * 0.75,
        width: 0.7 + Math.random() * 1.35,
        alpha: 0.22 + Math.random() * 0.34
      }));
      this.droplets = Array.from({ length: 92 }, () => this.spawnDroplet(true));
      this.mists = Array.from({ length: 24 }, () => this.spawnMist(true));
      this.ripples = Array.from({ length: 22 }, (_, i) => ({
        t: i / 22,
        speed: 0.055 + Math.random() * 0.04,
        phase: Math.random() * Math.PI * 2
      }));
    }

    spawnDroplet(randomStart = false) {
      return {
        t: randomStart ? Math.random() : Math.random() * 0.06,
        vx: (Math.random() - 0.5) * 0.32,
        speed: 0.34 + Math.random() * 0.42,
        spread: (Math.random() - 0.5) * 0.95,
        size: 1.0 + Math.random() * 2.1,
        len: 6 + Math.random() * 16,
        alpha: 0.32 + Math.random() * 0.48
      };
    }

    spawnMist(randomLife = false) {
      return {
        life: randomLife ? Math.random() : 0,
        speed: 0.14 + Math.random() * 0.16,
        ox: (Math.random() - 0.5) * 2.4,
        driftX: (Math.random() - 0.45) * 1.4,
        rise: 0.5 + Math.random() * 0.9,
        radius: 14 + Math.random() * 28,
        alpha: 0.12 + Math.random() * 0.16
      };
    }

    resize() {
      const rect = this.canvas.parentElement.getBoundingClientRect();
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = Math.max(1, rect.width);
      this.h = Math.max(1, rect.height);
      this.canvas.width = Math.round(this.w * this.dpr);
      this.canvas.height = Math.round(this.h * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    uvToScreen(u, v) {
      const natW = this.bgImg.naturalWidth || 1920;
      const natH = this.bgImg.naturalHeight || 1080;
      const scale = Math.max(this.w / natW, this.h / natH);
      const drawW = natW * scale;
      const drawH = natH * scale;
      const offsetX = (this.w - drawW) * 0.5;
      const offsetY = (this.h - drawH) * 0.5;
      return {
        x: offsetX + u * drawW,
        y: offsetY + v * drawH
      };
    }

    updateAndDraw(dt, time) {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.w, this.h);

      const cfg = state.wfConfig;
      const topPt = this.uvToScreen(cfg.x, cfg.topY);
      const botPt = this.uvToScreen(cfg.x, cfg.bottomY);
      const fallH = Math.max(24, botPt.y - topPt.y);
      const baseHalfW = Math.max(4.5, fallH * 0.048 * cfg.widthScale);

      const tintMap = {
        day: "255, 248, 252",
        windy: "255, 248, 252",
        dusk: "255, 218, 234",
        rain: "226, 224, 240",
        night: "198, 192, 224"
      };
      const tint = tintMap[state.weather] || "255, 248, 252";
      const flowSpeedMult = state.weather === "rain" ? 1.28 : 1.0;

      ctx.save();

      const colGrad = ctx.createLinearGradient(topPt.x, topPt.y, botPt.x, botPt.y);
      colGrad.addColorStop(0, `rgba(${tint}, 0.54)`);
      colGrad.addColorStop(0.5, `rgba(${tint}, 0.38)`);
      colGrad.addColorStop(0.88, `rgba(${tint}, 0.48)`);
      colGrad.addColorStop(1, `rgba(${tint}, 0.05)`);

      ctx.beginPath();
      ctx.moveTo(topPt.x - baseHalfW * 0.58, topPt.y);
      ctx.lineTo(topPt.x + baseHalfW * 0.58, topPt.y);
      ctx.quadraticCurveTo(topPt.x + baseHalfW * 1.15, topPt.y + fallH * 0.55, botPt.x + baseHalfW * 1.55, botPt.y);
      ctx.lineTo(botPt.x - baseHalfW * 1.55, botPt.y);
      ctx.quadraticCurveTo(topPt.x - baseHalfW * 1.15, topPt.y + fallH * 0.55, topPt.x - baseHalfW * 0.58, topPt.y);
      ctx.closePath();
      ctx.fillStyle = colGrad;
      ctx.fill();

      ctx.lineCap = "round";
      for (const s of this.strands) {
        const steps = 16;
        ctx.beginPath();
        for (let k = 0; k <= steps; k++) {
          const frac = k / steps;
          const spreadFactor = 0.5 + frac * 0.95;
          const wobble = Math.sin(frac * 11 - time * 5.2 * s.speed * flowSpeedMult + s.phase) * baseHalfW * 0.22 * frac;
          const sx = topPt.x + s.offset * baseHalfW * spreadFactor + wobble;
          const sy = topPt.y + frac * fallH;
          if (k === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        const shimmer = 0.68 + 0.32 * Math.sin(time * 4.5 * s.speed + s.phase);
        ctx.strokeStyle = `rgba(${tint}, ${(s.alpha * shimmer).toFixed(3)})`;
        ctx.lineWidth = s.width * (0.75 + cfg.widthScale * 0.3);
        ctx.stroke();
      }

      for (const d of this.droplets) {
        d.t += dt * d.speed * flowSpeedMult * (0.55 + d.t * 1.55);
        if (d.t >= 1) Object.assign(d, this.spawnDroplet(false));
        const frac = d.t;
        const spreadW = baseHalfW * (0.55 + frac * 1.15);
        const dx = topPt.x + d.spread * spreadW + Math.sin(frac * 8 + d.vx * 10) * 1.8;
        const dy = topPt.y + frac * fallH;
        const streakLen = d.len * (0.45 + frac * 0.95) * (fallH / 165);
        const fade = Math.sin(frac * Math.PI);

        ctx.strokeStyle = `rgba(${tint}, ${(d.alpha * fade).toFixed(3)})`;
        ctx.lineWidth = d.size * (0.7 + frac * 0.45);
        ctx.beginPath();
        ctx.moveTo(dx, Math.max(topPt.y, dy - streakLen));
        ctx.lineTo(dx + d.vx * 2.2, dy);
        ctx.stroke();
      }

      for (const m of this.mists) {
        m.life += dt * m.speed;
        if (m.life >= 1) Object.assign(m, this.spawnMist(false));
        const env = Math.sin(m.life * Math.PI);
        const mx = botPt.x + (m.ox + m.driftX * m.life) * baseHalfW * 1.9;
        const my = botPt.y + 4 - m.life * fallH * 0.22 * m.rise;
        const rad = (m.radius * (0.65 + m.life * 0.95)) * (fallH / 165);

        const g = ctx.createRadialGradient(mx, my, 0, mx, my, rad);
        g.addColorStop(0, `rgba(${tint}, ${(m.alpha * env).toFixed(3)})`);
        g.addColorStop(0.55, `rgba(${tint}, ${(m.alpha * env * 0.4).toFixed(3)})`);
        g.addColorStop(1, `rgba(${tint}, 0)`);

        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(mx, my, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const r of this.ripples) {
        r.t += dt * r.speed * flowSpeedMult;
        if (r.t > 1) r.t -= 1;
        const sv = cfg.bottomY + r.t * 0.095;
        const su = cfg.x - 0.002 - 0.028 * Math.sin(r.t * 3.1) - 0.024 * r.t;
        const pt = this.uvToScreen(su, sv);
        const sw = Math.max(5, (8 + r.t * 24) * cfg.widthScale);
        const env = Math.sin(r.t * Math.PI) * (0.55 + 0.45 * Math.sin(time * 5 + r.phase));
        ctx.strokeStyle = `rgba(${tint}, ${(0.42 * env).toFixed(3)})`;
        ctx.lineWidth = 1.2 + r.t * 1.1;
        ctx.beginPath();
        ctx.moveTo(pt.x - sw * 0.5, pt.y);
        ctx.lineTo(pt.x + sw * 0.5, pt.y);
        ctx.stroke();
      }

      ctx.restore();
    }
  }

  /* ------------------------------------------------------------------------
     7. NATURE ENGINE: BUTTERFLIES, GLOWING FIREFLIES & FALLING PETALS
     ------------------------------------------------------------------------ */
  class NatureEngine {
    constructor(farCanvas, nearCanvas) {
      this.farCanvas = farCanvas;
      this.nearCanvas = nearCanvas;
      this.farCtx = farCanvas.getContext("2d");
      this.nearCtx = nearCanvas.getContext("2d");
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      this.dpr = 1;

      this.butterflies = [];
      this.fireflies = [];
      this.petals = [];
      this.windPhase = 0;
      this.butterflyOpacity = 1;

      this.initEntities();
    }

    initEntities() {
      const butterflyPalettes = [
        { outer: "#ff9cc4", inner: "#ffdbe9", tip: "#c4457c", accent: "#fff7fa" },
        { outer: "#ffb8a8", inner: "#ffe8e0", tip: "#c96256", accent: "#fff9f5" },
        { outer: "#d7a8ff", inner: "#f1e0ff", tip: "#804fb8", accent: "#ffffff" },
        { outer: "#ffe19c", inner: "#fff6da", tip: "#bd8636", accent: "#ffffff" },
        { outer: "#ffc4e0", inner: "#fff2f8", tip: "#d95794", accent: "#ffe69e" }
      ];

      this.butterflies = Array.from({ length: 13 }, (_, i) => ({
        x: Math.random() * this.w,
        y: this.h * (0.16 + Math.random() * 0.66),
        vx: (Math.random() - 0.5) * 48,
        vy: (Math.random() - 0.5) * 28,
        tx: Math.random() * this.w,
        ty: this.h * (0.18 + Math.random() * 0.62),
        retargetTimer: 1.5 + Math.random() * 4.5,
        wingPhase: Math.random() * Math.PI * 2,
        wingSpeed: 9.5 + Math.random() * 4.5,
        size: 8.5 + Math.random() * 5.8,
        pal: butterflyPalettes[i % butterflyPalettes.length],
        near: i % 3 !== 0,
        heading: 0
      }));

      this.fireflies = Array.from({ length: 64 }, (_, i) => ({
        x: Math.random() * this.w,
        y: this.h * (0.12 + Math.random() * 0.84),
        baseX: Math.random() * this.w,
        baseY: this.h * (0.12 + Math.random() * 0.84),
        orbitX: 24 + Math.random() * 68,
        orbitY: 16 + Math.random() * 46,
        speedX: 0.22 + Math.random() * 0.42,
        speedY: 0.28 + Math.random() * 0.48,
        phaseX: Math.random() * Math.PI * 2,
        phaseY: Math.random() * Math.PI * 2,
        blinkPhase: Math.random() * Math.PI * 2,
        blinkSpeed: 1.1 + Math.random() * 1.9,
        radius: 1.8 + Math.random() * 2.4,
        warmPink: i % 3 === 0,
        near: i % 2 === 0
      }));

      this.petals = Array.from({ length: 62 }, (_, i) => this.createPetal(true, i % 2 === 0));
    }

    createPetal(randomY = false, near = true, burstOrigin = null) {
      const colors = ["#ffb3cf", "#ffcce0", "#ff9ac0", "#ffe4ef", "#f8a5c4"];
      const isWindy = state.weather === "windy";
      const x = burstOrigin
        ? burstOrigin.x + (Math.random() - 0.5) * 180
        : (isWindy ? -30 + Math.random() * (this.w * 0.9) : this.w * (0.04 + Math.random() * 0.92));
      const y = burstOrigin
        ? burstOrigin.y + (Math.random() - 0.5) * 90
        : (randomY ? Math.random() * this.h : -20 - Math.random() * 60);

      return {
        x,
        y,
        vx: burstOrigin ? (Math.random() - 0.5) * 65 : 12 + Math.random() * 24,
        vy: burstOrigin ? 18 + Math.random() * 44 : 20 + Math.random() * 34,
        size: (near ? 5.5 : 3.8) + Math.random() * 4.4,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 2.8,
        swayPhase: Math.random() * Math.PI * 2,
        swayFreq: 1.3 + Math.random() * 1.4,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: (near ? 0.72 : 0.48) + Math.random() * 0.22,
        near,
        temporary: Boolean(burstOrigin)
      };
    }

    burstPetals(count = 36, origin = null) {
      const center = origin || { x: this.w * 0.5, y: this.h * 0.32 };
      for (let i = 0; i < count; i++) {
        this.petals.push(this.createPetal(false, true, center));
      }
      if (this.petals.length > 170) {
        this.petals.splice(62, this.petals.length - 170);
      }
    }

    resize() {
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      for (const c of [this.farCanvas, this.nearCanvas]) {
        c.width = Math.round(this.w * this.dpr);
        c.height = Math.round(this.h * this.dpr);
      }
      this.farCtx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.nearCtx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

      for (const f of this.fireflies) {
        f.baseX = Math.min(this.w - 20, Math.max(20, f.baseX));
        f.baseY = Math.min(this.h - 20, Math.max(20, f.baseY));
      }
    }

    drawButterfly(ctx, b, globalAlpha) {
      const flap = Math.cos(b.wingPhase);
      const wingScaleX = 0.22 + 0.78 * Math.abs(flap);
      const s = b.size;

      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.heading + Math.PI * 0.5);
      ctx.globalAlpha = 0.92 * globalAlpha;

      for (const side of [-1, 1]) {
        ctx.save();
        ctx.scale(side * wingScaleX, 1);

        ctx.beginPath();
        ctx.moveTo(0, -s * 0.1);
        ctx.bezierCurveTo(s * 0.65, -s * 1.15, s * 1.55, -s * 0.82, s * 1.25, s * 0.05);
        ctx.bezierCurveTo(s * 0.95, s * 0.32, s * 0.35, s * 0.22, 0, s * 0.08);
        ctx.closePath();

        const g1 = ctx.createLinearGradient(0, -s * 0.8, s * 1.3, s * 0.15);
        g1.addColorStop(0, b.pal.inner);
        g1.addColorStop(0.7, b.pal.outer);
        g1.addColorStop(1, b.pal.tip);
        ctx.fillStyle = g1;
        ctx.fill();

        ctx.fillStyle = b.pal.accent;
        ctx.globalAlpha = 0.7 * globalAlpha;
        ctx.beginPath();
        ctx.ellipse(s * 0.76, -s * 0.36, s * 0.2, s * 0.12, -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.92 * globalAlpha;

        ctx.beginPath();
        ctx.moveTo(0, s * 0.06);
        ctx.bezierCurveTo(s * 0.65, s * 0.08, s * 1.12, s * 0.65, s * 0.65, s * 1.02);
        ctx.bezierCurveTo(s * 0.28, s * 1.16, s * 0.08, s * 0.65, 0, s * 0.25);
        ctx.closePath();
        ctx.fillStyle = b.pal.outer;
        ctx.fill();

        ctx.restore();
      }

      ctx.fillStyle = "#5a2b40";
      ctx.beginPath();
      ctx.ellipse(0, s * 0.08, s * 0.11, s * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#6c3750";
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(-1, -s * 0.28);
      ctx.quadraticCurveTo(-s * 0.22, -s * 0.62, -s * 0.34, -s * 0.68);
      ctx.moveTo(1, -s * 0.28);
      ctx.quadraticCurveTo(s * 0.22, -s * 0.62, s * 0.34, -s * 0.68);
      ctx.stroke();

      ctx.restore();
    }

    drawFirefly(ctx, f, time) {
      const pulse = 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(time * f.blinkSpeed + f.blinkPhase), 1.8);
      const boostMap = { day: 0.85, windy: 0.75, rain: 0.95, dusk: 1.45, night: 1.75 };
      const boost = boostMap[state.weather] || 1;
      const alpha = Math.min(1, pulse * boost);
      const haloR = f.radius * (state.weather === "night" ? 8.0 : state.weather === "dusk" ? 6.6 : 4.8);

      const coreCol = f.warmPink ? "255, 224, 240" : "255, 248, 206";
      const glowCol = f.warmPink ? "255, 146, 204" : "255, 218, 126";

      const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, haloR);
      grad.addColorStop(0, `rgba(${coreCol}, ${(alpha * 0.95).toFixed(3)})`);
      grad.addColorStop(0.28, `rgba(${glowCol}, ${(alpha * 0.52).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${glowCol}, 0)`);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(f.x, f.y, haloR, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(255, 255, 250, ${(alpha * 0.96).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.radius * 0.55, 0, Math.PI * 2);
      ctx.fill();
    }

    drawPetal(ctx, p, time) {
      const flip = 0.45 + 0.55 * Math.abs(Math.sin(time * p.swayFreq + p.swayPhase));
      const s = p.size;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(1, flip);
      ctx.globalAlpha = p.alpha * (state.weather === "night" ? 0.65 : 1);

      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 0.72, -s * 0.85, s * 0.88, s * 0.15, 0, s * 0.92);
      ctx.bezierCurveTo(-s * 0.88, s * 0.15, -s * 0.72, -s * 0.85, 0, -s);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "rgba(255, 255, 255, 0.34)";
      ctx.beginPath();
      ctx.ellipse(-s * 0.14, -s * 0.15, s * 0.18, s * 0.42, 0.25, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    updateAndDraw(dt, time) {
      this.farCtx.clearRect(0, 0, this.w, this.h);
      this.nearCtx.clearRect(0, 0, this.w, this.h);

      const isWindy = state.weather === "windy";
      const isRain = state.weather === "rain";
      const isNight = state.weather === "night";

      // Extra lively swirling petals during Windy weather
      if (isWindy && this.petals.length < 110 && Math.random() < 0.38) {
        this.petals.push(this.createPetal(false, Math.random() > 0.4));
      }

      this.windPhase += dt * (isWindy ? 1.5 : 0.65);
      const baseWind = isWindy ? 115 : isRain ? 28 : 12;
      const windGust = baseWind + Math.sin(this.windPhase) * (isWindy ? 52 : 14) + Math.cos(this.windPhase * 2.1) * (isWindy ? 22 : 6);

      // 1. Falling Cherry Petals
      for (let i = this.petals.length - 1; i >= 0; i--) {
        const p = this.petals[i];
        p.x += (p.vx + windGust + Math.sin(time * p.swayFreq + p.swayPhase) * 22) * dt;
        p.y += p.vy * (isWindy ? 1.15 : 1) * dt;
        p.rot += p.rotSpeed * (isWindy ? 1.9 : 1) * dt;

        if (p.y > this.h + 28 || p.x > this.w + 70 || p.x < -70) {
          if (p.temporary || (!isWindy && this.petals.length > 62)) {
            this.petals.splice(i, 1);
            continue;
          }
          Object.assign(p, this.createPetal(false, p.near));
        }
        this.drawPetal(p.near ? this.nearCtx : this.farCtx, p, time);
      }

      // 2. Glowing Fireflies
      const activeFireflies = isNight || state.weather === "dusk" ? this.fireflies.length : 46;
      for (let i = 0; i < activeFireflies; i++) {
        const f = this.fireflies[i];
        f.x = f.baseX + Math.sin(time * f.speedX + f.phaseX) * f.orbitX;
        f.y = f.baseY + Math.cos(time * f.speedY + f.phaseY) * f.orbitY;
        this.drawFirefly(f.near ? this.nearCtx : this.farCtx, f, time);
      }

      // 3. Fluttering Butterflies (softly fade away in Rain or Night)
      const targetBf = isRain ? 0.12 : isNight ? 0.22 : 1.0;
      this.butterflyOpacity += (targetBf - this.butterflyOpacity) * Math.min(1, dt * 2.4);

      if (this.butterflyOpacity > 0.04) {
        for (const b of this.butterflies) {
          b.retargetTimer -= dt;
          const dxT = b.tx - b.x;
          const dyT = b.ty - b.y;
          const distT = Math.hypot(dxT, dyT);

          if (b.retargetTimer <= 0 || distT < 28) {
            b.tx = this.w * (0.08 + Math.random() * 0.84);
            b.ty = this.h * (0.14 + Math.random() * 0.68);
            b.retargetTimer = 2.6 + Math.random() * 4.4;
          }

          const desiredVx = (dxT / (distT + 1)) * 58 + (isWindy ? 26 : 0);
          const desiredVy = (dyT / (distT + 1)) * 42 + Math.sin(time * 3.8 + b.wingPhase * 0.2) * 18;
          b.vx += (desiredVx - b.vx) * Math.min(1, dt * 1.45);
          b.vy += (desiredVy - b.vy) * Math.min(1, dt * 1.45);

          const mdx = b.x - state.mouseX;
          const mdy = b.y - state.mouseY;
          const mDist = Math.hypot(mdx, mdy);
          if (mDist < 95 && mDist > 1) {
            const push = (1 - mDist / 95) * 140;
            b.vx += (mdx / mDist) * push * dt * 5;
            b.vy += (mdy / mDist) * push * dt * 5;
          }

          const spd = Math.hypot(b.vx, b.vy);
          if (spd > 138) {
            b.vx = (b.vx / spd) * 138;
            b.vy = (b.vy / spd) * 138;
          }

          b.x += b.vx * dt;
          b.y += b.vy * dt;

          if (b.x < 18) b.vx = Math.abs(b.vx);
          if (b.x > this.w - 18) b.vx = -Math.abs(b.vx);
          if (b.y < 36) b.vy = Math.abs(b.vy);
          if (b.y > this.h - 48) b.vy = -Math.abs(b.vy);

          const targetHeading = Math.atan2(b.vy, b.vx);
          let diff = targetHeading - b.heading;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          b.heading += diff * Math.min(1, dt * 6);
          b.wingPhase += dt * (b.wingSpeed + spd * 0.06);

          this.drawButterfly(b.near ? this.nearCtx : this.farCtx, b, this.butterflyOpacity);
        }
      }
    }
  }

  /* ------------------------------------------------------------------------
     8. WEATHER FX ENGINE: RAINFALL STREAKS, SPLASH RIPPLES & WIND STREAKS
     ------------------------------------------------------------------------ */
  class WeatherFxEngine {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      this.dpr = 1;
      this.rainAlpha = 0;
      this.windAlpha = 0;
      this.drops = [];
      this.splashes = [];
      this.windLines = [];
      this.init();
    }

    init() {
      this.drops = Array.from({ length: 185 }, () => ({
        x: Math.random() * this.w * 1.2 - this.w * 0.1,
        y: Math.random() * this.h,
        len: 14 + Math.random() * 22,
        speed: 620 + Math.random() * 340,
        alpha: 0.18 + Math.random() * 0.34,
        width: 0.8 + Math.random() * 0.9
      }));

      this.splashes = Array.from({ length: 28 }, () => ({
        x: Math.random() * this.w,
        y: this.h * (0.74 + Math.random() * 0.24),
        life: Math.random(),
        speed: 1.4 + Math.random() * 1.2,
        maxR: 6 + Math.random() * 9
      }));

      this.windLines = Array.from({ length: 12 }, () => ({
        x: Math.random() * this.w,
        y: this.h * (0.12 + Math.random() * 0.72),
        len: 90 + Math.random() * 150,
        speed: 260 + Math.random() * 180,
        alpha: 0.12 + Math.random() * 0.16,
        phase: Math.random() * Math.PI * 2
      }));
    }

    resize() {
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      this.canvas.width = Math.round(this.w * this.dpr);
      this.canvas.height = Math.round(this.h * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    updateAndDraw(dt, time) {
      const targetRain = state.weather === "rain" ? 1 : 0;
      const targetWind = state.weather === "windy" ? 1 : 0;
      this.rainAlpha += (targetRain - this.rainAlpha) * Math.min(1, dt * 3.0);
      this.windAlpha += (targetWind - this.windAlpha) * Math.min(1, dt * 3.0);

      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.w, this.h);

      // 1. Live Falling Raindrops + Meadow Splash Ripples
      if (this.rainAlpha > 0.01) {
        ctx.save();
        ctx.lineCap = "round";
        const slant = -0.18;

        for (const d of this.drops) {
          d.y += d.speed * dt;
          d.x += d.speed * slant * dt;
          if (d.y > this.h + 25) {
            d.y = -25 - Math.random() * 60;
            d.x = Math.random() * this.w * 1.25;
          }
          ctx.strokeStyle = `rgba(232, 236, 250, ${(d.alpha * this.rainAlpha).toFixed(3)})`;
          ctx.lineWidth = d.width;
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x + d.len * slant, d.y + d.len);
          ctx.stroke();
        }

        // Subtle oval splash rings along the lower grassy meadow
        for (const sp of this.splashes) {
          sp.life += dt * sp.speed;
          if (sp.life >= 1) {
            sp.life = 0;
            sp.x = Math.random() * this.w;
            sp.y = this.h * (0.74 + Math.random() * 0.24);
          }
          const env = (1 - sp.life) * this.rainAlpha * 0.34;
          const rx = sp.maxR * sp.life;
          const ry = rx * 0.34;
          ctx.strokeStyle = `rgba(238, 240, 252, ${env.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.ellipse(sp.x, sp.y, rx, ry, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 2. Soft Breezy Wind Ribbons during Windy Weather
      if (this.windAlpha > 0.01) {
        ctx.save();
        ctx.lineCap = "round";
        for (const wl of this.windLines) {
          wl.x += wl.speed * dt;
          if (wl.x - wl.len > this.w + 40) {
            wl.x = -60 - Math.random() * 140;
            wl.y = this.h * (0.12 + Math.random() * 0.72);
          }
          const grad = ctx.createLinearGradient(wl.x - wl.len, wl.y, wl.x, wl.y);
          grad.addColorStop(0, "rgba(255, 242, 248, 0)");
          grad.addColorStop(0.5, `rgba(255, 242, 248, ${(wl.alpha * this.windAlpha).toFixed(3)})`);
          grad.addColorStop(1, "rgba(255, 242, 248, 0)");

          const curve = Math.sin(time * 2.4 + wl.phase) * 14;
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(wl.x - wl.len, wl.y + curve * 0.4);
          ctx.quadraticCurveTo(wl.x - wl.len * 0.5, wl.y - curve, wl.x, wl.y);
          ctx.stroke();
        }
        ctx.restore();
      }
    }
  }

  /* ------------------------------------------------------------------------
     9. SWAYING FOREGROUND GRASS & WILDFLOWERS ENGINE
     ------------------------------------------------------------------------ */
  class GrassEngine {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      this.dpr = 1;
      this.blades = [];
      this.flowers = [];
      this.rebuild();
    }

    resize() {
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      this.canvas.width = Math.round(this.w * this.dpr);
      this.canvas.height = Math.round(this.h * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.rebuild();
    }

    rebuild() {
      const count = Math.min(260, Math.max(120, Math.floor(this.w / 6.5)));
      const greens = ["#3d6e35", "#4c8040", "#5f944c", "#74a85a", "#315c2c"];
      const flowerColors = ["#ffb5d0", "#ffd7e6", "#fff8fa", "#ffe59e", "#dec4f8"];

      this.blades = Array.from({ length: count }, (_, i) => {
        const x = (i / count) * this.w + (Math.random() - 0.5) * 14;
        const edgeBoost = 0.72 + 0.58 * Math.abs(x / this.w - 0.5) * 2;
        return {
          x,
          baseY: this.h + 6,
          height: (26 + Math.random() * 52) * edgeBoost,
          width: 2.0 + Math.random() * 2.3,
          lean: (Math.random() - 0.5) * 16,
          phase: Math.random() * Math.PI * 2,
          speed: 1.1 + Math.random() * 0.9,
          color: greens[Math.floor(Math.random() * greens.length)]
        };
      });

      this.flowers = Array.from({ length: Math.min(46, Math.floor(this.w / 34)) }, () => {
        const x = Math.random() * this.w;
        const edgeBoost = 0.68 + 0.6 * Math.abs(x / this.w - 0.5) * 2;
        return {
          x,
          height: (22 + Math.random() * 42) * edgeBoost,
          radius: 3.0 + Math.random() * 2.4,
          phase: Math.random() * Math.PI * 2,
          color: flowerColors[Math.floor(Math.random() * flowerColors.length)]
        };
      });
    }

    updateAndDraw(time) {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.w, this.h);

      const windBoost = state.weather === "windy" ? 2.6 : state.weather === "rain" ? 1.35 : 1.0;
      const breeze = (Math.sin(time * 1.2 * windBoost) * 11 + Math.cos(time * 0.6) * 5) * windBoost;
      const alphaMap = { day: 0.92, windy: 0.92, dusk: 0.8, rain: 0.76, night: 0.62 };

      ctx.save();
      ctx.globalAlpha = alphaMap[state.weather] || 0.9;
      ctx.lineCap = "round";

      for (const b of this.blades) {
        const sway = breeze + Math.sin(time * b.speed * (state.weather === "windy" ? 1.7 : 1) + b.phase + b.x * 0.008) * 9 * windBoost;
        const tipX = b.x + b.lean + sway;
        const tipY = b.baseY - b.height;
        const ctrlX = b.x + (b.lean + sway) * 0.35;
        const ctrlY = b.baseY - b.height * 0.55;

        ctx.strokeStyle = b.color;
        ctx.lineWidth = b.width;
        ctx.beginPath();
        ctx.moveTo(b.x, b.baseY);
        ctx.quadraticCurveTo(ctrlX, ctrlY, tipX, tipY);
        ctx.stroke();
      }

      for (const fl of this.flowers) {
        const sway = breeze * 0.85 + Math.sin(time * 1.45 + fl.phase) * 7 * windBoost;
        const fx = fl.x + sway;
        const fy = this.h - fl.height;

        ctx.strokeStyle = "#487c3c";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(fl.x, this.h + 4);
        ctx.quadraticCurveTo(fl.x + sway * 0.4, this.h - fl.height * 0.5, fx, fy);
        ctx.stroke();

        ctx.fillStyle = fl.color;
        for (let k = 0; k < 5; k++) {
          const ang = (k / 5) * Math.PI * 2 + time * 0.2;
          ctx.beginPath();
          ctx.arc(fx + Math.cos(ang) * fl.radius * 0.65, fy + Math.sin(ang) * fl.radius * 0.65, fl.radius * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = "#ffe58c";
        ctx.beginPath();
        ctx.arc(fx, fy, fl.radius * 0.42, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }
  }

  /* ------------------------------------------------------------------------
     10. FLOATING HEARTS & SPARKLES CLICK FX ENGINE
     ------------------------------------------------------------------------ */
  class FxEngine {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      this.dpr = 1;
      this.particles = [];
    }

    resize() {
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      this.canvas.width = Math.round(this.w * this.dpr);
      this.canvas.height = Math.round(this.h * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    burstHearts(x, y, count = 18) {
      const colors = ["#ff8bb8", "#ffb3d1", "#e56198", "#ffd9e8", "#f7a2c6"];
      for (let i = 0; i < count; i++) {
        const ang = -Math.PI * 0.5 + (Math.random() - 0.5) * 2.4;
        const spd = 46 + Math.random() * 116;
        this.particles.push({
          kind: i % 4 === 0 ? "sparkle" : "heart",
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 28,
          size: 6.5 + Math.random() * 8.5,
          life: 0,
          maxLife: 1.1 + Math.random() * 0.9,
          rot: (Math.random() - 0.5) * 0.7,
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }
    }

    drawHeartShape(ctx, s) {
      ctx.beginPath();
      ctx.moveTo(0, s * 0.3);
      ctx.bezierCurveTo(0, -s * 0.2, -s * 0.68, -s * 0.2, -s * 0.68, s * 0.22);
      ctx.bezierCurveTo(-s * 0.68, s * 0.58, -s * 0.22, s * 0.85, 0, s);
      ctx.bezierCurveTo(s * 0.22, s * 0.85, s * 0.68, s * 0.58, s * 0.68, s * 0.22);
      ctx.bezierCurveTo(s * 0.68, -s * 0.2, 0, -s * 0.2, 0, s * 0.3);
      ctx.closePath();
      ctx.fill();
    }

    updateAndDraw(dt) {
      if (this.particles.length === 0) return;
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.w, this.h);

      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          this.particles.splice(i, 1);
          continue;
        }
        p.vy += 60 * dt;
        p.vx *= 0.985;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const progress = p.life / p.maxLife;
        const alpha = progress < 0.2 ? progress / 0.2 : 1 - (progress - 0.2) / 0.8;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.fillStyle = p.color;

        if (p.kind === "heart") {
          this.drawHeartShape(ctx, p.size * (0.7 + 0.4 * (1 - progress)));
        } else {
          const r = p.size * 0.58;
          ctx.beginPath();
          for (let k = 0; k < 8; k++) {
            const rad = k % 2 === 0 ? r : r * 0.28;
            const a = (k / 8) * Math.PI * 2;
            if (k === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
            else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
          }
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }
    }
  }

  /* ------------------------------------------------------------------------
     11. OPENING INTRO ANIMATION: BIG JN HEART -> SHRINKS INTO THE TREE
     ------------------------------------------------------------------------ */
  function runIntroFlyIntoTree() {
    if (state.introStarted) return;
    state.introStarted = true;

    const heartWrap = dom.introHeartWrap;
    const targetRect = dom.jnHeartBtn.getBoundingClientRect();
    const startRect = heartWrap.getBoundingClientRect();

    // Measure exact distance from center of intro JN heart to carved JN heart on tree trunk
    const targetCx = targetRect.left + targetRect.width * 0.5;
    const targetCy = targetRect.top + targetRect.height * 0.5;
    const startCx = startRect.left + startRect.width * 0.5;
    const startCy = startRect.top + startRect.height * 0.5;

    const dx = targetCx - startCx;
    const dy = targetCy - startCy;
    const scale = Math.max(0.16, Math.min(0.42, (targetRect.width * 0.92) / Math.max(120, startRect.width)));

    dom.introOverlay.classList.add("is-flying");

    // Trigger smooth shrink + flight on next animation frame
    requestAnimationFrame(() => {
      heartWrap.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      heartWrap.style.opacity = "0";
    });

    // Right as the shrinking heart enters the carved JN heart on the trunk
    setTimeout(() => {
      dom.introOverlay.classList.add("is-done");
      dom.body.classList.remove("is-intro-active");
      dom.body.classList.add("intro-finished");

      const rect = dom.jnHeartBtn.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      fxEngine.burstHearts(cx, cy, 24);
      natureEngine.burstPetals(24, { x: cx, y: cy - 150 });
    }, 1150);

    setTimeout(() => {
      if (dom.introOverlay && dom.introOverlay.parentNode) {
        dom.introOverlay.style.display = "none";
      }
    }, 1850);
  }

  /* ------------------------------------------------------------------------
     12. RENDER 13 GLOWING HAND-CUT PAPER NOTES & MODAL INTERACTIONS
     ------------------------------------------------------------------------ */
  function renderHangingCards() {
    dom.cardsLayer.innerHTML = "";

    NOTES.forEach((note, index) => {
      const anchor = document.createElement("div");
      anchor.className = "hanging-card-anchor" + (note.special ? " is-special" : "");
      anchor.style.left = `${note.x}%`;
      anchor.style.top = `${note.y}%`;
      anchor.style.setProperty("--string-len", `${note.stringLen}px`);
      anchor.style.setProperty("--sway-deg", `${note.swayDeg}deg`);
      anchor.style.setProperty("--sway-dur", `${note.swayDur}s`);
      anchor.style.setProperty("--sway-delay", `${note.swayDelay}s`);
      anchor.style.setProperty("--glow-delay", `${(-index * 0.42).toFixed(2)}s`);
      anchor.style.setProperty("--reveal-delay", `${(index * 0.045).toFixed(2)}s`);

      const thread = document.createElement("div");
      thread.className = "card-thread-string";

      const tooltip = document.createElement("span");
      tooltip.className = "hanging-card-tooltip";
      tooltip.textContent = note.title;

      const glowWrap = document.createElement("div");
      glowWrap.className = "paper-cutout-glow";

      const btn = document.createElement("button");
      btn.type = "button";
      const opened = state.openedIds.has(note.id);
      btn.className = "hanging-card-btn" + (opened ? " is-opened" : "");
      btn.dataset.index = String(index);
      btn.setAttribute("aria-label", `Open note ${note.id}: ${note.title}`);

      const numSpan = document.createElement("span");
      numSpan.className = "hanging-card-num";
      numSpan.textContent = String(note.id).padStart(2, "0");

      const heartSpan = document.createElement("span");
      heartSpan.className = "hanging-card-heart";
      heartSpan.textContent = opened ? "♥" : (note.special ? "✦" : "♡");

      btn.append(numSpan, heartSpan);
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const rect = btn.getBoundingClientRect();
        fxEngine.burstHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 10);
        openCardModal(index);
      });

      glowWrap.appendChild(btn);
      anchor.append(thread, tooltip, glowWrap);
      dom.cardsLayer.appendChild(anchor);
    });

    updateProgressUI();
  }

  function updateProgressUI() {
    const count = state.openedIds.size;
    const total = NOTES.length;
    dom.progressLabel.textContent = `${count} / ${total} read`;
    dom.progressFill.style.width = `${(count / total) * 100}%`;

    const buttons = dom.cardsLayer.querySelectorAll(".hanging-card-btn");
    buttons.forEach((btn, idx) => {
      const note = NOTES[idx];
      if (!note) return;
      const opened = state.openedIds.has(note.id);
      btn.classList.toggle("is-opened", opened);
      const heart = btn.querySelector(".hanging-card-heart");
      if (heart) {
        heart.textContent = opened ? "♥" : (note.special ? "✦" : "♡");
      }
    });
  }

  function openCardModal(index) {
    state.activeCardIndex = (index + NOTES.length) % NOTES.length;
    state.isFlipped = false;
    populateCardModal();
    dom.flipCardInner.classList.remove("is-flipped");
    dom.cardBackdrop.hidden = false;
    dom.flipCardInner.focus();
  }

  function populateCardModal() {
    const note = NOTES[state.activeCardIndex];
    const numStr = String(note.id).padStart(2, "0");

    dom.frontNum.textContent = `note ${numStr} / ${NOTES.length}`;
    dom.frontSpecialMark.hidden = !note.special;
    dom.frontTitle.textContent = note.title;
    dom.frontHint.textContent = state.openedIds.has(note.id)
      ? "already read — tap to read again"
      : "hanging on our pink tree";

    dom.backNum.textContent = `note ${numStr} of ${NOTES.length}`;
    dom.backTitle.textContent = note.title;
    dom.backFact.textContent = note.fact;
    dom.backSongTitle.textContent = note.song;
    dom.backSongArtist.textContent = note.artist;

    const query = encodeURIComponent(`${note.song} ${note.artist}`);
    dom.linkYoutube.href = `https://www.youtube.com/results?search_query=${query}`;
    dom.linkSpotify.href = `https://open.spotify.com/search/${query}`;

    dom.modalDots.textContent = `${state.activeCardIndex + 1} / ${NOTES.length}`;
  }

  function flipActiveCard(forceState = null) {
    const nextState = forceState === null ? !state.isFlipped : forceState;
    state.isFlipped = nextState;
    dom.flipCardInner.classList.toggle("is-flipped", state.isFlipped);

    if (state.isFlipped) {
      const note = NOTES[state.activeCardIndex];
      const wasNew = !state.openedIds.has(note.id);
      state.openedIds.add(note.id);
      saveOpenedIds();
      updateProgressUI();

      if (state.soundOn) {
        audioEngine.playMelody("flip", state.activeCardIndex);
      }

      if (wasNew && state.openedIds.size === NOTES.length && !state.finaleShown) {
        state.finaleShown = true;
        setTimeout(() => {
          natureEngine.burstPetals(50);
          fxEngine.burstHearts(window.innerWidth * 0.5, window.innerHeight * 0.46, 26);
          if (state.soundOn) audioEngine.playMelody("finale");
          dom.finaleBackdrop.hidden = false;
        }, 900);
      }
    }
  }

  function closeCardModal() {
    dom.cardBackdrop.hidden = true;
    state.isFlipped = false;
    dom.flipCardInner.classList.remove("is-flipped");
  }

  function openNextUnreadCard() {
    const unreadIdx = NOTES.findIndex((c) => !state.openedIds.has(c.id));
    if (unreadIdx !== -1) {
      openCardModal(unreadIdx);
    } else {
      openCardModal((state.activeCardIndex + 1) % NOTES.length);
    }
  }

  /* ------------------------------------------------------------------------
     13. WEATHER SWITCHER & CARVED "JN" HEART SECRET
     ------------------------------------------------------------------------ */
  function setWeather(mode) {
    if (!VALID_WEATHERS.includes(mode)) mode = "day";
    state.weather = mode;

    VALID_WEATHERS.forEach((w) => {
      dom.body.classList.toggle(`weather-${w}`, w === mode);
    });

    dom.weatherButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.weather === mode);
    });

    audioEngine.syncWeatherAudio();

    if (mode === "windy") {
      natureEngine.burstPetals(32);
    }

    try {
      localStorage.setItem(STORAGE_KEYS.weather, mode);
    } catch (_) {}
  }

  let toastTimeout = null;

  function triggerHeartSecret() {
    const rect = dom.jnHeartBtn.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    fxEngine.burstHearts(cx, cy, 22);
    natureEngine.burstPetals(18, { x: cx, y: cy - 130 });

    if (state.soundOn) audioEngine.playMelody("heart");

    const msg = SECRET_HEART_MESSAGES[state.heartClickCount % SECRET_HEART_MESSAGES.length];
    state.heartClickCount += 1;
    dom.heartToastText.textContent = msg;
    dom.heartToast.hidden = false;

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      dom.heartToast.hidden = true;
    }, 3600);
  }

  /* ------------------------------------------------------------------------
     14. WIRE UP ALL EVENTS & INITIALIZE ENGINES
     ------------------------------------------------------------------------ */
  const starsEngine = new StarsEngine(dom.starsCanvas);
  const waterfallEngine = new WaterfallEngine(dom.wfCanvas, dom.bgImg);
  const natureEngine = new NatureEngine(dom.farCanvas, dom.nearCanvas);
  const weatherFxEngine = new WeatherFxEngine(dom.weatherCanvas);
  const grassEngine = new GrassEngine(dom.grassCanvas);
  const fxEngine = new FxEngine(dom.fxCanvas);

  function handleResize() {
    starsEngine.resize();
    waterfallEngine.resize();
    natureEngine.resize();
    weatherFxEngine.resize();
    grassEngine.resize();
    fxEngine.resize();
  }

  window.addEventListener("resize", handleResize);
  dom.bgImg.addEventListener("load", () => waterfallEngine.resize());

  window.addEventListener("pointermove", (ev) => {
    state.mouseX = ev.clientX;
    state.mouseY = ev.clientY;
    state.mouseNormX = (ev.clientX / window.innerWidth - 0.5) * 2;
    state.mouseNormY = (ev.clientY / window.innerHeight - 0.5) * 2;
  });

  // Clicking the intro overlay lets her start the fly-in right away
  dom.introOverlay.addEventListener("click", runIntroFlyIntoTree);

  // Clicking the tree canopy gently drops extra petals
  dom.treeImg.addEventListener("click", (ev) => {
    natureEngine.burstPetals(26, { x: ev.clientX, y: Math.min(ev.clientY, window.innerHeight * 0.45) });
    fxEngine.burstHearts(ev.clientX, ev.clientY, 8);
  });

  // Carved JN heart click
  dom.jnHeartBtn.addEventListener("click", (ev) => {
    ev.stopPropagation();
    triggerHeartSecret();
  });

  // Bottom bar events
  dom.btnNextUnread.addEventListener("click", openNextUnreadCard);

  dom.weatherButtons.forEach((btn) => {
    btn.addEventListener("click", () => setWeather(btn.dataset.weather));
  });

  dom.btnSound.addEventListener("click", () => {
    state.soundOn = audioEngine.toggleAmbient();
    dom.btnSound.textContent = state.soundOn ? "sound: on" : "sound: off";
    dom.btnSound.setAttribute("aria-pressed", String(state.soundOn));
    dom.btnSound.classList.toggle("is-active", state.soundOn);
  });

  dom.btnShakePetals.addEventListener("click", () => {
    natureEngine.burstPetals(42);
    if (state.soundOn) audioEngine.playMelody("welcome");
  });

  // Paper Flashcard Modal Events
  dom.btnCloseCard.addEventListener("click", closeCardModal);
  dom.cardBackdrop.addEventListener("click", (ev) => {
    if (ev.target === dom.cardBackdrop) closeCardModal();
  });

  dom.flipCardInner.addEventListener("click", (ev) => {
    if (ev.target.closest("a, button")) return;
    flipActiveCard();
  });

  dom.flipCardInner.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter" || ev.key === " ") {
      ev.preventDefault();
      flipActiveCard();
    }
  });

  dom.btnFlipBack.addEventListener("click", (ev) => {
    ev.stopPropagation();
    flipActiveCard(false);
  });

  dom.btnPlayChime.addEventListener("click", (ev) => {
    ev.stopPropagation();
    audioEngine.playMelody("flip", state.activeCardIndex);
  });

  dom.btnPrevCard.addEventListener("click", () => openCardModal(state.activeCardIndex - 1));
  dom.btnNextCard.addEventListener("click", () => openCardModal(state.activeCardIndex + 1));

  // Finale Modal Events
  const closeFinale = () => { dom.finaleBackdrop.hidden = true; };
  dom.btnCloseFinale.addEventListener("click", closeFinale);
  dom.btnFinaleDone.addEventListener("click", closeFinale);
  dom.finaleBackdrop.addEventListener("click", (ev) => {
    if (ev.target === dom.finaleBackdrop) closeFinale();
  });
  dom.btnFinalePetals.addEventListener("click", () => {
    natureEngine.burstPetals(52);
    fxEngine.burstHearts(window.innerWidth * 0.5, window.innerHeight * 0.48, 26);
  });

  // Keyboard shortcuts
  window.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") {
      closeCardModal();
      closeFinale();
    } else if (!dom.cardBackdrop.hidden) {
      if (ev.key === "ArrowRight") openCardModal(state.activeCardIndex + 1);
      if (ev.key === "ArrowLeft") openCardModal(state.activeCardIndex - 1);
    }
  });

  /* ------------------------------------------------------------------------
     15. MAIN 60 FPS ANIMATION LOOP
     ------------------------------------------------------------------------ */
  let lastTime = performance.now();

  function tick(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    const t = now * 0.001;

    state.parallaxX += (state.mouseNormX - state.parallaxX) * Math.min(1, dt * 4.2);
    state.parallaxY += (state.mouseNormY - state.parallaxY) * Math.min(1, dt * 4.2);

    dom.bgParallax.style.transform = `translate3d(${(-state.parallaxX * 9).toFixed(2)}px, ${(-state.parallaxY * 6).toFixed(2)}px, 0)`;
    dom.treeParallax.style.transform = `translate3d(${(-state.parallaxX * 4).toFixed(2)}px, ${(-state.parallaxY * 2.5).toFixed(2)}px, 0)`;

    starsEngine.updateAndDraw(dt, t);
    waterfallEngine.updateAndDraw(dt, t);
    natureEngine.updateAndDraw(dt, t);
    weatherFxEngine.updateAndDraw(dt, t);
    grassEngine.updateAndDraw(t);
    fxEngine.updateAndDraw(dt);

    requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     16. BOOTSTRAP
     ------------------------------------------------------------------------ */
  setWeather(state.weather);
  renderHangingCards();
  handleResize();
  requestAnimationFrame(tick);

  // Auto-start the JN heart shrink-into-tree intro after one warm heartbeat
  setTimeout(runIntroFlyIntoTree, 950);
})();
