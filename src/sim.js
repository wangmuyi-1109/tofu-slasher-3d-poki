/**
 * Tofu Slasher 3D — Core Gameplay Simulation & 6-Phase Progression (Web Portal Edition)
 * 300 cm -> 0 cm (~55-60s full run), 3 difficulty modes (CHEF/Normal, IAIDO/Hard, 3-BLADE/Extreme),
 * genuine 3D convex polyhedron slicing, severed chunks, graze sparks, hitstop,
 * Practice Stage Jump, Portal SDK lifecycle (Poki v2 / CrazyGames v3 / Yandex v2 / itch.io),
 * and 2 opt-in rewarded ad placements (REVIVE 50% TOFU + 2x SCORE BONUS).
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
export const ADVANCE_SPEED_CM_S = 5.2; // 300 / 5.2 = 57.7s full run
export const DEFEAT_THRESHOLD_PCT = 10.0;

const REVIVE_SCALE = Math.cbrt(0.5); // Exact 50.0% volume tofu block

export const PHASE_META = [
  {
    index: 0,
    minCm: 0,
    maxCm: 50,
    enTitle: 'PHASE 1 · 0–50 CM',
    enSub: 'RAM THE CHEF WITH YOUR CORNER!',
    zhTitle: '第一阶段 · 0–50 CM',
    zhSub: '用豆腐角撞飞大厨！',
    taikoInterval: 0.78,
  },
  {
    index: 1,
    minCm: 50,
    maxCm: 100,
    enTitle: 'PHASE 2 · 50–100 CM',
    enSub: 'THE BLADE ACCELERATES',
    zhTitle: '第二阶段 · 50–100 CM',
    zhSub: '刀速加快！',
    taikoInterval: 0.64,
  },
  {
    index: 2,
    minCm: 100,
    maxCm: 150,
    enTitle: 'PHASE 3 · 100–150 CM',
    enSub: "A SECOND KNIFE APPEARS — DON'T GET DICED!",
    zhTitle: '第三阶段 · 100–150 CM',
    zhSub: '双刀出鞘——别被切丁！',
    taikoInterval: 0.56,
  },
  {
    index: 3,
    minCm: 150,
    maxCm: 200,
    enTitle: 'PHASE 4 · 150–200 CM',
    enSub: 'PHANTOM CUTS',
    zhTitle: '第四阶段 · 150–200 CM',
    zhSub: '隐形幻影斩！',
    taikoInterval: 0.50,
  },
  {
    index: 4,
    minCm: 200,
    maxCm: 250,
    enTitle: 'PHASE 5 · 200–250 CM',
    enSub: 'BLADE STORM',
    zhTitle: '第五阶段 · 200–250 CM',
    zhSub: '疾风乱斩！',
    taikoInterval: 0.43,
  },
  {
    index: 5,
    minCm: 250,
    maxCm: 300,
    enTitle: 'FINAL 50 CM',
    enSub: 'KITCHEN BREAKER!',
    zhTitle: '最后 50 厘米',
    zhSub: '厨房粉碎奥义！',
    taikoInterval: 0.36,
  },
];

export function normalizeConfig(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  const difficulty = ['normal', 'hard', 'extreme'].includes(src.difficulty) ? src.difficulty : 'normal';
  const language = src.language === 'zh' ? 'zh' : 'en';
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
    this.tofuPoly = createTofuBox(0.42, 0.28, 0.42);
    this.initialVolume = computeVolume(this.tofuPoly);
    this.tofuMesh = polyToMeshData(this.tofuPoly);
    this.tofuBounds = computeBounds(this.tofuPoly);
    this.remainingPct = 100.0;
    this.tofuX = 0;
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
    this.attackCooldown = 1.1;
    this.activeSlashes = [];
    this.slashArcs = [];
    this.iaidoGroup = [];
    this.iaidoDetonateTimer = 0;
    this.iaidoClicked = false;
    this.diceCageAlpha = 0;
    this.diceCagePhase = 0;
    this.taikoTimer = 0.5;
    this.taikoBeat = 0;
    this.attackSerial = 0;

    // Physics chunks & particles
    this.chunks = [];
    this.particles = [];

    // Victory / Defeat animation timers
    this.resultTimer = 0;
    this.koImpactPlayed = false;
    this.misoCubes = [];

    // Input state
    this.keys = new Set();

    // Persistence & leaderboard
    this.savedState = createDefaultSavedState();
    this.leaderboardEntries = [];
    this.leaderboardUserRank = null;
    this.leaderboardLoading = false;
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
    if (saved.language === 'zh' || saved.language === 'en') {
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
    this.language = this.language === 'en' ? 'zh' : 'en';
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
    this.chunks = [];
    this.particles = [];
    this.diceCageAlpha = 0;
    this.ultimateBlend = 0;
    this._resetTofu();
    if (this.audio) this.audio.stopAmbience();
  }

  _resetTofu(scale = 1.0) {
    this.tofuPoly = createTofuBox(0.42 * scale, 0.28 * scale, 0.42 * scale);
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
    this.currentPhase = Math.min(5, Math.floor(this.distanceTraveled / 50));
    this.lastSegmentMarked = Math.floor(this.distanceTraveled / 50) * 50;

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
    this.chunks = [];
    this.particles = [];
    this.diceCageAlpha = this.currentPhase === 2 ? 0.7 : 0;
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

    this._triggerPhaseBanner(this.currentPhase);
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

  /**
   * Natural-break midgame ad between runs (respects >= 75s cooldown).
   */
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

  /**
   * Rewarded Ad #1: REVIVE (50% TOFU) on Defeat screen (once per run).
   * Restores a fresh 50% volume tofu block at current distance to keep pushing to the Chef!
   */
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
      this._resetTofu(REVIVE_SCALE); // Fresh 50% tofu block!
      this.activeSlashes = [];
      this.slashArcs = [];
      this.iaidoGroup = [];
      this.misoCubes = [];
      this.attackCooldown = 1.35; // Brief safe grace before next wave
      this.flashAlpha = 0.25;
      this.tofuJiggle = 0.85;
      if (this.audio) {
        this.audio.unlock();
        this.audio.startAmbience();
        this.audio.playUnsheathe(0.95);
      }
      this.portalSdk?.gameplayStart?.();
    }
    return res;
  }

  /**
   * Rewarded Ad #2: 2x SCORE BONUS on Victory / Defeat Result screen (once per run).
   */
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
      enTitle: meta.enTitle,
      enSub: meta.enSub,
      zhTitle: meta.zhTitle,
      zhSub: meta.zhSub,
      timer: 2.35,
      maxTimer: 2.35,
    };
  }

  _makeSlash(x, y, nx, ny, nz, telegraph, phantom = false, iaido = false) {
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
      phantom,
      iaido,
      executed: false,
    };
  }

  _spawnWaveForPhase() {
    const p = this.currentPhase;
    const mode = this.difficulty;

    const aimX = Math.max(-1.05, Math.min(1.05, this.tofuX + (Math.random() - 0.5) * 0.45));

    if (mode === 'hard') {
      const count = p < 2 ? 2 : p < 4 ? 3 : 4;
      const baseTelegraph = Math.max(0.55, 0.92 - p * 0.06);
      this.iaidoGroup = [];
      this.iaidoClicked = false;
      this.iaidoDetonateTimer = baseTelegraph + count * 0.24;

      const usedX = [];
      for (let i = 0; i < count; i += 1) {
        let sx = i === 0 ? aimX : (Math.random() * 2 - 1) * 1.1;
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
        const sl = this._makeSlash(sx, 0.28, nx, ny, 0, this.iaidoDetonateTimer, false, true);
        this.iaidoGroup.push(sl);
        this.activeSlashes.push(sl);
      }
      this.chefAnim.glint = 0.75;
      if (this.audio) this.audio.playUnsheathe(0.85);
      this.attackCooldown = this.iaidoDetonateTimer + Math.max(0.55, 0.95 - p * 0.07);
      return;
    }

    if (mode === 'extreme') {
      const gapX = (Math.random() * 2 - 1) * 0.85;
      const gapHalf = Math.max(0.46, 0.56 - p * 0.015);
      const telegraph = Math.max(0.62, 0.95 - p * 0.055);
      const fan = Math.random() < 0.5;
      const positions = [gapX - gapHalf - 0.16, gapX + gapHalf + 0.16];
      const thirdX = gapX >= 0 ? Math.max(-1.28, gapX - gapHalf - 0.78) : Math.min(1.28, gapX + gapHalf + 0.78);
      positions.push(thirdX);

      for (let i = 0; i < 3; i += 1) {
        const tilt = fan ? (i - 1) * 0.38 : 0;
        const sl = this._makeSlash(
          positions[i],
          0.28,
          Math.cos(tilt),
          Math.sin(tilt),
          0,
          telegraph,
          p === 3,
          false
        );
        this.activeSlashes.push(sl);
      }
      this.chefAnim.glint = 0.8;
      if (this.audio) this.audio.playUnsheathe(0.9);
      this.attackCooldown = telegraph + Math.max(0.42, 0.72 - p * 0.05);
      return;
    }

    // NORMAL MODE: 6 Classic Phases
    if (p === 0) {
      const r = Math.random();
      let nx = 1; let ny = 0;
      if (r < 0.35) { nx = 0.82; ny = 0.57; }
      else if (r < 0.7) { nx = -0.82; ny = 0.57; }
      const telegraph = 0.98;
      this.activeSlashes.push(this._makeSlash(aimX, 0.28, nx, ny, 0, telegraph, false, false));
      this.chefAnim.glint = 0.45;
      this.attackCooldown = 1.28;
    } else if (p === 1) {
      const r = Math.random();
      let nx = 1; let ny = 0;
      if (r < 0.4) { nx = 0.76; ny = 0.65; }
      else if (r < 0.8) { nx = -0.76; ny = 0.65; }
      const telegraph = 0.76;
      this.activeSlashes.push(this._makeSlash(aimX, 0.28, nx, ny, 0, telegraph, false, false));
      this.chefAnim.glint = 0.55;
      this.attackCooldown = 0.94;
    } else if (p === 2) {
      const safeX = (Math.random() * 2 - 1) * 0.82;
      const telegraph = 0.84;
      this.activeSlashes.push(this._makeSlash(safeX - 0.58, 0.28, 1, 0, 0, telegraph, false, false));
      this.activeSlashes.push(this._makeSlash(safeX + 0.58, 0.28, 1, 0, 0, telegraph, false, false));
      if (Math.random() < 0.45) {
        const diagSide = safeX > 0 ? -0.72 : 0.72;
        this.activeSlashes.push(this._makeSlash(diagSide, 0.30, diagSide > 0 ? -0.72 : 0.72, 0.69, 0, telegraph + 0.12, false, false));
      }
      this.chefAnim.glint = 0.65;
      this.attackCooldown = 1.05;
    } else if (p === 3) {
      const telegraph = 0.86;
      const r = Math.random();
      const nx = r < 0.35 ? 0.78 : r < 0.7 ? -0.78 : 1;
      const ny = nx === 1 ? 0 : 0.62;
      this.activeSlashes.push(this._makeSlash(aimX, 0.28, nx, ny, 0, telegraph, true, false));
      if (Math.random() < 0.4) {
        const secondX = aimX > 0 ? aimX - 0.88 : aimX + 0.88;
        this.activeSlashes.push(this._makeSlash(secondX, 0.28, 1, 0, 0, telegraph + 0.14, true, false));
      }
      this.chefAnim.glint = 0.75;
      this.attackCooldown = 0.98;
    } else if (p === 4) {
      const telegraph = 0.64;
      const side = (this.attackSerial % 2 === 0 ? 1 : -1);
      const x1 = Math.max(-1.05, Math.min(1.05, aimX));
      const x2 = Math.max(-1.15, Math.min(1.15, x1 + side * 0.75));
      this.activeSlashes.push(this._makeSlash(x1, 0.28, 0.82 * side, 0.57, 0, telegraph, false, false));
      this.activeSlashes.push(this._makeSlash(x2, 0.28, -0.82 * side, 0.57, 0, telegraph + 0.22, false, false));
      this.chefAnim.glint = 0.8;
      this.attackCooldown = 0.82;
    } else {
      const telegraph = 0.72;
      const safeX = (Math.random() * 2 - 1) * 0.85;
      this.activeSlashes.push(this._makeSlash(safeX - 0.56, 0.28, 0.86, 0.51, 0, telegraph, false, false));
      this.activeSlashes.push(this._makeSlash(safeX + 0.56, 0.28, -0.86, 0.51, 0, telegraph, false, false));
      if (Math.random() < 0.38) {
        this.activeSlashes.push(this._makeSlash(safeX, 0.44, 0.22, 0.97, 0, telegraph + 0.18, false, false));
      }
      this.chefAnim.glint = 1.0;
      this.attackCooldown = 0.86;
    }
  }

  _executeSlash(slash) {
    slash.executed = true;
    this.chefAnim.swingTimer = 0.24;
    this.chefAnim.swingSide = slash.x >= 0 ? 1 : -1;

    this.slashArcs.push({
      x: slash.x,
      y: slash.y,
      nx: slash.nx,
      ny: slash.ny,
      nz: slash.nz,
      life: 0.26,
      maxLife: 0.26,
      ultimate: this.currentPhase === 5,
    });

    if (this.audio) {
      this.audio.playWhoosh(1.0 + this.currentPhase * 0.08);
    }

    const localPoint = [slash.x - this.tofuX, slash.y, 0];
    const normal = [slash.nx, slash.ny, slash.nz];

    const res = slicePolyhedron(this.tofuPoly, localPoint, normal);
    if (res.sliced) {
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

      const sevBounds = computeBounds(severed);
      translatePoly(severed, -sevBounds.cx, -sevBounds.cy, -sevBounds.cz);
      this.chunks.push({
        poly: severed,
        mesh: polyToMeshData(severed),
        x: this.tofuX + sevBounds.cx,
        y: Math.max(0.08, sevBounds.cy),
        z: sevBounds.cz,
        vx: normal[0] * kickSign * (1.8 + Math.random() * 1.4),
        vy: 1.5 + Math.random() * 1.3,
        vz: (Math.random() - 0.35) * 1.4,
        rx: 0,
        ry: 0,
        rz: 0,
        vrx: (Math.random() - 0.5) * 9,
        vry: (Math.random() - 0.5) * 9,
        vrz: kickSign * (4 + Math.random() * 5),
        life: 1.45,
        maxLife: 1.45,
      });

      this._spawnParticles(this.tofuX + localPoint[0] * 0.25, 0.28, 0, 14, 'crumb');

      this.hitstop = 0.035;
      this.shake = Math.min(1.0, 0.45 + (lostVol / this.initialVolume) * 1.4);
      this.flashAlpha = 0.32;
      this.tofuJiggle = 1.0;
      this.sliceAlertTimer = 0.55;

      if (this.audio) this.audio.playSlice(0.85 + (lostVol / this.initialVolume) * 1.5);

      if (this.remainingPct < DEFEAT_THRESHOLD_PCT) {
        this._triggerDefeat();
      }
      return;
    }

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
      this.grazeCount += 1;
      this.score += 150;
      this.grazeBannerTimer = 0.85;
      this._spawnParticles(this.tofuX + (signedDist > 0 ? -0.25 : 0.25), 0.32, 0, 10, 'spark');
      if (this.audio) this.audio.playGraze();
    }
  }

  _spawnParticles(x, y, z, count, kind) {
    for (let i = 0; i < count; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const spd = kind === 'spark' ? (1.8 + Math.random() * 2.8) : (0.7 + Math.random() * 2.0);
      this.particles.push({
        kind,
        x,
        y,
        z,
        vx: Math.cos(a) * spd,
        vy: kind === 'steam' ? (0.45 + Math.random() * 0.5) : (0.9 + Math.random() * 2.2),
        vz: Math.sin(a) * spd * 0.6,
        size: kind === 'spark' ? 0.045 : kind === 'steam' ? 0.14 : 0.055,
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
    this.diceCageAlpha = 0;
    this.misoCubes = [];
    for (let i = 0; i < 14; i += 1) {
      const a = (i / 14) * Math.PI * 2 + Math.random() * 0.3;
      const r = 0.18 + Math.random() * 0.58;
      this.misoCubes.push({
        x: Math.cos(a) * r,
        z: Math.sin(a) * r,
        size: 0.09 + Math.random() * 0.05,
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
    this.resultTimer = 0;
    this.koImpactPlayed = false;
    this.activeSlashes = [];
    this.iaidoGroup = [];
    this.diceCageAlpha = 0;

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
    this.flashAlpha = Math.max(0, this.flashAlpha - dt * 2.2);
    this.grazeBannerTimer = Math.max(0, this.grazeBannerTimer - dt);
    this.sliceAlertTimer = Math.max(0, this.sliceAlertTimer - dt);
    this.tofuJiggle = Math.max(0, this.tofuJiggle - dt * 3.8);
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
        c.vy = Math.abs(c.vy) * 0.34;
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
      this.tofuX = Math.sin(this.time * 1.1) * 0.18;
      this.tofuTilt = Math.cos(this.time * 1.1) * 0.04;
      return;
    }

    if (this.state === 'defeat') {
      this.resultTimer += dt;
      if (Math.random() < dt * 8) {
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
        this._spawnParticles(0, 1.55, -2.0, 18, 'spark');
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
    this.tofuTilt = Math.max(-0.24, Math.min(0.24, -this.tofuVx * 0.045));

    this.distanceTraveled = Math.min(TOTAL_DISTANCE_CM, this.distanceTraveled + ADVANCE_SPEED_CM_S * dt);
    this.distanceRemaining = Math.max(0, TOTAL_DISTANCE_CM - this.distanceTraveled);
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

    const targetCage = this.currentPhase === 2 ? 0.85 : 0;
    this.diceCageAlpha += (targetCage - this.diceCageAlpha) * Math.min(1, dt * 3.2);
    this.diceCagePhase += dt * 1.5;

    const targetUlt = this.currentPhase === 5 ? 1.0 : 0;
    this.ultimateBlend += (targetUlt - this.ultimateBlend) * Math.min(1, dt * 2.5);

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
