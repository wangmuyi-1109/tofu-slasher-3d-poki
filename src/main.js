/**
 * Tofu Slasher 3D — Commercial Multi-Platform Web Portal Entry Point
 * Supports Poki SDK v2, CrazyGames SDK v3, Yandex Games SDK v2, and itch.io / Standalone.
 * Enforces exact SDK v3 init order: await portalSdk.init() BEFORE gameLoadingStart().
 * True full-bleed responsive 16:9 Desktop + 9:16 Mobile layout with zero black bars.
 */

import { TofuAudio } from './audio.js';
import { TofuHUD } from './hud.js';
import { PortalSDKAdapter } from './portalSdk.js';
import { renderShareCard } from './shareCard.js';
import { TofuSim } from './sim.js';
import { PortalStorage } from './storage.js';
import { IzakayaRenderer3D } from './webgl3d.js';

function createCanvases() {
  const existingGl = document.getElementById('gl-canvas');
  if (existingGl && existingGl.parentNode) existingGl.parentNode.removeChild(existingGl);
  const existingHud = document.getElementById('hud-canvas');
  if (existingHud && existingHud.parentNode) existingHud.parentNode.removeChild(existingHud);

  const glCanvas = document.createElement('canvas');
  glCanvas.id = 'gl-canvas';
  const hudCanvas = document.createElement('canvas');
  hudCanvas.id = 'hud-canvas';

  document.body.appendChild(glCanvas);
  document.body.appendChild(hudCanvas);

  const hudCtx = hudCanvas.getContext('2d');
  return { glCanvas, hudCanvas, hudCtx };
}

function downloadShareCard(glCanvas, sim) {
  const dataUrl = renderShareCard(glCanvas, sim);
  if (!dataUrl || typeof document === 'undefined') return dataUrl;
  try {
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `tofu-slasher-3d-${Math.round(sim.score)}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  } catch (_err) {
    // Safe fallback in restricted iframe
  }
  return dataUrl;
}

export async function bootGame() {
  const portalSdk = new PortalSDKAdapter();

  // Exact CrazyGames SDK v3 order: await init() FIRST before gameLoadingStart()!
  await portalSdk.init();
  portalSdk.gameLoadingStart();

  const { glCanvas, hudCanvas, hudCtx } = createCanvases();
  const audio = new TofuAudio(true);
  const storage = new PortalStorage(portalSdk);
  const sim = new TofuSim({}, audio, storage, portalSdk);
  const renderer = new IzakayaRenderer3D(glCanvas);
  const hud = new TofuHUD(hudCanvas, hudCtx, window.innerWidth, window.innerHeight, window.devicePixelRatio);

  // Sync CrazyGames muteAudio setting if changed by portal shell
  audio.setSdkMuted(portalSdk.sdkMuted);
  const unsubMute = portalSdk.onMuteSettingChange((muted) => {
    audio.setSdkMuted(muted);
  });

  const handleResize = () => {
    const cssW = Math.max(320, window.innerWidth || 1280);
    const cssH = Math.max(400, window.innerHeight || 720);
    const dpr = Math.min(2, Math.max(1, Number(window.devicePixelRatio) || 1));
    renderer.resize(cssW, cssH, dpr);
    hud.resize(cssW, cssH, dpr);
  };
  handleResize();

  // Load saved state before signalling loading finished
  try {
    const res = await storage.loadState();
    if (res && res.ok && res.state) {
      sim.applySavedState(res.state);
    }
  } catch (_err) {
    // Continue cleanly with defaults
  }

  // Input binding (Desktop mouse-move / drag + A/D / Arrows; Mobile 1-finger drag)
  let dragging = false;
  let lastClientX = 0;

  const toCssCoords = (clientX, clientY) => {
    const rect = hudCanvas.getBoundingClientRect();
    const w = rect.width || window.innerWidth || 1280;
    const h = rect.height || window.innerHeight || 720;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
      normX: ((clientX - rect.left) / w) * 2 - 1,
      width: w,
      height: h,
    };
  };

  const handleButton = (btn) => {
    if (!btn || sim.adBusy) return false;
    audio.unlock();
    switch (btn.id) {
      case 'mute':
        sim.toggleMute();
        return true;
      case 'lang':
        sim.toggleLanguage();
        return true;
      case 'mode':
        sim.setDifficulty(btn.payload);
        return true;
      case 'start':
        sim.startRun({ difficulty: sim.difficulty, practiceStartCm: 0 });
        return true;
      case 'play_again':
        sim.requestPlayAgainWithAd();
        return true;
      case 'revive_ad':
        sim.requestReviveAd();
        return true;
      case 'double_score_ad':
        sim.requestDoubleScoreAd();
        return true;
      case 'leaderboard':
        sim.openModal('leaderboard');
        return true;
      case 'practice':
        sim.openModal('practice');
        return true;
      case 'practice_jump':
        sim.startRun({ difficulty: sim.difficulty, practiceStartCm: Number(btn.payload) || 50 });
        return true;
      case 'close_modal':
        sim.closeModal();
        return true;
      case 'home':
        sim.returnToTitle();
        return true;
      case 'share':
        downloadShareCard(glCanvas, sim);
        return true;
      default:
        return false;
    }
  };

  const onPointerDown = (e) => {
    audio.unlock();
    const pt = toCssCoords(e.clientX, e.clientY);
    const btn = hud.hitTest(pt.x, pt.y);
    if (btn && handleButton(btn)) {
      return;
    }
    if (sim.state === 'playing' && !sim.modal && !sim.adPaused) {
      dragging = true;
      lastClientX = e.clientX;
      sim.setTargetFromNormalizedX(pt.normX);
    }
  };

  const onPointerMove = (e) => {
    if (sim.state !== 'playing' || sim.modal || sim.adPaused) return;
    const rect = hudCanvas.getBoundingClientRect();
    const w = rect.width || window.innerWidth || 1280;
    if (dragging) {
      const dxNorm = (e.clientX - lastClientX) / w;
      lastClientX = e.clientX;
      sim.nudgeTargetX(dxNorm);
    } else if (e.pointerType === 'mouse') {
      const normX = ((e.clientX - rect.left) / w) * 2 - 1;
      sim.setTargetFromNormalizedX(normX);
    }
  };

  const onPointerUp = () => {
    dragging = false;
  };

  const onKeyDown = (e) => {
    const code = e.code || e.key;
    if (code === 'ArrowLeft' || code === 'ArrowRight' || code === 'ArrowUp' || code === 'ArrowDown' || code === 'Space') {
      e.preventDefault();
    }
    if (sim.adPaused || sim.adBusy) return;
    sim.keys.add(code);
    if (code === 'KeyM') {
      sim.toggleMute();
    } else if ((code === 'Space' || code === 'Enter') && !sim.modal) {
      audio.unlock();
      if (sim.state === 'title') {
        sim.startRun({ difficulty: sim.difficulty, practiceStartCm: 0 });
      } else if (sim.state === 'victory' || sim.state === 'defeat') {
        sim.requestPlayAgainWithAd();
      }
    } else if (code === 'Escape' && sim.modal) {
      sim.closeModal();
    }
  };

  const onKeyUp = (e) => {
    sim.keys.delete(e.code || e.key);
  };

  const onVisibilityChange = () => {
    const hidden = typeof document !== 'undefined' && document.hidden;
    audio.setHiddenMuted(hidden);
    if (hidden) {
      sim.keys.clear();
      if (sim.state === 'playing') portalSdk.gameplayStop();
    } else if (sim.state === 'playing' && !sim.modal && !sim.adPaused) {
      portalSdk.gameplayStart();
    }
  };

  hudCanvas.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);
  window.addEventListener('keydown', onKeyDown, { passive: false });
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('resize', handleResize);
  document.addEventListener('visibilitychange', onVisibilityChange);

  // Signal loading finished after initial frame is rendered
  renderer.render(sim);
  hud.render(sim);
  portalSdk.gameLoadingFinished();

  let disposed = false;
  let rafId = 0;
  let lastTs = 0;

  const frame = (ts) => {
    if (disposed) return;
    const now = typeof ts === 'number' && Number.isFinite(ts) ? ts : 0;
    const dt = lastTs > 0 ? Math.min(0.1, Math.max(0, (now - lastTs) / 1000)) : 1 / 60;
    lastTs = now;

    sim.update(dt);
    renderer.render(sim);
    hud.render(sim);
    rafId = requestAnimationFrame(frame);
  };
  rafId = requestAnimationFrame(frame);

  return () => {
    disposed = true;
    if (rafId && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    unsubMute();
    hudCanvas.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('pointercancel', onPointerUp);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    window.removeEventListener('resize', handleResize);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    audio.dispose();
    storage.dispose();
    portalSdk.dispose();
    renderer.destroy();
  };
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  bootGame();
}
