/**
 * Tofu Slasher 3D — Web Portal Local Storage & Leaderboard Manager
 * Pure localStorage + optional PortalSDKAdapter data sync + safe in-memory fallback.
 */

const LOCAL_STATE_KEY = 'tofu_slasher_3d_portal_state_v1';
const LOCAL_BOARD_KEY = 'tofu_slasher_3d_portal_board_v1';

const DEFAULT_FALLBACK_BOARD = [
  { rank: 1, username: 'KINU_MASTER', score: 11850 },
  { rank: 2, username: 'HINOKI_EDGE', score: 9640 },
  { rank: 3, username: 'IAIDO_TOFU', score: 7820 },
  { rank: 4, username: 'MISO_SURVIVOR', score: 5410 },
  { rank: 5, username: 'SILK_CORNER', score: 3890 },
];

export function createDefaultSavedState() {
  return {
    language: 'en',
    muted: false,
    modes: {
      normal: { bestCm: 0, bestPct: 0, bestScore: 0, cleared: false },
      hard: { bestCm: 0, bestPct: 0, bestScore: 0, cleared: false },
      extreme: { bestCm: 0, bestPct: 0, bestScore: 0, cleared: false },
    },
    segments: { 50: 0, 100: 0, 150: 0, 200: 0, 250: 0, 300: 0 },
    totalRuns: 0,
    totalClears: 0,
  };
}

export class PortalStorage {
  constructor(portalSdk = null) {
    this.portalSdk = portalSdk;
    this.saveTimer = null;
    this.pendingState = null;
    this.disposed = false;
    this.memoryState = createDefaultSavedState();
    this.memoryBoard = DEFAULT_FALLBACK_BOARD.map((e) => ({ ...e }));
    this._hydrate();
  }

  _readRaw(key) {
    if (this.portalSdk && typeof this.portalSdk.getItem === 'function') {
      const val = this.portalSdk.getItem(key);
      if (val !== null && val !== undefined) return val;
    }
    try {
      if (typeof globalThis !== 'undefined' && globalThis.localStorage) {
        return globalThis.localStorage.getItem(key);
      }
    } catch (_err) {
      // Blocked in sandboxed iframe
    }
    return null;
  }

  _writeRaw(key, value) {
    if (this.portalSdk && typeof this.portalSdk.setItem === 'function') {
      this.portalSdk.setItem(key, value);
      return;
    }
    try {
      if (typeof globalThis !== 'undefined' && globalThis.localStorage) {
        globalThis.localStorage.setItem(key, value);
      }
    } catch (_err) {
      // Ignore quota / sandbox errors
    }
  }

  _hydrate() {
    try {
      const rawState = this._readRaw(LOCAL_STATE_KEY);
      if (rawState) {
        const parsed = JSON.parse(rawState);
        if (parsed && typeof parsed === 'object') {
          this.memoryState = this._mergeState(parsed);
        }
      }
      const rawBoard = this._readRaw(LOCAL_BOARD_KEY);
      if (rawBoard) {
        const parsedBoard = JSON.parse(rawBoard);
        if (Array.isArray(parsedBoard) && parsedBoard.length > 0) {
          this.memoryBoard = parsedBoard;
        }
      }
    } catch (_err) {
      // Ignore corrupt saved data
    }
  }

  _mergeState(incoming) {
    const base = createDefaultSavedState();
    if (!incoming || typeof incoming !== 'object') return base;
    if (incoming.language === 'zh' || incoming.language === 'en') base.language = incoming.language;
    if (typeof incoming.muted === 'boolean') base.muted = incoming.muted;
    if (typeof incoming.totalRuns === 'number') base.totalRuns = incoming.totalRuns;
    if (typeof incoming.totalClears === 'number') base.totalClears = incoming.totalClears;

    if (incoming.modes && typeof incoming.modes === 'object') {
      for (const m of ['normal', 'hard', 'extreme']) {
        const src = incoming.modes[m];
        if (src && typeof src === 'object') {
          base.modes[m] = {
            bestCm: Math.max(0, Number(src.bestCm) || 0),
            bestPct: Math.max(0, Number(src.bestPct) || 0),
            bestScore: Math.max(0, Number(src.bestScore) || 0),
            cleared: Boolean(src.cleared),
          };
        }
      }
    }

    if (incoming.segments && typeof incoming.segments === 'object') {
      for (const k of [50, 100, 150, 200, 250, 300]) {
        base.segments[k] = Math.max(0, Number(incoming.segments[k]) || 0);
      }
    }
    return base;
  }

  _sortedBoard(limit = 10) {
    const list = this.memoryBoard.slice().sort((a, b) => b.score - a.score);
    list.forEach((entry, idx) => {
      entry.rank = idx + 1;
    });
    const you = list.find((e) => e.username === 'YOU');
    return {
      ok: true,
      entries: list.slice(0, limit),
      userRank: you ? you.rank : null,
    };
  }

  async loadState() {
    if (this.disposed) return { ok: false, state: null };
    return { ok: true, state: this._mergeState(this.memoryState) };
  }

  saveState(state, immediate = false) {
    if (this.disposed || !state || typeof state !== 'object') {
      return Promise.resolve({ ok: false });
    }
    const merged = this._mergeState(state);
    this.memoryState = merged;
    this.pendingState = merged;

    if (this.saveTimer) {
      clearTimeout(this.saveTimer);
      this.saveTimer = null;
    }

    if (immediate) {
      const payload = this.pendingState;
      this.pendingState = null;
      this._writeRaw(LOCAL_STATE_KEY, JSON.stringify(payload));
      return Promise.resolve({ ok: true });
    }

    return new Promise((resolve) => {
      this.saveTimer = setTimeout(() => {
        this.saveTimer = null;
        if (this.disposed || !this.pendingState) {
          resolve({ ok: false });
          return;
        }
        const payload = this.pendingState;
        this.pendingState = null;
        this._writeRaw(LOCAL_STATE_KEY, JSON.stringify(payload));
        resolve({ ok: true });
      }, 280);
    });
  }

  async submitScore(score, limit = 10) {
    const cleanScore = Math.max(0, Math.floor(Number(score) || 0));
    if (cleanScore <= 0) return this.fetchLeaderboard(limit);

    const existing = this.memoryBoard.find((e) => e.username === 'YOU');
    if (existing) existing.score = Math.max(existing.score, cleanScore);
    else this.memoryBoard.push({ rank: 0, username: 'YOU', score: cleanScore });
    this._writeRaw(LOCAL_BOARD_KEY, JSON.stringify(this.memoryBoard));
    return this._sortedBoard(limit);
  }

  async fetchLeaderboard(limit = 10) {
    return this._sortedBoard(limit);
  }

  dispose() {
    this.disposed = true;
    if (this.saveTimer) {
      clearTimeout(this.saveTimer);
      this.saveTimer = null;
    }
    this.pendingState = null;
  }
}
