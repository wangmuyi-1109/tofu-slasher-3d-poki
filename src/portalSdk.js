/**
 * Tofu Slasher 3D — Unified Commercial Multi-Platform Web Portal SDK Adapter
 * Bridges Poki SDK v2, CrazyGames SDK v3, Yandex Games SDK v2, and itch.io / Standalone
 * via window.__PORTAL_TARGET__ ('poki' | 'crazygames' | 'yandex' | 'itch' | 'standalone').
 *
 * Strictly enforces:
 *   - CrazyGames SDK v3: await window.CrazyGames.SDK.init() FIRST before any
 *     game.loadingStart() / game.loadingStop(), gameplayStart/Stop, happytime(),
 *     ad.requestAd('midgame' | 'rewarded'), settings muteAudio sync, and audio mute during ads.
 *   - Poki SDK v2: init() with full AdBlock rejection resilience, gameLoadingFinished(),
 *     idempotent gameplayStart()/gameplayStop(), commercialBreak() (>= 75s cooldown),
 *     and rewardedBreak() (reward granted ONLY when resolved === true).
 *   - Yandex Games SDK v2: await YaGames.init(), LoadingAPI.ready(), GameplayAPI.start/stop(),
 *     showFullscreenAdv() (>= 75s cooldown), and showRewardedVideo() (reward ONLY on onRewarded).
 *   - itch.io / Standalone: instant no-op shim, supportsRewardedAds() === false.
 */

export const DEFAULT_MIDGAME_COOLDOWN_MS = 75000;

function safeLocalStorageGet(key) {
  try {
    if (typeof localStorage !== 'undefined') return localStorage.getItem(key);
  } catch (_err) {
    // Ignore storage restriction (incognito / sandboxed iframe)
  }
  return null;
}

function safeLocalStorageSet(key, val) {
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(key, val);
  } catch (_err) {
    // Ignore storage restriction
  }
}

export class PortalSDKAdapter {
  constructor(options = {}) {
    const win = options.win || (typeof window !== 'undefined' ? window : {});
    this.win = win;
    this.nowFn = typeof options.nowFn === 'function' ? options.nowFn : () => Date.now();
    this.midgameCooldownMs = Number.isFinite(options.midgameCooldownMs)
      ? Math.max(0, options.midgameCooldownMs)
      : DEFAULT_MIDGAME_COOLDOWN_MS;

    this.target = this._resolveTarget(options.target);
    this.initialized = false;
    this.loadingStartedSent = false;
    this.loadingFinishedSent = false;
    this.isGameplayActive = false;
    this.adActive = false;
    this.sdkMuted = false;
    this.adblockDetected = false;
    this.lastMidgameTs = 0;

    this._ysdk = null;
    this._muteListeners = new Set();
    this._cgSettingsListener = null;
    this._disposed = false;
  }

  _resolveTarget(explicitTarget) {
    const raw = explicitTarget || (this.win && this.win.__PORTAL_TARGET__);
    if (raw === 'poki' || raw === 'crazygames' || raw === 'yandex' || raw === 'itch' || raw === 'standalone') {
      return raw === 'standalone' ? 'itch' : raw;
    }
    if (this.win && this.win.CrazyGames && this.win.CrazyGames.SDK) return 'crazygames';
    if (this.win && this.win.PokiSDK) return 'poki';
    if (this.win && this.win.YaGames) return 'yandex';
    return 'itch';
  }

  _getCrazySDK() {
    if (this.target !== 'crazygames') return null;
    const cg = this.win && this.win.CrazyGames;
    return cg && cg.SDK ? cg.SDK : null;
  }

  _getPokiSDK() {
    if (this.target !== 'poki') return null;
    return this.win && this.win.PokiSDK ? this.win.PokiSDK : null;
  }

  _getYaGames() {
    if (this.target !== 'yandex') return null;
    return this.win && this.win.YaGames ? this.win.YaGames : null;
  }

  supportsRewardedAds() {
    return this.target === 'poki' || this.target === 'crazygames' || this.target === 'yandex';
  }

  onMuteSettingChange(cb) {
    if (typeof cb === 'function') this._muteListeners.add(cb);
    return () => this._muteListeners.delete(cb);
  }

  _emitMuteChange(muted) {
    const next = Boolean(muted);
    this.sdkMuted = next;
    for (const cb of this._muteListeners) {
      try {
        cb(next);
      } catch (_err) {
        // Safe listener guard
      }
    }
  }

  /**
   * Must be awaited BEFORE gameLoadingStart() / gameLoadingFinished()!
   */
  async init() {
    if (this.initialized) {
      return { ok: true, target: this.target, adblock: this.adblockDetected };
    }

    if (this.target === 'crazygames') {
      const sdk = this._getCrazySDK();
      if (sdk) {
        try {
          if (typeof sdk.init === 'function') {
            await sdk.init();
          }
          if (sdk.game && sdk.game.settings && typeof sdk.game.settings.muteAudio === 'boolean') {
            this._emitMuteChange(sdk.game.settings.muteAudio);
          }
          if (sdk.game && typeof sdk.game.addSettingsChangeListener === 'function') {
            this._cgSettingsListener = (settings) => {
              if (settings && typeof settings.muteAudio === 'boolean') {
                this._emitMuteChange(settings.muteAudio);
              }
            };
            sdk.game.addSettingsChangeListener(this._cgSettingsListener);
          }
          if (sdk.ad && typeof sdk.ad.hasAdblock === 'function') {
            try {
              this.adblockDetected = Boolean(await sdk.ad.hasAdblock());
            } catch (_abErr) {
              this.adblockDetected = false;
            }
          }
        } catch (_err) {
          this.adblockDetected = true;
        }
      }
    } else if (this.target === 'poki') {
      const poki = this._getPokiSDK();
      if (poki && typeof poki.init === 'function') {
        try {
          await poki.init();
          this.adblockDetected = false;
        } catch (_err) {
          // Official Poki spec: init() rejects under AdBlock — game MUST still play!
          this.adblockDetected = true;
        }
      }
    } else if (this.target === 'yandex') {
      const ya = this._getYaGames();
      if (ya && typeof ya.init === 'function') {
        try {
          this._ysdk = await ya.init();
          this.adblockDetected = false;
        } catch (_err) {
          this._ysdk = null;
          this.adblockDetected = true;
        }
      }
    }

    this.initialized = true;
    return { ok: true, target: this.target, adblock: this.adblockDetected };
  }

  gameLoadingStart() {
    if (this.loadingStartedSent) return;
    this.loadingStartedSent = true;
    if (this.target === 'crazygames') {
      const sdk = this._getCrazySDK();
      try {
        sdk?.game?.loadingStart?.();
      } catch (_err) {
        // Safe guard
      }
    }
  }

  gameLoadingFinished() {
    if (this.loadingFinishedSent) return;
    this.loadingFinishedSent = true;
    if (this.target === 'poki') {
      const poki = this._getPokiSDK();
      try {
        poki?.gameLoadingFinished?.();
      } catch (_err) {
        // Safe guard
      }
    } else if (this.target === 'crazygames') {
      const sdk = this._getCrazySDK();
      try {
        sdk?.game?.loadingStop?.();
      } catch (_err) {
        // Safe guard
      }
    } else if (this.target === 'yandex') {
      try {
        this._ysdk?.features?.LoadingAPI?.ready?.();
      } catch (_err) {
        // Safe guard
      }
    }
  }

  gameplayStart() {
    if (this.isGameplayActive || this.adActive) return;
    this.isGameplayActive = true;
    if (this.target === 'poki') {
      const poki = this._getPokiSDK();
      try {
        poki?.gameplayStart?.();
      } catch (_err) {
        // Safe guard
      }
    } else if (this.target === 'crazygames') {
      const sdk = this._getCrazySDK();
      try {
        sdk?.game?.gameplayStart?.();
      } catch (_err) {
        // Safe guard
      }
    } else if (this.target === 'yandex') {
      try {
        this._ysdk?.features?.GameplayAPI?.start?.();
      } catch (_err) {
        // Safe guard
      }
    }
  }

  gameplayStop() {
    if (!this.isGameplayActive) return;
    this.isGameplayActive = false;
    if (this.target === 'poki') {
      const poki = this._getPokiSDK();
      try {
        poki?.gameplayStop?.();
      } catch (_err) {
        // Safe guard
      }
    } else if (this.target === 'crazygames') {
      const sdk = this._getCrazySDK();
      try {
        sdk?.game?.gameplayStop?.();
      } catch (_err) {
        // Safe guard
      }
    } else if (this.target === 'yandex') {
      try {
        this._ysdk?.features?.GameplayAPI?.stop?.();
      } catch (_err) {
        // Safe guard
      }
    }
  }

  happytime() {
    if (this.target === 'crazygames') {
      const sdk = this._getCrazySDK();
      try {
        sdk?.game?.happytime?.();
      } catch (_err) {
        // Safe guard
      }
    }
  }

  canRequestMidgame() {
    if (this.adActive) return false;
    if (this.target === 'itch') return false;
    const now = this.nowFn();
    if (this.lastMidgameTs > 0 && now - this.lastMidgameTs < this.midgameCooldownMs) {
      return false;
    }
    return true;
  }

  /**
   * Natural-break interstitial / commercial ad (strict >= 75s cooldown).
   * ONLY called between runs (e.g. Play Again).
   */
  async requestMidgameAd(hooks = {}) {
    if (this.adActive) return { shown: false, skipped: true, reason: 'busy' };
    if (this.target === 'itch') {
      return { shown: false, skipped: true, reason: 'itch' };
    }
    const now = this.nowFn();
    if (this.lastMidgameTs > 0 && now - this.lastMidgameTs < this.midgameCooldownMs) {
      return { shown: false, skipped: true, reason: 'cooldown' };
    }

    const onPauseAndMute = typeof hooks.onPauseAndMute === 'function' ? hooks.onPauseAndMute : () => {};
    const onResumeAndUnmute = typeof hooks.onResumeAndUnmute === 'function' ? hooks.onResumeAndUnmute : () => {};

    this.gameplayStop();
    this.adActive = true;
    let pausedByAd = false;

    const pauseOnce = () => {
      if (!pausedByAd) {
        pausedByAd = true;
        onPauseAndMute();
      }
    };
    const resumeOnce = () => {
      this.adActive = false;
      if (pausedByAd) {
        pausedByAd = false;
        onResumeAndUnmute();
      }
    };

    if (this.target === 'poki') {
      const poki = this._getPokiSDK();
      if (!poki || typeof poki.commercialBreak !== 'function') {
        resumeOnce();
        return { shown: false, skipped: true, reason: 'no_sdk' };
      }
      try {
        await poki.commercialBreak(() => {
          pauseOnce();
        });
        this.lastMidgameTs = this.nowFn();
        resumeOnce();
        return { shown: true, skipped: false };
      } catch (err) {
        this.lastMidgameTs = this.nowFn();
        resumeOnce();
        return { shown: false, skipped: false, error: err };
      }
    }

    if (this.target === 'crazygames') {
      const sdk = this._getCrazySDK();
      if (!sdk || !sdk.ad || typeof sdk.ad.requestAd !== 'function') {
        resumeOnce();
        return { shown: false, skipped: true, reason: 'no_sdk' };
      }
      return new Promise((resolve) => {
        let settled = false;
        const done = (result) => {
          if (settled) return;
          settled = true;
          this.lastMidgameTs = this.nowFn();
          resumeOnce();
          resolve(result);
        };
        try {
          sdk.ad.requestAd('midgame', {
            adStarted: () => {
              pauseOnce();
            },
            adFinished: () => {
              done({ shown: true, skipped: false });
            },
            adError: (err) => {
              done({ shown: false, skipped: false, error: err || 'ad_error' });
            },
          });
        } catch (err) {
          done({ shown: false, skipped: false, error: err });
        }
      });
    }

    if (this.target === 'yandex') {
      const adv = this._ysdk && this._ysdk.adv;
      if (!adv || typeof adv.showFullscreenAdv !== 'function') {
        resumeOnce();
        return { shown: false, skipped: true, reason: 'no_sdk' };
      }
      return new Promise((resolve) => {
        let settled = false;
        const done = (result) => {
          if (settled) return;
          settled = true;
          this.lastMidgameTs = this.nowFn();
          resumeOnce();
          resolve(result);
        };
        try {
          adv.showFullscreenAdv({
            callbacks: {
              onOpen: () => {
                pauseOnce();
              },
              onClose: (wasShown) => {
                done({ shown: wasShown !== false, skipped: false });
              },
              onError: (err) => {
                done({ shown: false, skipped: false, error: err || 'ad_error' });
              },
            },
          });
        } catch (err) {
          done({ shown: false, skipped: false, error: err });
        }
      });
    }

    resumeOnce();
    return { shown: false, skipped: true, reason: 'itch' };
  }

  /**
   * Opt-in rewarded video ad ('revive' | 'double_score').
   * Reward is granted ONLY on Poki resolved === true, CrazyGames adFinished, or Yandex onRewarded!
   */
  async requestRewardedAd(placement, hooks = {}) {
    if (this.adActive) return { rewarded: false, placement, reason: 'busy' };
    if (!this.supportsRewardedAds()) {
      return { rewarded: false, placement, reason: 'itch' };
    }

    const onPauseAndMute = typeof hooks.onPauseAndMute === 'function' ? hooks.onPauseAndMute : () => {};
    const onResumeAndUnmute = typeof hooks.onResumeAndUnmute === 'function' ? hooks.onResumeAndUnmute : () => {};

    this.gameplayStop();
    this.adActive = true;
    let pausedByAd = false;

    const pauseOnce = () => {
      if (!pausedByAd) {
        pausedByAd = true;
        onPauseAndMute();
      }
    };
    const resumeOnce = () => {
      this.adActive = false;
      if (pausedByAd) {
        pausedByAd = false;
        onResumeAndUnmute();
      }
    };

    if (this.target === 'poki') {
      const poki = this._getPokiSDK();
      if (!poki || typeof poki.rewardedBreak !== 'function') {
        resumeOnce();
        return { rewarded: false, placement, reason: 'no_sdk' };
      }
      try {
        const success = await poki.rewardedBreak(() => {
          pauseOnce();
        });
        resumeOnce();
        return { rewarded: success === true, placement };
      } catch (err) {
        resumeOnce();
        return { rewarded: false, placement, error: err };
      }
    }

    if (this.target === 'crazygames') {
      const sdk = this._getCrazySDK();
      if (!sdk || !sdk.ad || typeof sdk.ad.requestAd !== 'function') {
        resumeOnce();
        return { rewarded: false, placement, reason: 'no_sdk' };
      }
      return new Promise((resolve) => {
        let settled = false;
        const done = (result) => {
          if (settled) return;
          settled = true;
          resumeOnce();
          resolve(result);
        };
        try {
          sdk.ad.requestAd('rewarded', {
            adStarted: () => {
              pauseOnce();
            },
            adFinished: () => {
              done({ rewarded: true, placement });
            },
            adError: (err) => {
              done({ rewarded: false, placement, error: err || 'ad_error' });
            },
          });
        } catch (err) {
          done({ rewarded: false, placement, error: err });
        }
      });
    }

    if (this.target === 'yandex') {
      const adv = this._ysdk && this._ysdk.adv;
      if (!adv || typeof adv.showRewardedVideo !== 'function') {
        resumeOnce();
        return { rewarded: false, placement, reason: 'no_sdk' };
      }
      return new Promise((resolve) => {
        let settled = false;
        let rewardEarned = false;
        const done = (result) => {
          if (settled) return;
          settled = true;
          resumeOnce();
          resolve(result);
        };
        try {
          adv.showRewardedVideo({
            callbacks: {
              onOpen: () => {
                pauseOnce();
              },
              onRewarded: () => {
                rewardEarned = true;
              },
              onClose: () => {
                done({ rewarded: rewardEarned, placement });
              },
              onError: (err) => {
                done({ rewarded: false, placement, error: err || 'ad_error' });
              },
            },
          });
        } catch (err) {
          done({ rewarded: false, placement, error: err });
        }
      });
    }

    resumeOnce();
    return { rewarded: false, placement, reason: 'itch' };
  }

  getItem(key) {
    if (this.target === 'crazygames') {
      const sdk = this._getCrazySDK();
      if (sdk && sdk.data && typeof sdk.data.getItem === 'function') {
        try {
          const val = sdk.data.getItem(key);
          if (val !== null && val !== undefined) return val;
        } catch (_err) {
          // Fall back to localStorage
        }
      }
    }
    return safeLocalStorageGet(key);
  }

  setItem(key, value) {
    const str = String(value);
    if (this.target === 'crazygames') {
      const sdk = this._getCrazySDK();
      if (sdk && sdk.data && typeof sdk.data.setItem === 'function') {
        try {
          sdk.data.setItem(key, str);
        } catch (_err) {
          // Fall back to localStorage
        }
      }
    }
    safeLocalStorageSet(key, str);
  }

  dispose() {
    this._disposed = true;
    this.gameplayStop();
    if (this._cgSettingsListener) {
      const sdk = this._getCrazySDK();
      try {
        sdk?.game?.removeSettingsChangeListener?.(this._cgSettingsListener);
      } catch (_err) {
        // Safe cleanup
      }
      this._cgSettingsListener = null;
    }
    this._muteListeners.clear();
  }
}
