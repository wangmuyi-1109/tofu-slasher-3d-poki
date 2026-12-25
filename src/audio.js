/**
 * Tofu Slasher 3D — Procedural Web Audio Synthesizer (Web Portal Edition)
 * Zero external audio assets: blade unsheathe SHING, whoosh slash, wet tofu THWACK-SQUELCH,
 * Iaido sheath-click KACHINK, graze chime, escalating taiko drums, izakaya sizzle ambience,
 * Miso Soup defeat SPLASH, and Chef Headbutt KO BONK + GONG.
 *
 * Includes strict portal ad mute (adMuted) & SDK settings mute (sdkMuted) layered independently
 * from user mute preference so ads ALWAYS silence audio and cleanly restore afterward.
 */

export class TofuAudio {
  constructor(soundEnabled = true) {
    this.userMuted = !soundEnabled;
    this.adMuted = false;
    this.sdkMuted = false;
    this.hiddenMuted = false;
    this.ctx = null;
    this.masterGain = null;
    this.noiseBuffer = null;
    this.sizzleNode = null;
    this.sizzleGain = null;
    this.disposed = false;
  }

  get muted() {
    return this.userMuted || this.adMuted || this.sdkMuted || this.hiddenMuted;
  }

  isAudible() {
    return !this.disposed && !this.muted;
  }

  _applyMasterGain() {
    if (this.masterGain && this.ctx) {
      try {
        const target = this.muted ? 0 : 0.65;
        this.masterGain.gain.cancelScheduledValues?.(this.ctx.currentTime);
        this.masterGain.gain.setValueAtTime(target, this.ctx.currentTime);
      } catch (_err) {
        // Ignore
      }
    }
    if (this.muted) {
      this.stopAmbience();
    }
  }

  _ensureContext() {
    if (this.disposed || this.muted) return null;
    if (!this.ctx) {
      const AC =
        (typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext)) ||
        null;
      if (!AC) return null;
      try {
        this.ctx = new AC();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.65;
        this.masterGain.connect(this.ctx.destination);
        this.noiseBuffer = this._createNoiseBuffer(this.ctx, 1.5);
      } catch (_err) {
        this.ctx = null;
        return null;
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _createNoiseBuffer(ctx, seconds) {
    const len = Math.max(1, Math.floor(ctx.sampleRate * seconds));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }
    return buf;
  }

  unlock() {
    this._ensureContext();
  }

  setMuted(muted) {
    this.userMuted = Boolean(muted);
    this._applyMasterGain();
  }

  setAdMuted(muted) {
    this.adMuted = Boolean(muted);
    this._applyMasterGain();
    if (this.adMuted && this.ctx && typeof this.ctx.suspend === 'function') {
      try { this.ctx.suspend(); } catch (_err) { /* ignore */ }
    } else if (!this.muted && this.ctx && this.ctx.state === 'suspended' && typeof this.ctx.resume === 'function') {
      try { this.ctx.resume().catch(() => {}); } catch (_err) { /* ignore */ }
    }
  }

  setSdkMuted(muted) {
    this.sdkMuted = Boolean(muted);
    this._applyMasterGain();
  }

  setHiddenMuted(muted) {
    this.hiddenMuted = Boolean(muted);
    this._applyMasterGain();
  }

  toggleMute() {
    this.setMuted(!this.userMuted);
    return this.userMuted;
  }

  startAmbience() {
    const ctx = this._ensureContext();
    if (!ctx || !this.noiseBuffer || this.sizzleNode) return;
    try {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      src.loop = true;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 3400;
      bp.Q.value = 1.6;

      const gain = ctx.createGain();
      gain.gain.value = 0.025;

      src.connect(bp);
      bp.connect(gain);
      gain.connect(this.masterGain);
      src.start();
      this.sizzleNode = src;
      this.sizzleGain = gain;
    } catch (_err) {
      // Safe no-op
    }
  }

  stopAmbience() {
    if (this.sizzleNode) {
      try {
        this.sizzleNode.stop();
        this.sizzleNode.disconnect();
      } catch (_err) {
        // Ignore
      }
      this.sizzleNode = null;
      this.sizzleGain = null;
    }
  }

  /** Crisp anime metallic blade unsheathe SHING! */
  playUnsheathe(intensity = 1.0) {
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const freqs = [2450, 3680, 5120];
    for (let i = 0; i < freqs.length; i += 1) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freqs[i] * 0.72, now);
      osc.frequency.exponentialRampToValueAtTime(freqs[i] * 1.18, now + 0.09);
      osc.frequency.exponentialRampToValueAtTime(freqs[i] * 0.96, now + 0.34);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.075 * intensity / (i + 1), now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.38);
    }
  }

  /** Air-cutting whoosh when a blade swings */
  playWhoosh(pitch = 1.0) {
    const ctx = this._ensureContext();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filt = ctx.createBiquadFilter();
    filt.type = 'bandpass';
    filt.frequency.setValueAtTime(520 * pitch, now);
    filt.frequency.exponentialRampToValueAtTime(2200 * pitch, now + 0.06);
    filt.frequency.exponentialRampToValueAtTime(340 * pitch, now + 0.18);
    filt.Q.value = 2.2;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.24, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

    src.connect(filt);
    filt.connect(gain);
    gain.connect(this.masterGain);
    src.start(now);
    src.stop(now + 0.22);
  }

  /** Wet tofu THWACK-SQUELCH when a chunk is sliced off */
  playSlice(severity = 1.0) {
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const s = Math.max(0.5, Math.min(1.8, severity));

    const thump = ctx.createOscillator();
    const tGain = ctx.createGain();
    thump.type = 'triangle';
    thump.frequency.setValueAtTime(170 * s, now);
    thump.frequency.exponentialRampToValueAtTime(48, now + 0.11);
    tGain.gain.setValueAtTime(0.38, now);
    tGain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    thump.connect(tGain);
    tGain.connect(this.masterGain);
    thump.start(now);
    thump.stop(now + 0.14);

    const sq = ctx.createOscillator();
    const sqGain = ctx.createGain();
    sq.type = 'sine';
    sq.frequency.setValueAtTime(620, now);
    sq.frequency.exponentialRampToValueAtTime(210, now + 0.09);
    sqGain.gain.setValueAtTime(0.18, now);
    sqGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    sq.connect(sqGain);
    sqGain.connect(this.masterGain);
    sq.start(now);
    sq.stop(now + 0.11);

    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filt = ctx.createBiquadFilter();
      filt.type = 'highpass';
      filt.frequency.value = 1800;
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.22, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      src.connect(filt);
      filt.connect(nGain);
      nGain.connect(this.masterGain);
      src.start(now);
      src.stop(now + 0.09);
    }
  }

  /** Sharp metallic Iaido sheath-click KACHINK! */
  playIaidoClick() {
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [1980, 3960, 5940];
    for (let i = 0; i < notes.length; i += 1) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(notes[i], now);
      osc.frequency.exponentialRampToValueAtTime(notes[i] * 0.92, now + 0.06);
      g.gain.setValueAtTime(0.08 / (i + 1), now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.1);
    }
  }

  /** Sparkling near-miss GRAZE chime */
  playGraze() {
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1320, now);
    osc.frequency.exponentialRampToValueAtTime(2093, now + 0.09);
    g.gain.setValueAtTime(0.14, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.17);
  }

  /** Resonant Taiko drum beat escalating per 50cm phase */
  playTaiko(phaseIdx = 0, accent = false) {
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const baseFreq = accent ? 115 + phaseIdx * 6 : 84 + phaseIdx * 4;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseFreq * 1.45, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.58, now + 0.22);

    gain.gain.setValueAtTime(accent ? 0.26 : 0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.3);
  }

  /** Hilarious wet SPLASH when tofu falls into Miso Soup */
  playDefeatSplash() {
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const plop = ctx.createOscillator();
    const pGain = ctx.createGain();
    plop.type = 'sine';
    plop.frequency.setValueAtTime(190, now);
    plop.frequency.exponentialRampToValueAtTime(640, now + 0.11);
    plop.frequency.exponentialRampToValueAtTime(280, now + 0.25);
    pGain.gain.setValueAtTime(0.32, now);
    pGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    plop.connect(pGain);
    pGain.connect(this.masterGain);
    plop.start(now);
    plop.stop(now + 0.3);

    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filt = ctx.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.setValueAtTime(1100, now);
      filt.frequency.exponentialRampToValueAtTime(420, now + 0.42);
      filt.Q.value = 1.2;
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.34, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      src.connect(filt);
      filt.connect(nGain);
      nGain.connect(this.masterGain);
      src.start(now);
      src.stop(now + 0.48);
    }
  }

  /** Triumphant comic BONK + resonant Japanese GONG for Chef Headbutt KO */
  playVictoryKO() {
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const bonk = ctx.createOscillator();
    const bGain = ctx.createGain();
    bonk.type = 'triangle';
    bonk.frequency.setValueAtTime(440, now);
    bonk.frequency.exponentialRampToValueAtTime(125, now + 0.14);
    bGain.gain.setValueAtTime(0.42, now);
    bGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    bonk.connect(bGain);
    bGain.connect(this.masterGain);
    bonk.start(now);
    bonk.stop(now + 0.18);

    const partials = [164.8, 247.2, 329.6, 466.2, 659.3];
    for (let i = 0; i < partials.length; i += 1) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(partials[i], now + 0.08);
      osc.frequency.exponentialRampToValueAtTime(partials[i] * 0.985, now + 1.45);
      g.gain.setValueAtTime(0.0001, now + 0.08);
      g.gain.linearRampToValueAtTime(0.16 / (i + 1), now + 0.13);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now + 0.08);
      osc.stop(now + 1.55);
    }
  }

  dispose() {
    this.disposed = true;
    this.stopAmbience();
    if (this.ctx && typeof this.ctx.close === 'function') {
      try {
        this.ctx.close();
      } catch (_err) {
        // Ignore
      }
    }
    this.ctx = null;
    this.masterGain = null;
    this.noiseBuffer = null;
  }
}
