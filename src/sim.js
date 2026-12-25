/**
 * Tofu Slasher 3D — Core Gameplay Simulation & 6-Phase Progression (Web Portal Edition)
 * Faithful 1:1 remake of Kumao's Zangeki Tofu (斬撃豆腐):
 *   - True 3D world forward travel along -Z (Z = 0 -> -16.5, Chef at -18.0, Wall at -20.8)
 *   - 300 cm -> 0 cm (~50s run at 6.0 cm/s)
 *   - Upright matte ivory tofu block (W:H:D = 0.56 : 0.64 : 0.48) with crisp glide
 *   - 6 faithful Normal phases (incl. incoming 3D 4x4 checkerboard wireframe cage, invisible
 *     slashes showing only board laser streak, and Kitchen-Shredder Ultimate fracturing back wall)
 *   - Hard (IAIDO / 拔刀) lingering cuts detonating on sheath-click
 *   - Extreme (3-BLADE / 三刃) triple simultaneous blade lines
 *   - Fixed world-space wet tofu-water stains, tumbling severed slabs & defeat dice shatter
 *   - Portal SDK lifecycle (Poki v2 / CrazyGames v3 / Yandex v2 / itch.io) + Rewarded Ads
 */

import {
  computeBounds,
  computeVolume,
  createTofuBox,
  polyToMeshData,
  slicePolyhedron,
  translatePoly,
} from './tofuSlicer.js';
import { createDefaultSavedState } from './storage.js';

export const TOTAL_DISTANCE_CM = 300;
export const BOARD_HALF_W = 1.55;
export const STEER_LIMIT = 1.24;
export const ADVANCE_SPEED_CM_S = 6.0; // 300 / 6.0 = 50.0s full run
export const DEFEAT_THRESHOLD_PCT = 10.0;

// Real 3D world coordinates (Zangeki Tofu true forward travel)
export const WORLD_TRAVEL_LEN = 16.5; // tofuZ goes 0 -> -16.5
export const CHEF_WORLD_Z = -18.0;
export const WALL_WORLD_Z = -20.8;

// Upright matte ivory tofu proportions (W:H:D = 0.56 : 0.64 : 0.48)
export const TOFU_HX = 0.28;
export const TOFU_HY = 0.32;
export const TOFU_HZ = 0.24;

const REVIVE_SCALE = Math.cbrt(0.5); // Exact 50.0% volume tofu block

export const PHASE_META = [
  {
    index: 0,
    minCm: 0,
    maxCm: 50,
    enText: 'Ram his forehead with your corner',
    zhText: '用豆腐角，撞他的脑门',
    jaText: '豆腐の角で、あいつの額をぶつけろ',
    taikoInterval: 0.78,
  },
  {
    index: 1,
    minCm: 50,
    maxCm: 100,
    enText: 'Slashes are getting faster',
    zhText: '斩击变快了',
    jaText: '斬撃が速くなってきた',
    taikoInterval: 0.64,
  },
  {
    index: 2,
    minCm: 100,
    maxCm: 150,
    enText: "A second knife joins in — don't get diced!",
    zhText: '菜刀，再添一把',
    jaText: '包丁が、もう一本',
    taikoInterval: 0.56,
  },
  {
    index: 3,
    minCm: 150,
    maxCm: 200,
    enText: 'Invisible slashes — watch the board!',
    zhText: '看不见的斩击。盯准落刀处',
    jaText: '見えない斬撃。落刀箇所を見極めろ',
    taikoInterval: 0.50,
  },
  {
    index: 4,
    minCm: 200,
    maxCm: 250,
    enText: 'Even faster',
    zhText: '还要更快',
    jaText: 'もっと速く',
    taikoInterval: 0.42,
  },
  {
    index: 5,
    minCm: 250,
    maxCm: 300,
    enText: 'Shredding the whole kitchen!',
    zhText: '连厨房带你，一起切碎',
    jaText: '厨房ごと、切り刻んでやる',
    taikoInterval: 0.35,
  },
];

export function normalizeConfig(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  const difficulty = ['normal', 'hard', 'extreme'].includes(src.difficulty) ? src.difficulty : 'normal';
  const language = ['en', 'zh', 'ja'].includes(src.language) ? src.language : 'en';
  const sens = Number(src.sensitivity);
  const sensitivity = Number.isFinite(sens) ? Math.max(0.5, Math.min(2.0, sens)) : 1.0;
  const soundEnabled = src.soundEnabled !== false;
  return { difficulty, language, sensitivity, soundEnabled };
}

export class TofuSim {
  constructor(rawConfig, audio, storage, portalSdk = null) {
    this.cfg = normalizeConfig(rawConfig);
    this.audio = audio;
    this.storage = storage;
    this.portalSdk = portalSdk;

    this.difficulty = this.cfg.difficulty;
    this.language = this.cfg.language;
    this.sensitivity = this.cfg.sensitivity;
    this.muted = !this.cfg.soundEnabled;

    this.state = 'title'; // 'title' | 'playing' | 'victory' | 'defeat'
    this.modal = null; // null | 'leaderboard' | 'practice'

    this.adPaused = false;
    this.adBusy = false;
    this.reviveUsedThisRun = false;
    this.doubleScoreClaimed = false;

    this.time = 0;
    this.hitstop = 0;
    this.shake = 0;
    this.flashAlpha = 0;
    this.ultimateBlend = 0;

    // Tofu polyhedron & steering
    this.tofuPoly = createTofuBox(TOFU_HX, TOFU_HY, TOFU_HZ);
    this.initialVolume = computeVolume(this.tofuPoly);
    this.tofuMesh = polyToMeshData(this.tofuPoly);
    this.tofuBounds = computeBounds(this.tofuPoly);
    this.remainingPct = 100.0;
    this.tofuX = 0;
    this.tofuZ = 0;
    this.targetX = 0;
    this.tofuVx = 0;
    this.tofuTilt = 0;
    this.tofuJiggle = 0;

    // Run progress
    this.distanceTraveled = 0;
    this.distanceRemaining = TOTAL_DISTANCE_CM;
    this.isPractice = false;
    this.practiceStartCm = 0;
    this.currentPhase = 0;
    this.score = 0;
    this.grazeCount = 0;
    this.sliceCount = 0;
    this.lastSegmentMarked = 0;
    this.cageCalloutShown = false;

    // Banners & feedback
    this.phaseBanner = null;
    this.grazeBannerTimer = 0;
    this.sliceAlertTimer = 0;

    // Chef & attack scheduling
    this.chefAnim = {
      swingTimer: 0,
      swingSide: 1,
      glint: 0,
      dualKnives: false,
      koRecoil: 0,
    };
    this.attackCooldown = 1.0;
    this.activeSlashes = [];
    this.slashArcs = [];
    this.iaidoGroup = [];
    this.iaidoDetonateTimer = 0;
    this.iaidoClicked = false;
    this.taikoTimer = 0.5;
    this.taikoBeat = 0;
    this.attackSerial = 0;

    // Fixed-world visual artifacts (stains, tumbling slabs, particles, kitchen shards)
    this.waterStains = [];
    this.chunks = [];
    this.particles = [];
    this.kitchenShards = [];
    this._initKitchenShards();

    // Victory / Defeat animation timers
    this.resultTimer = 0;
    this.koImpactPlayed = false;
    this.misoCubes = [];
    this.defeatDice = [];

    // Input state
    this.keys = new Set();

    // Persistence & leaderboard
    this.savedState = createDefaultSavedState();
    this.leaderboardEntries = [];
    this.leaderboardUserRank = null;
    this.leaderboardLoading = false;
  }

  _initKitchenShards() {
    this.kitchenShards = [];
    for (let i = 0; i < 28; i += 1) {
      const col = (i % 7) - 3;
      const row = Math.floor(i / 7);
      this.kitchenShards.push({
        baseX: col * 1.35 + ((i * 19) % 10 - 5) * 0.08,
        baseY: 0.75 + row * 1.15 + ((i * 11) % 7) * 0.06,
        baseZ: WALL_WORLD_Z + 0.4 + (i % 3) * 0.35,
        sx: 0.55 + (i % 4) * 0.22,
        sy: 0.48 + ((i + 1) % 3) * 0.24,
        sz: 0.14 + (i % 2) * 0.12,
        driftX: (col === 0 ? (i % 2 === 0 ? 0.5 : -0.5) : Math.sign(col)) * (0.45 + (i % 4) * 0.22),
        driftY: (row - 1.2) * 0.35 + 0.15,
        driftZ: 0.45 + (i % 3) * 0.35,
        rotSpeedX: ((i % 2 === 0 ? 1 : -1) * (0.5 + (i % 5) * 0.18)),
        rotSpeedY: ((i % 3 === 0 ? 1 : -1) * (0.4 + (i % 4) * 0.22)),
        lit: i % 3 === 0,
      });
    }
  }

  supportsRewardedAds() {
    return Boolean(this.portalSdk && this.portalSdk.supportsRewardedAds());
  }

  canRevive() {
    return this.state === 'defeat' && this.supportsRewardedAds() && !this.reviveUsedThisRun && !this.adBusy;
  }

  canDoubleScore() {
    return (
      (this.state === 'victory' || this.state === 'defeat') &&
      this.supportsRewardedAds() &&
      !this.doubleScoreClaimed &&
      Math.round(this.score) > 0 &&
      !this.adBusy
    );
  }

  applySavedState(saved) {
    if (!saved || typeof saved !== 'object') return;
    this.savedState = {
      ...createDefaultSavedState(),
      ...saved,
      modes: {
        ...createDefaultSavedState().modes,
        ...(saved.modes || {}),
      },
      segments: {
        ...createDefaultSavedState().segments,
        ...(saved.segments || {}),
      },
    };
    if (['en', 'zh', 'ja'].includes(saved.language)) {
      this.language = saved.language;
    }
    if (typeof saved.muted === 'boolean') {
      this.muted = saved.muted;
      if (this.audio) this.audio.setMuted(this.muted);
    }
  }

  setDifficulty(diff) {
    if (!['normal', 'hard', 'extreme'].includes(diff)) return;
    this.difficulty = diff;
  }

  toggleLanguage() {
    const order = ['en', 'zh', 'ja'];
    const idx = order.indexOf(this.language);
    this.language = order[(idx + 1) % order.length];
    this.savedState.language = this.language;
    if (this.storage) this.storage.saveState(this.savedState);
  }

  toggleMute() {
    this.muted = !this.muted;
    this.savedState.muted = this.muted;
    if (this.audio) this.audio.setMuted(this.muted);
    if (this.storage) this.storage.saveState(this.savedState);
  }

  openModal(name) {
    this.modal = name;
    if (this.state === 'playing') {
      this.portalSdk?.gameplayStop?.();
    }
    if (name === 'leaderboard' && this.storage) {
      this.leaderboardLoading = true;
      this.storage.fetchLeaderboard(10).then((res) => {
        this.leaderboardLoading = false;
        if (res && res.ok) {
          this.leaderboardEntries = res.entries || [];
          this.leaderboardUserRank = res.userRank ?? null;
        }
      });
    }
  }

  closeModal() {
    this.modal = null;
    if (this.state === 'playing' && !this.adPaused) {
      this.portalSdk?.gameplayStart?.();
    }
  }

  returnToTitle() {
    this.portalSdk?.gameplayStop?.();
    this.state = 'title';
    this.modal = null;
    this.activeSlashes = [];
    this.slashArcs = [];
    this.iaidoGroup = [];
    this.waterStains = [];
    this.chunks = [];
    this.particles = [];
    this.defeatDice = [];
    this.ultimateBlend = 0;
    this.distanceTraveled = 0;
    this.distanceRemaining = TOTAL_DISTANCE_CM;
    this.tofuZ = 0;
    this._resetTofu();
    if (this.audio) this.audio.stopAmbience();
  }

  _resetTofu(scale = 1.0) {
    this.tofuPoly = createTofuBox(TOFU_HX * scale, TOFU_HY * scale, TOFU_HZ * scale);
    if (scale === 1.0) {
      this.initialVolume = computeVolume(this.tofuPoly);
    }
    this.tofuMesh = polyToMeshData(this.tofuPoly);
    this.tofuBounds = computeBounds(this.tofuPoly);
    this.remainingPct = Math.max(0, Math.min(100, (computeVolume(this.tofuPoly) / this.initialVolume) * 100));
    this.tofuX = 0;
    this.targetX = 0;
    this.tofuVx = 0;
    this.tofuTilt = 0;
    this.tofuJiggle = 0;
  }

  startRun(opts = {}) {
    const mode = opts.difficulty || this.difficulty;
    const practiceStartCm = Math.max(0, Math.min(250, Number(opts.practiceStartCm) || 0));

    this.difficulty = ['normal', 'hard', 'extreme'].includes(mode) ? mode : 'normal';
    this.isPractice = practiceStartCm > 0;
    this.practiceStartCm = practiceStartCm;
    this.modal = null;
    this.state = 'playing';

    this.reviveUsedThisRun = false;
    this.doubleScoreClaimed = false;

    this._resetTofu(1.0);
    this.distanceTraveled = practiceStartCm;
    this.distanceRemaining = TOTAL_DISTANCE_CM - practiceStartCm;
    this.tofuZ = -(this.distanceTraveled / TOTAL_DISTANCE_CM) * WORLD_TRAVEL_LEN;
    this.currentPhase = Math.min(5, Math.floor(this.distanceTraveled / 50));
    this.lastSegmentMarked = Math.floor(this.distanceTraveled / 50) * 50;
    this.cageCalloutShown = false;

    this.score = 0;
    this.grazeCount = 0;
    this.sliceCount = 0;
    this.hitstop = 0;
    this.shake = 0;
    this.flashAlpha = 0;
    this.ultimateBlend = this.currentPhase === 5 ? 0.8 : 0;

    this.activeSlashes = [];
    this.slashArcs = [];
    this.iaidoGroup = [];
    this.iaidoDetonateTimer = 0;
    this.iaidoClicked = false;
    this.waterStains = [];
    this.chunks = [];
    this.particles = [];
    this.defeatDice = [];
    this.attackCooldown = 0.85;
    this.taikoTimer = 0.4;
    this.taikoBeat = 0;
    this.resultTimer = 0;
    this.koImpactPlayed = false;
    this.chefAnim = {
      swingTimer: 0,
      swingSide: 1,
      glint: 0.4,
      dualKnives: this.currentPhase >= 2 || this.difficulty === 'extreme',
      koRecoil: 0,
    };

    if (this.difficulty === 'hard' && this.currentPhase === 0) {
      this._triggerCustomBanner(
        'Lingering cuts detonate on sheath-click',
        '听见収刀声再躲',
        '収刀の音で斬撃が炸裂する'
      );
    } else if (this.difficulty === 'extreme' && this.currentPhase === 0) {
      this._triggerCustomBanner(
        'Thread between the three blades',
        '钻进三刃之间',
        '三刃の隙間をくぐり抜けろ'
      );
    } else {
      this._triggerPhaseBanner(this.currentPhase);
    }

    if (this.audio) {
      this.audio.unlock();
      this.audio.startAmbience();
      this.audio.playUnsheathe(1.0);
    }
    this.portalSdk?.gameplayStart?.();
  }

  _makeAdHooks() {
    return {
      onPauseAndMute: () => {
        this.adPaused = true;
        this.keys.clear();
        if (this.audio) this.audio.setAdMuted(true);
      },
      onResumeAndUnmute: () => {
        this.adPaused = false;
        if (this.audio) this.audio.setAdMuted(false);
      },
    };
  }

  async requestPlayAgainWithAd() {
    if (this.adBusy) return { started: false, reason: 'busy' };
    this.adBusy = true;
    let adResult = { shown: false, skipped: true, reason: 'no_sdk' };
    try {
      if (this.portalSdk) {
        adResult = await this.portalSdk.requestMidgameAd(this._makeAdHooks());
      }
    } finally {
      this.adBusy = false;
      this.adPaused = false;
      if (this.audio) this.audio.setAdMuted(false);
    }
    this.startRun({
      difficulty: this.difficulty,
      practiceStartCm: this.isPractice ? this.practiceStartCm : 0,
    });
    return { started: true, adResult };
  }

  async requestReviveAd() {
    if (!this.canRevive()) {
      return { rewarded: false, reason: 'unavailable' };
    }
    this.adBusy = true;
    let res = { rewarded: false, placement: 'revive' };
    try {
      res = await this.portalSdk.requestRewardedAd('revive', this._makeAdHooks());
    } finally {
      this.adBusy = false;
      this.adPaused = false;
      if (this.audio) this.audio.setAdMuted(false);
    }

    if (res && res.rewarded) {
      this.reviveUsedThisRun = true;
      this.state = 'playing';
      this.modal = null;
      this._resetTofu(REVIVE_SCALE);
      this.activeSlashes = [];
      this.slashArcs = [];
      this.iaidoGroup = [];
      this.misoCubes = [];
      this.defeatDice = [];
      this.attackCooldown = 1.35;
      this.flashAlpha = 0.25;
      if (this.audio) {
        this.audio.unlock();
        this.audio.startAmbience();
        this.audio.playUnsheathe(0.95);
      }
      this.portalSdk?.gameplayStart?.();
    }
    return res;
  }

  async requestDoubleScoreAd() {
    if (!this.canDoubleScore()) {
      return { rewarded: false, reason: 'unavailable' };
    }
    this.adBusy = true;
    let res = { rewarded: false, placement: 'double_score' };
    try {
      res = await this.portalSdk.requestRewardedAd('double_score', this._makeAdHooks());
    } finally {
      this.adBusy = false;
      this.adPaused = false;
      if (this.audio) this.audio.setAdMuted(false);
    }

    if (res && res.rewarded) {
      this.doubleScoreClaimed = true;
      this.score = Math.round(this.score * 2);
      if (!this.isPractice) {
        const modeRec = this.savedState.modes[this.difficulty] || {
          bestCm: 0, bestPct: 0, bestScore: 0, cleared: false,
        };
        if (this.score > modeRec.bestScore) {
          modeRec.bestScore = this.score;
          this.savedState.modes[this.difficulty] = modeRec;
        }
        if (this.storage) {
          this.storage.saveState(this.savedState, true);
          this.storage.submitScore(this.score, 10).then((lb) => {
            if (lb && lb.ok) {
              this.leaderboardEntries = lb.entries || [];
              this.leaderboardUserRank = lb.userRank ?? null;
            }
          });
        }
      }
      if (this.audio) this.audio.playGraze();
    }
    return res;
  }

  setTargetFromNormalizedX(normX) {
    const clamped = Math.max(-1, Math.min(1, Number(normX) || 0));
    this.targetX = clamped * STEER_LIMIT;
  }

  nudgeTargetX(deltaNorm) {
    const delta = (Number(deltaNorm) || 0) * STEER_LIMIT * 2.1 * this.sensitivity;
    this.targetX = Math.max(-STEER_LIMIT, Math.min(STEER_LIMIT, this.targetX + delta));
  }

  _triggerPhaseBanner(phaseIdx) {
    const meta = PHASE_META[Math.max(0, Math.min(PHASE_META.length - 1, phaseIdx))];
    this.phaseBanner = {
      phaseIdx: meta.index,
      enText: meta.enText,
      zhText: meta.zhText,
      jaText: meta.jaText,
      timer: 2.55,
      maxTimer: 2.55,
    };
  }

  _triggerCustomBanner(enText, zhText, jaText) {
    this.phaseBanner = {
      phaseIdx: this.currentPhase,
      enText,
      zhText,
      jaText,
      timer: 2.4,
      maxTimer: 2.4,
    };
  }

  _makeSlash(x, y, nx, ny, nz, telegraph, opts = {}) {
    const len = Math.hypot(nx, ny, nz) || 1;
    return {
      id: ++this.attackSerial,
      x,
      y,
      nx: nx / len,
      ny: ny / len,
      nz: nz / len,
      telegraph,
      elapsed: 0,
      phantom: Boolean(opts.phantom),
      iaido: Boolean(opts.iaido),
      isCage: Boolean(opts.isCage),
      halfW: opts.halfW || 0,
      startZ: opts.startZ ?? (CHEF_WORLD_Z + 1.0),
      currentZ: opts.startZ ?? (CHEF_WORLD_Z + 1.0),
      executed: false,
    };
  }

  _spawnWaveForPhase() {
    const p = this.currentPhase;
    const mode = this.difficulty;
    const aimX = Math.max(-1.05, Math.min(1.05, this.tofuX + (Math.random() - 0.5) * 0.42));

    // HARD (IAIDO / 拔刀): Lingering lines accumulate across swings & detonate together on sheath-click!
    if (mode === 'hard') {
      const count = p < 2 ? 2 : p < 4 ? 3 : 4;
      const baseTelegraph = Math.max(0.85, 1.15 - p * 0.05);
      this.iaidoGroup = [];
      this.iaidoClicked = false;
      this.iaidoDetonateTimer = baseTelegraph + count * 0.22;

      const usedX = [];
      for (let i = 0; i < count; i += 1) {
        let sx = i === 0 ? aimX : (Math.random() * 2 - 1) * 1.12;
        for (let tries = 0; tries < 5; tries += 1) {
          if (usedX.every((ux) => Math.abs(ux - sx) > 0.42)) break;
          sx = (Math.random() * 2 - 1) * 1.15;
        }
        usedX.push(sx);
        const angleRoll = Math.random();
        let nx = 1;
        let ny = 0;
        if (angleRoll < 0.35) { nx = 0.78; ny = 0.62; }
        else if (angleRoll < 0.7) { nx = -0.78; ny = 0.62; }
        const sl = this._makeSlash(sx, TOFU_HY, nx, ny, 0, this.iaidoDetonateTimer, { iaido: true });
        this.iaidoGroup.push(sl);
        this.activeSlashes.push(sl);
      }
      this.chefAnim.glint = 0.8;
      if (this.audio) this.audio.playUnsheathe(0.85);
      this.attackCooldown = this.iaidoDetonateTimer + Math.max(0.55, 0.92 - p * 0.06);
      return;
    }

    // EXTREME (3-BLADE / 三刃): 3 parallel/clustered blade lines simultaneously with narrow safe gaps!
    if (mode === 'extreme') {
      const gapX = (Math.random() * 2 - 1) * 0.82;
      const gapHalf = Math.max(0.45, 0.54 - p * 0.014);
      const telegraph = Math.max(0.82, 1.05 - p * 0.04);
      const fan = Math.random() < 0.45;
      const positions = [gapX - gapHalf - 0.16, gapX + gapHalf + 0.16];
      const thirdX = gapX >= 0
        ? Math.max(-1.26, gapX - gapHalf - 0.76)
        : Math.min(1.26, gapX + gapHalf + 0.76);
      positions.push(thirdX);

      for (let i = 0; i < 3; i += 1) {
        const tilt = fan ? (i - 1) * 0.34 : 0;
        const sl = this._makeSlash(
          positions[i],
          TOFU_HY,
          Math.cos(tilt),
          Math.sin(tilt),
          0,
          telegraph,
          { phantom: p === 3 }
        );
        this.activeSlashes.push(sl);
      }
      this.chefAnim.glint = 0.85;
      if (this.audio) this.audio.playUnsheathe(0.92);
      this.attackCooldown = telegraph + Math.max(0.45, 0.74 - p * 0.05);
      return;
    }

    // NORMAL MODE: All 6 Classic 1:1 Phases
    if (p === 0) {
      // 0-50cm: Single knife, moderate diagonals/verticals
      const r = Math.random();
      let nx = 1; let ny = 0;
      if (r < 0.36) { nx = 0.82; ny = 0.57; }
      else if (r < 0.72) { nx = -0.82; ny = 0.57; }
      const telegraph = 1.08;
      this.activeSlashes.push(this._makeSlash(aimX, TOFU_HY, nx, ny, 0, telegraph));
      this.chefAnim.glint = 0.48;
      this.attackCooldown = 1.32;
    } else if (p === 1) {
      // 50-100cm: Faster cadence
      const r = Math.random();
      let nx = 1; let ny = 0;
      if (r < 0.4) { nx = 0.76; ny = 0.65; }
      else if (r < 0.8) { nx = -0.76; ny = 0.65; }
      const telegraph = 0.88;
      this.activeSlashes.push(this._makeSlash(aimX, TOFU_HY, nx, ny, 0, telegraph));
      this.chefAnim.glint = 0.58;
      this.attackCooldown = 0.96;
    } else if (p === 2) {
      // 100-150cm: Dual knives + Incoming 3D 4x4 Checkerboard Wireframe Cage!
      const spawnCage = (this.attackSerial % 2 === 0);
      if (spawnCage) {
        const halfW = BOARD_HALF_W * 0.42; // ~42% of board width
        const laneX = Math.max(-BOARD_HALF_W + halfW + 0.08, Math.min(BOARD_HALF_W - halfW - 0.08, aimX));
        const telegraph = 1.25;
        this.activeSlashes.push(
          this._makeSlash(laneX, TOFU_HY, 1, 0, 0, telegraph, {
            isCage: true,
            halfW,
            startZ: CHEF_WORLD_Z + 1.2,
          })
        );
        if (!this.cageCalloutShown) {
          this.cageCalloutShown = true;
          this._triggerCustomBanner(
            "Don't get diced into cubes!",
            '别被切成豆腐丁',
            '賽の目に切られるな'
          );
        }
        this.chefAnim.glint = 0.72;
        this.attackCooldown = 1.38;
      } else {
        const safeX = (Math.random() * 2 - 1) * 0.82;
        const telegraph = 0.92;
        this.activeSlashes.push(this._makeSlash(safeX - 0.58, TOFU_HY, 1, 0, 0, telegraph));
        this.activeSlashes.push(this._makeSlash(safeX + 0.58, TOFU_HY, 1, 0, 0, telegraph));
        this.chefAnim.glint = 0.68;
        this.attackCooldown = 1.04;
      }
    } else if (p === 3) {
      // 150-200cm: Invisible Slashes — air ray completely hidden, ONLY board coral streak!
      const telegraph = 0.96;
      const r = Math.random();
      const nx = r < 0.35 ? 0.78 : r < 0.7 ? -0.78 : 1;
      const ny = nx === 1 ? 0 : 0.62;
      this.activeSlashes.push(this._makeSlash(aimX, TOFU_HY, nx, ny, 0, telegraph, { phantom: true }));
      if (Math.random() < 0.42) {
        const secondX = aimX > 0 ? aimX - 0.88 : aimX + 0.88;
        this.activeSlashes.push(this._makeSlash(secondX, TOFU_HY, 1, 0, 0, telegraph + 0.14, { phantom: true }));
      }
      this.chefAnim.glint = 0.78;
      this.attackCooldown = 1.02;
    } else if (p === 4) {
      // 200-250cm: High-speed dual-knife overlapping diagonals
      const telegraph = 0.85;
      const side = (this.attackSerial % 2 === 0 ? 1 : -1);
      const x1 = Math.max(-1.05, Math.min(1.05, aimX));
      const x2 = Math.max(-1.15, Math.min(1.15, x1 + side * 0.78));
      this.activeSlashes.push(this._makeSlash(x1, TOFU_HY, 0.82 * side, 0.57, 0, telegraph));
      this.activeSlashes.push(this._makeSlash(x2, TOFU_HY, -0.82 * side, 0.57, 0, telegraph + 0.20));
      this.chefAnim.glint = 0.85;
      this.attackCooldown = 0.86;
    } else {
      // 250-300cm: Kitchen-Shredder Ultimate — 3-4 simultaneous intersecting beams!
      const telegraph = 0.88;
      const safeX = (Math.random() * 2 - 1) * 0.84;
      const xL = safeX - 0.56;
      const xR = safeX + 0.56;
      const xFar = safeX >= 0 ? Math.max(-1.26, safeX - 1.05) : Math.min(1.26, safeX + 1.05);
      this.activeSlashes.push(this._makeSlash(xL, TOFU_HY, 0.84, 0.54, 0, telegraph));
      this.activeSlashes.push(this._makeSlash(xR, TOFU_HY, -0.84, 0.54, 0, telegraph));
      this.activeSlashes.push(this._makeSlash(xFar, TOFU_HY + 0.08, 0.94, 0.34, 0, telegraph + 0.08));
      if (Math.random() < 0.45) {
        const x4 = safeX >= 0 ? -1.18 : 1.18;
        this.activeSlashes.push(this._makeSlash(x4, TOFU_HY, -0.76, 0.65, 0, telegraph + 0.14));
      }
      this.chefAnim.glint = 1.0;
      this.attackCooldown = 0.92;
    }
  }

  _addWaterStain(x, z, radius = 0.34) {
    this.waterStains.push({
      x: Math.max(-BOARD_HALF_W + 0.2, Math.min(BOARD_HALF_W - 0.2, x)),
      z,
      r: radius,
    });
    if (this.waterStains.length > 26) {
      this.waterStains.shift();
    }
  }

  _executeSlash(slash) {
    slash.executed = true;
    this.chefAnim.swingTimer = 0.22;
    this.chefAnim.swingSide = slash.x >= 0 ? 1 : -1;

    this.slashArcs.push({
      x: slash.x,
      y: slash.y,
      z: this.tofuZ,
      nx: slash.nx,
      ny: slash.ny,
      nz: slash.nz,
      isCage: slash.isCage,
      halfW: slash.halfW,
      life: 0.18, // Crisp 180ms strike beam flash
      maxLife: 0.18,
      ultimate: this.currentPhase === 5,
    });

    if (this.audio) {
      this.audio.playWhoosh(1.0 + this.currentPhase * 0.08);
    }

    // Handle incoming 3D 4x4 Checkerboard Wireframe Cage collision
    if (slash.isCage) {
      const b = this.tofuBounds;
      const tofuMinX = this.tofuX + b.minX;
      const tofuMaxX = this.tofuX + b.maxX;
      const cageMinX = slash.x - slash.halfW;
      const cageMaxX = slash.x + slash.halfW;
      const overlaps = tofuMaxX > cageMinX + 0.04 && tofuMinX < cageMaxX - 0.04;
      if (overlaps) {
        // Slice along the cage edge or straight through tofu center
        const cutX = Math.max(tofuMinX + 0.08, Math.min(tofuMaxX - 0.08, this.tofuX + (this.tofuX < slash.x ? -0.06 : 0.06)));
        this._applySlicePlane(cutX, TOFU_HY, [1, 0, 0]);
        // Second cross-cut if still alive to feel like dicing
        if (this.state === 'playing') {
          this._applySlicePlane(this.tofuX, TOFU_HY * 1.15, [0.22, 0.97, 0]);
        }
        return;
      }
      // Near-miss graze outside cage rails
      const dist = Math.min(Math.abs(tofuMaxX - cageMinX), Math.abs(tofuMinX - cageMaxX));
      if (dist < 0.24) {
        this._awardGraze(this.tofuX > slash.x ? -0.22 : 0.22);
      }
      return;
    }

    const normal = [slash.nx, slash.ny, slash.nz];
    const didSlice = this._applySlicePlane(slash.x, slash.y, normal);
    if (didSlice) return;

    // Near-miss GRAZE! spark bonus
    const b = this.tofuBounds;
    const cx = this.tofuX + b.cx;
    const cy = b.cy;
    const signedDist = (cx - slash.x) * normal[0] + (cy - slash.y) * normal[1];
    const halfExtent =
      Math.abs(normal[0]) * ((b.maxX - b.minX) * 0.5) +
      Math.abs(normal[1]) * ((b.maxY - b.minY) * 0.5);
    const clearance = Math.abs(signedDist) - halfExtent;

    if (clearance >= -0.02 && clearance < 0.22) {
      this._awardGraze(signedDist > 0 ? -0.25 : 0.25);
    }
  }

  _applySlicePlane(worldCutX, worldCutY, normal) {
    const localPoint = [worldCutX - this.tofuX, worldCutY, 0];
    const res = slicePolyhedron(this.tofuPoly, localPoint, normal);
    if (!res.sliced) return false;

    const keepPos = res.posVolume >= res.negVolume;
    const survivor = keepPos ? res.posPoly : res.negPoly;
    const severed = keepPos ? res.negPoly : res.posPoly;
    const lostVol = keepPos ? res.negVolume : res.posVolume;
    const kickSign = keepPos ? -1 : 1;

    const bounds = computeBounds(survivor);
    const dy = bounds.minY > 0.002 ? -bounds.minY : 0;
    translatePoly(survivor, -bounds.cx, dy, -bounds.cz);
    this.tofuX = Math.max(-STEER_LIMIT, Math.min(STEER_LIMIT, this.tofuX + bounds.cx));
    this.targetX = Math.max(-STEER_LIMIT, Math.min(STEER_LIMIT, this.targetX + bounds.cx * 0.5));

    this.tofuPoly = survivor;
    this.tofuBounds = computeBounds(this.tofuPoly);
    this.tofuMesh = polyToMeshData(this.tofuPoly);

    const newVol = computeVolume(this.tofuPoly);
    this.remainingPct = Math.max(0, Math.min(100, (newVol / this.initialVolume) * 100));
    this.sliceCount += 1;

    // Leave wet dark circular tofu-water stain at real 3D world Z on cutting board!
    this._addWaterStain(this.tofuX + (Math.random() - 0.5) * 0.16, this.tofuZ + (Math.random() - 0.5) * 0.16, 0.28 + Math.random() * 0.16);

    // Spawn severed tumbling slab at real 3D world Z!
    const sevBounds = computeBounds(severed);
    translatePoly(severed, -sevBounds.cx, -sevBounds.cy, -sevBounds.cz);
    this.chunks.push({
      poly: severed,
      mesh: polyToMeshData(severed),
      x: this.tofuX + sevBounds.cx,
      y: Math.max(0.08, sevBounds.cy),
      z: this.tofuZ + sevBounds.cz,
      vx: normal[0] * kickSign * (1.7 + Math.random() * 1.3),
      vy: 1.4 + Math.random() * 1.2,
      vz: (Math.random() - 0.35) * 1.1,
      rx: 0,
      ry: 0,
      rz: 0,
      vrx: (Math.random() - 0.5) * 8,
      vry: (Math.random() - 0.5) * 8,
      vrz: kickSign * (3.8 + Math.random() * 4.5),
      life: 2.4,
      maxLife: 2.4,
    });

    this._spawnParticles(this.tofuX + localPoint[0] * 0.25, TOFU_HY, this.tofuZ, 12, 'crumb');

    this.hitstop = 0.032;
    this.shake = Math.min(1.0, 0.42 + (lostVol / this.initialVolume) * 1.35);
    this.flashAlpha = 0.26;
    this.tofuJiggle = 0.4;
    this.sliceAlertTimer = 0.35; // 0.35s bright coral-red % flash

    if (this.audio) this.audio.playSlice(0.85 + (lostVol / this.initialVolume) * 1.5);

    if (this.remainingPct < DEFEAT_THRESHOLD_PCT) {
      this._triggerDefeat();
    }
    return true;
  }

  _awardGraze(offsetX) {
    this.grazeCount += 1;
    this.score += 150;
    this.grazeBannerTimer = 0.8;
    this._spawnParticles(this.tofuX + offsetX, TOFU_HY, this.tofuZ, 10, 'spark');
    if (this.audio) this.audio.playGraze();
  }

  _spawnParticles(x, y, z, count, kind) {
    for (let i = 0; i < count; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const spd = kind === 'spark' ? (1.8 + Math.random() * 2.6) : (0.7 + Math.random() * 1.9);
      this.particles.push({
        kind,
        x,
        y,
        z,
        vx: Math.cos(a) * spd,
        vy: kind === 'steam' ? (0.42 + Math.random() * 0.45) : (0.85 + Math.random() * 2.0),
        vz: Math.sin(a) * spd * 0.6,
        size: kind === 'spark' ? 0.042 : kind === 'steam' ? 0.14 : 0.052,
        life: kind === 'steam' ? 1.8 : 0.55 + Math.random() * 0.35,
        maxLife: kind === 'steam' ? 1.8 : 0.85,
      });
    }
  }

  _triggerDefeat() {
    this.portalSdk?.gameplayStop?.();
    this.state = 'defeat';
    this.resultTimer = 0;
    this.activeSlashes = [];
    this.iaidoGroup = [];

    // Shatter tofu into 24 uniform small diced tofu cubes across the cutting board!
    this.defeatDice = [];
    for (let i = 0; i < 24; i += 1) {
      const a = (i / 24) * Math.PI * 2 + Math.random() * 0.4;
      const spd = 0.6 + Math.random() * 2.2;
      this.defeatDice.push({
        x: this.tofuX + (Math.random() - 0.5) * 0.32,
        y: 0.08 + Math.random() * 0.34,
        z: this.tofuZ + (Math.random() - 0.5) * 0.28,
        vx: Math.cos(a) * spd,
        vy: 1.2 + Math.random() * 1.8,
        vz: Math.sin(a) * spd,
        rx: Math.random() * Math.PI,
        ry: Math.random() * Math.PI,
        rz: Math.random() * Math.PI,
        vrx: (Math.random() - 0.5) * 10,
        vry: (Math.random() - 0.5) * 10,
        vrz: (Math.random() - 0.5) * 10,
        size: 0.095 + Math.random() * 0.025,
      });
    }

    // Miso soup floating tofu cubes
    this.misoCubes = [];
    for (let i = 0; i < 16; i += 1) {
      const a = (i / 16) * Math.PI * 2 + Math.random() * 0.3;
      const r = 0.16 + Math.random() * 0.58;
      this.misoCubes.push({
        x: Math.cos(a) * r,
        z: Math.sin(a) * r,
        size: 0.09 + Math.random() * 0.04,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI,
      });
    }
    if (this.audio) {
      this.audio.stopAmbience();
      this.audio.playDefeatSplash();
    }
    this._recordRunOutcome(false);
  }

  _triggerVictory() {
    this.portalSdk?.gameplayStop?.();
    this.portalSdk?.happytime?.();
    this.state = 'victory';
    this.distanceTraveled = TOTAL_DISTANCE_CM;
    this.distanceRemaining = 0;
    this.tofuZ = -WORLD_TRAVEL_LEN;
    this.resultTimer = 0;
    this.koImpactPlayed = false;
    this.activeSlashes = [];
    this.iaidoGroup = [];

    const mult = this.difficulty === 'extreme' ? 1.6 : this.difficulty === 'hard' ? 1.3 : 1.0;
    this.score = Math.round((this.score + this.remainingPct * 60 + 2500) * mult);

    if (this.audio) this.audio.stopAmbience();
    this._recordRunOutcome(true);
  }

  _recordRunOutcome(cleared) {
    if (this.isPractice) return;

    this.savedState.totalRuns = (this.savedState.totalRuns || 0) + 1;
    if (cleared) {
      this.savedState.totalClears = (this.savedState.totalClears || 0) + 1;
      this.savedState.segments[300] = (this.savedState.segments[300] || 0) + 1;
    }

    const modeRec = this.savedState.modes[this.difficulty] || {
      bestCm: 0, bestPct: 0, bestScore: 0, cleared: false,
    };
    const dist = Math.round(this.distanceTraveled);
    if (dist > modeRec.bestCm) modeRec.bestCm = dist;
    if (cleared && this.remainingPct > modeRec.bestPct) {
      modeRec.bestPct = Number(this.remainingPct.toFixed(1));
    }
    if (this.score > modeRec.bestScore) modeRec.bestScore = Math.round(this.score);
    if (cleared) modeRec.cleared = true;
    this.savedState.modes[this.difficulty] = modeRec;

    if (this.storage) {
      this.storage.saveState(this.savedState, true);
      if (this.score > 0) {
        this.storage.submitScore(Math.round(this.score), 10).then((res) => {
          if (res && res.ok) {
            this.leaderboardEntries = res.entries || [];
            this.leaderboardUserRank = res.userRank ?? null;
          }
        });
      }
    }
  }

  update(rawDt) {
    if (this.adPaused) return;

    const dt = Math.min(0.05, Math.max(0, Number(rawDt) || 0));
    this.time += dt;

    this.shake = Math.max(0, this.shake - dt * 2.8);
    this.flashAlpha = Math.max(0, this.flashAlpha - dt * 2.4);
    this.grazeBannerTimer = Math.max(0, this.grazeBannerTimer - dt);
    this.sliceAlertTimer = Math.max(0, this.sliceAlertTimer - dt);
    this.tofuJiggle = Math.max(0, this.tofuJiggle - dt * 4.5);
    this.chefAnim.swingTimer = Math.max(0, this.chefAnim.swingTimer - dt);
    this.chefAnim.glint = Math.max(0, this.chefAnim.glint - dt * 1.4);

    if (this.phaseBanner) {
      this.phaseBanner.timer -= dt;
      if (this.phaseBanner.timer <= 0) this.phaseBanner = null;
    }

    for (let i = this.chunks.length - 1; i >= 0; i -= 1) {
      const c = this.chunks[i];
      c.life -= dt;
      if (c.life <= 0) {
        this.chunks.splice(i, 1);
        continue;
      }
      c.vy -= 9.8 * dt;
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.z += c.vz * dt;
      c.rx += c.vrx * dt;
      c.ry += c.vry * dt;
      c.rz += c.vrz * dt;
      if (c.y < 0.06 && Math.abs(c.x) < BOARD_HALF_W + 0.15) {
        c.y = 0.06;
        c.vy = Math.abs(c.vy) * 0.32;
        c.vx *= 0.78;
        c.vz *= 0.78;
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i -= 1) {
      const pt = this.particles[i];
      pt.life -= dt;
      if (pt.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      if (pt.kind !== 'steam') pt.vy -= 6.5 * dt;
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.z += pt.vz * dt;
    }

    for (let i = this.slashArcs.length - 1; i >= 0; i -= 1) {
      this.slashArcs[i].life -= dt;
      if (this.slashArcs[i].life <= 0) this.slashArcs.splice(i, 1);
    }

    if (this.state === 'title') {
      this.tofuX = Math.sin(this.time * 0.85) * 0.12;
      this.tofuZ = 0;
      this.tofuTilt = 0;
      return;
    }

    if (this.state === 'defeat') {
      this.resultTimer += dt;
      // Update shattered diced tofu cubes during initial 0.95s shatter beat
      if (this.resultTimer < 1.1) {
        for (let i = 0; i < this.defeatDice.length; i += 1) {
          const d = this.defeatDice[i];
          d.vy -= 9.8 * dt;
          d.x += d.vx * dt;
          d.y += d.vy * dt;
          d.z += d.vz * dt;
          d.rx += d.vrx * dt;
          d.ry += d.vry * dt;
          d.rz += d.vrz * dt;
          if (d.y < d.size * 0.5 && Math.abs(d.x) < BOARD_HALF_W + 0.1) {
            d.y = d.size * 0.5;
            d.vy = Math.abs(d.vy) * 0.28;
            d.vx *= 0.78;
            d.vz *= 0.78;
          }
        }
      } else if (Math.random() < dt * 8) {
        this._spawnParticles((Math.random() - 0.5) * 0.65, 0.35, (Math.random() - 0.5) * 0.65, 1, 'steam');
      }
      return;
    }

    if (this.state === 'victory') {
      this.resultTimer += dt;
      if (!this.koImpactPlayed && this.resultTimer >= 0.42) {
        this.koImpactPlayed = true;
        this.shake = 0.85;
        this.flashAlpha = 0.45;
        this.chefAnim.koRecoil = 1.0;
        this._spawnParticles(0, 1.85, CHEF_WORLD_Z + 0.3, 18, 'spark');
        if (this.audio) this.audio.playVictoryKO();
      }
      return;
    }

    // --- PLAYING STATE ---
    if (this.modal) return;

    if (this.hitstop > 0) {
      this.hitstop = Math.max(0, this.hitstop - dt);
      return;
    }

    let keyDir = 0;
    if (this.keys.has('ArrowLeft') || this.keys.has('KeyA')) keyDir -= 1;
    if (this.keys.has('ArrowRight') || this.keys.has('KeyD')) keyDir += 1;
    if (keyDir !== 0) {
      this.targetX = Math.max(
        -STEER_LIMIT,
        Math.min(STEER_LIMIT, this.targetX + keyDir * 3.1 * this.sensitivity * dt)
      );
    }

    const prevX = this.tofuX;
    const followRate = Math.min(1, dt * 18.0);
    this.tofuX += (this.targetX - this.tofuX) * followRate;
    this.tofuVx = dt > 1e-4 ? (this.tofuX - prevX) / dt : 0;
    // Crisp glide with subtle micro-tilt <= 0.04 rad
    this.tofuTilt = Math.max(-0.04, Math.min(0.04, -this.tofuVx * 0.008));

    // True 3D forward travel along -Z (0 -> -16.5)
    this.distanceTraveled = Math.min(TOTAL_DISTANCE_CM, this.distanceTraveled + ADVANCE_SPEED_CM_S * dt);
    this.distanceRemaining = Math.max(0, TOTAL_DISTANCE_CM - this.distanceTraveled);
    this.tofuZ = -(this.distanceTraveled / TOTAL_DISTANCE_CM) * WORLD_TRAVEL_LEN;
    this.score += ADVANCE_SPEED_CM_S * dt * (10 + this.currentPhase * 3);

    const nextSeg = this.lastSegmentMarked + 50;
    if (nextSeg <= 250 && this.distanceTraveled >= nextSeg) {
      this.lastSegmentMarked = nextSeg;
      if (!this.isPractice) {
        this.savedState.segments[nextSeg] = (this.savedState.segments[nextSeg] || 0) + 1;
        if (this.storage) this.storage.saveState(this.savedState);
      }
    }

    const nextPhase = Math.min(5, Math.floor(this.distanceTraveled / 50));
    if (nextPhase !== this.currentPhase) {
      this.currentPhase = nextPhase;
      this._triggerPhaseBanner(nextPhase);
      if (nextPhase >= 2) this.chefAnim.dualKnives = true;
      if (this.audio) this.audio.playUnsheathe(1.1);
    }

    const targetUlt = this.currentPhase === 5 ? 1.0 : 0;
    this.ultimateBlend += (targetUlt - this.ultimateBlend) * Math.min(1, dt * 2.2);

    const meta = PHASE_META[this.currentPhase];
    this.taikoTimer -= dt;
    if (this.taikoTimer <= 0) {
      this.taikoTimer = meta.taikoInterval;
      this.taikoBeat += 1;
      if (this.audio) this.audio.playTaiko(this.currentPhase, this.taikoBeat % 4 === 0);
    }

    if (this.distanceTraveled >= TOTAL_DISTANCE_CM) {
      this._triggerVictory();
      return;
    }

    this.attackCooldown -= dt;
    if (this.attackCooldown <= 0 && this.distanceRemaining > 12) {
      this._spawnWaveForPhase();
    }

    if (this.difficulty === 'hard' && this.iaidoGroup.length > 0) {
      this.iaidoDetonateTimer -= dt;
      if (!this.iaidoClicked && this.iaidoDetonateTimer <= 0.32) {
        this.iaidoClicked = true;
        if (this.audio) this.audio.playIaidoClick();
      }
    }

    for (let i = this.activeSlashes.length - 1; i >= 0; i -= 1) {
      const s = this.activeSlashes[i];
      s.elapsed += dt;
      if (s.isCage) {
        const t = Math.max(0, Math.min(1, s.elapsed / Math.max(0.05, s.telegraph)));
        s.currentZ = s.startZ + (this.tofuZ - s.startZ) * t;
      }
      if (s.elapsed >= s.telegraph && !s.executed) {
        this._executeSlash(s);
        this.activeSlashes.splice(i, 1);
        if (this.state !== 'playing') return;
      }
    }
    if (this.activeSlashes.length === 0) {
      this.iaidoGroup = [];
    }
  }
}
