/**
 * Tofu Slasher 3D — True Full-Bleed Responsive Bilingual Canvas 2D HUD
 * Adapts cleanly to BOTH 16:9 Desktop (1280x720+) AND 9:16 Mobile (390x800+)
 * with zero stretched coordinates, zero clipped buttons, full-bleed 3D izakaya kitchen
 * visible behind the HUD, and portal-gated Rewarded Ad buttons (REVIVE 50% TOFU & 2x SCORE).
 */

const COPY = {
  en: {
    start: 'START',
    leaderboard: 'LEADERBOARD',
    practice: 'PRACTICE',
    modes: {
      normal: { name: 'CHEF', tag: 'Normal · 6 Phases' },
      hard: { name: 'IAIDO', tag: 'Hard · Delayed Detonation' },
      extreme: { name: '3-BLADE', tag: 'Extreme · Triple Fan' },
    },
    best: 'BEST',
    cleared: 'CLEARED',
    tofuLeft: 'TOFU',
    remaining: 'LEFT',
    graze: 'GRAZE! +150',
    practiceBadge: 'PRACTICE MODE',
    practiceTitle: 'PRACTICE STAGE JUMP',
    practiceNote: 'Jump to any 50 cm phase. Does not overwrite Leaderboard PB.',
    leaderboardTitle: 'IZAKAYA LEADERBOARD',
    loading: 'Loading...',
    close: 'CLOSE',
    victoryTitle: 'CHEF KNOCKED OUT!',
    victorySub: 'Your tofu corner landed a direct forehead KO!',
    defeatTitle: 'MISO SOUP DEFEAT',
    defeatSub: 'Less than 10% tofu survived the chef’s blade...',
    distance: 'DISTANCE',
    grazes: 'GRAZES',
    score: 'SCORE',
    playAgain: 'PLAY AGAIN',
    reviveAd: '▶ REVIVE (50% TOFU)',
    doubleScoreAd: '▶ 2× SCORE BONUS',
    doubleClaimed: '2× SCORE CLAIMED!',
    shareCard: 'SAVE CARD',
    home: 'HOME',
    dragHintDesktop: 'MOVE MOUSE, DRAG, OR PRESS A / D / ← / → TO STEER',
    dragHintMobile: 'DRAG LEFT OR RIGHT TO DODGE THE BLADE',
  },
  zh: {
    start: '开始挑战',
    leaderboard: '排行榜',
    practice: '阶段练习',
    modes: {
      normal: { name: '大厨模式', tag: '普通 · 六阶段斩击' },
      hard: { name: '居合斩', tag: '困难 · 延迟齐爆' },
      extreme: { name: '三刀流', tag: '极限 · 三重刀阵' },
    },
    best: '最佳',
    cleared: '已通关',
    tofuLeft: '剩余豆腐',
    remaining: '距离',
    graze: '极限擦刀! +150',
    practiceBadge: '练习模式',
    practiceTitle: '阶段直达练习',
    practiceNote: '直达任意 50 cm 阶段，不覆盖排行榜最高分。',
    leaderboardTitle: '居酒屋排行榜',
    loading: '加载中…',
    close: '关闭',
    victoryTitle: '豆腐角撞飞大厨！',
    victorySub: '你用最后的豆腐角成功击倒了大厨！',
    defeatTitle: '惨变味噌汤豆腐丁…',
    defeatSub: '豆腐剩余不足 10%，已被大厨切丁下锅。',
    distance: '推进距离',
    grazes: '擦刀次数',
    score: '最终得分',
    playAgain: '再来一局',
    reviveAd: '▶ 看广告复活 (50%豆腐)',
    doubleScoreAd: '▶ 看广告双倍得分',
    doubleClaimed: '已领取 2× 得分！',
    shareCard: '保存战绩卡',
    home: '返回主界面',
    dragHintDesktop: '移动鼠标、拖动或按 A / D / ← / → 闪避刀锋',
    dragHintMobile: '左右拖动屏幕闪避刀锋',
  },
};

function roundRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

export class TofuHUD {
  constructor(hudCanvas, hudCtx, cssW = 1280, cssH = 720, dpr = 1) {
    this.canvas = hudCanvas;
    this.ctx = hudCtx;
    this.vw = cssW;
    this.vh = cssH;
    this.dpr = dpr;
    this.buttons = [];
    this.resize(cssW, cssH, dpr);
  }

  resize(cssW, cssH, dpr = 1) {
    this.vw = Math.max(320, Number(cssW) || 1280);
    this.vh = Math.max(400, Number(cssH) || 720);
    this.dpr = Math.min(2, Math.max(1, Number(dpr) || 1));
    if (this.canvas) {
      this.canvas.width = Math.round(this.vw * this.dpr);
      this.canvas.height = Math.round(this.vh * this.dpr);
    }
    if (this.ctx && typeof this.ctx.setTransform === 'function') {
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }
  }

  _addBtn(id, x, y, w, h, payload = null) {
    this.buttons.push({ id, x, y, w, h, payload });
  }

  hitTest(x, y) {
    for (let i = this.buttons.length - 1; i >= 0; i -= 1) {
      const b = this.buttons[i];
      if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
        return b;
      }
    }
    return null;
  }

  render(sim) {
    const ctx = this.ctx;
    if (!ctx) return;

    if (typeof ctx.setTransform === 'function') {
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }
    this.buttons = [];
    const W = this.vw;
    const H = this.vh;
    ctx.clearRect(0, 0, W, H);

    // Subtle white/warm impact flash on slice or KO
    if (sim.flashAlpha > 0.01) {
      ctx.fillStyle = sim.state === 'victory'
        ? `rgba(255, 240, 200, ${sim.flashAlpha})`
        : `rgba(255, 210, 170, ${sim.flashAlpha * 0.75})`;
      ctx.fillRect(0, 0, W, H);
    }

    const t = COPY[sim.language === 'zh' ? 'zh' : 'en'];

    if (sim.state === 'title') {
      this._renderTitle(ctx, sim, t, W, H);
    } else if (sim.state === 'playing') {
      this._renderPlaying(ctx, sim, t, W, H);
    } else if (sim.state === 'victory' || sim.state === 'defeat') {
      this._renderResult(ctx, sim, t, W, H);
    }

    if (sim.modal === 'practice') {
      this._renderPracticeModal(ctx, sim, t, W, H);
    } else if (sim.modal === 'leaderboard') {
      this._renderLeaderboardModal(ctx, sim, t, W, H);
    }
  }

  _drawTopRightControls(ctx, sim, W, showLang = true) {
    const isNarrow = W < 520;
    const pad = isNarrow ? 14 : 22;
    const btnH = isNarrow ? 36 : 42;
    const muteW = isNarrow ? 46 : 54;
    const muteX = W - pad - muteW;
    const muteY = pad;

    roundRect(ctx, muteX, muteY, muteW, btnH, 10);
    ctx.fillStyle = 'rgba(20, 14, 10, 0.76)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(244, 224, 190, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = sim.muted ? '#C86D5B' : '#F7EFE2';
    ctx.font = `700 ${isNarrow ? 14 : 16}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(sim.muted ? 'OFF' : 'SFX', muteX + muteW / 2, muteY + btnH / 2 + 1);
    this._addBtn('mute', muteX, muteY, muteW, btnH);

    if (showLang) {
      const langW = isNarrow ? 52 : 62;
      const langX = muteX - 10 - langW;
      roundRect(ctx, langX, muteY, langW, btnH, 10);
      ctx.fillStyle = 'rgba(20, 14, 10, 0.76)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(244, 224, 190, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#F7EFE2';
      ctx.font = `700 ${isNarrow ? 14 : 15}px sans-serif`;
      ctx.fillText(sim.language === 'zh' ? 'EN' : '中文', langX + langW / 2, muteY + btnH / 2 + 1);
      this._addBtn('lang', langX, muteY, langW, btnH);
    }
  }

  _renderTitle(ctx, sim, t, W, H) {
    const isWide = W >= H * 1.1;
    const panelW = Math.min(W - 32, isWide ? 620 : 460);
    const cx = W / 2;

    // Soft top & bottom vignettes preserving live 3D izakaya kitchen in center
    const topGradH = Math.min(H * 0.34, isWide ? 220 : 280);
    const topG = ctx.createLinearGradient(0, 0, 0, topGradH);
    topG.addColorStop(0, 'rgba(12, 8, 5, 0.84)');
    topG.addColorStop(1, 'rgba(12, 8, 5, 0)');
    ctx.fillStyle = topG;
    ctx.fillRect(0, 0, W, topGradH);

    const botGradH = Math.min(H * 0.48, isWide ? 310 : 400);
    const botG = ctx.createLinearGradient(0, H - botGradH, 0, H);
    botG.addColorStop(0, 'rgba(12, 8, 5, 0)');
    botG.addColorStop(0.42, 'rgba(12, 8, 5, 0.80)');
    botG.addColorStop(1, 'rgba(10, 6, 4, 0.96)');
    ctx.fillStyle = botG;
    ctx.fillRect(0, H - botGradH, W, botGradH);

    this._drawTopRightControls(ctx, sim, W, true);

    // Title + Hanko stamp
    const titleScale = isWide ? Math.min(1, H / 720) : Math.min(1, W / 420);
    const titleY = isWide ? Math.max(58, H * 0.11) : Math.max(88, H * 0.13);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FBF4E8';
    ctx.font = `800 ${Math.round(56 * titleScale)}px Georgia, "Times New Roman", serif`;
    ctx.fillText('TOFU', cx - 18 * titleScale, titleY);

    ctx.font = `800 ${Math.round(44 * titleScale)}px Georgia, "Times New Roman", serif`;
    ctx.fillStyle = '#F0C78A';
    ctx.fillText('SLASHER 3D', cx - 10 * titleScale, titleY + 50 * titleScale);

    // Crimson 斬撃豆腐 hanko stamp
    const stampSize = Math.round(48 * titleScale);
    const stampX = Math.min(W - stampSize - 16, cx + (isWide ? 168 : 138) * titleScale);
    ctx.save();
    ctx.translate(stampX, titleY + 24 * titleScale);
    ctx.rotate(0.06);
    ctx.fillStyle = '#B8251E';
    ctx.fillRect(-stampSize / 2, -stampSize / 2, stampSize, stampSize);
    ctx.strokeStyle = '#F8E7CE';
    ctx.lineWidth = 1.8;
    ctx.strokeRect(-stampSize / 2 + 4, -stampSize / 2 + 4, stampSize - 8, stampSize - 8);
    ctx.fillStyle = '#FBF4EA';
    ctx.font = `700 ${Math.round(15 * titleScale)}px serif`;
    ctx.fillText('斬撃', 0, -8 * titleScale);
    ctx.fillText('豆腐', 0, 9 * titleScale);
    ctx.restore();

    // Bottom stack anchored cleanly from bottom edge (guaranteed inside viewport!)
    const hintY = H - (isWide ? 22 : 28);
    const utilH = isWide ? 44 : 48;
    const utilY = hintY - 22 - utilH;
    const startH = isWide ? 58 : 64;
    const startY = utilY - 12 - startH;
    const tabH = isWide ? 78 : 88;
    const tabY = startY - 14 - tabH;

    // 3-tab Difficulty Selector
    const modes = ['normal', 'hard', 'extreme'];
    const tabGap = 10;
    const tabW = (panelW - tabGap * 2) / 3;
    const tabStartX = cx - panelW / 2;

    for (let i = 0; i < modes.length; i += 1) {
      const m = modes[i];
      const active = sim.difficulty === m;
      const x = tabStartX + i * (tabW + tabGap);
      const rec = sim.savedState.modes[m] || { bestCm: 0, bestPct: 0, cleared: false };

      roundRect(ctx, x, tabY, tabW, tabH, 12);
      ctx.fillStyle = active ? 'rgba(246, 232, 206, 0.96)' : 'rgba(28, 20, 15, 0.84)';
      ctx.fill();
      ctx.strokeStyle = active ? '#E8A84C' : 'rgba(244, 218, 178, 0.28)';
      ctx.lineWidth = active ? 2.5 : 1.5;
      ctx.stroke();

      ctx.fillStyle = active ? '#1C130E' : '#F6ECE0';
      ctx.font = `800 ${isWide ? 18 : 16}px Georgia, serif`;
      ctx.fillText(t.modes[m].name, x + tabW / 2, tabY + tabH * 0.29, tabW - 12);

      ctx.fillStyle = active ? '#69472B' : 'rgba(235, 212, 182, 0.72)';
      ctx.font = `600 ${isWide ? 11 : 10}px sans-serif`;
      ctx.fillText(t.modes[m].tag, x + tabW / 2, tabY + tabH * 0.56, tabW - 10);

      ctx.fillStyle = rec.cleared ? (active ? '#B8251E' : '#F6D365') : (active ? '#4A3625' : 'rgba(235, 212, 182, 0.65)');
      ctx.font = `700 ${isWide ? 12 : 11}px sans-serif`;
      const pbText = rec.cleared
        ? `${t.cleared} · ${rec.bestPct.toFixed(1)}%`
        : `${t.best} ${rec.bestCm}cm`;
      ctx.fillText(pbText, x + tabW / 2, tabY + tabH * 0.80, tabW - 10);

      this._addBtn('mode', x, tabY, tabW, tabH, m);
    }

    // Primary START button
    const startW = Math.min(panelW, isWide ? 380 : panelW);
    const startX = cx - startW / 2;
    roundRect(ctx, startX, startY, startW, startH, 16);
    ctx.fillStyle = '#F7EBD5';
    ctx.fill();
    ctx.strokeStyle = '#D49B54';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = '#1B120C';
    ctx.font = `800 ${isWide ? 26 : 24}px Georgia, serif`;
    ctx.fillText(t.start, cx, startY + startH / 2 + 1);
    this._addBtn('start', startX, startY, startW, startH);

    // Bottom utility bar: LEADERBOARD & PRACTICE
    const utilGap = 12;
    const utilW = (startW - utilGap) / 2;
    const leftX = startX;
    const rightX = startX + utilW + utilGap;

    for (const item of [
      { id: 'leaderboard', label: t.leaderboard, x: leftX },
      { id: 'practice', label: t.practice, x: rightX },
    ]) {
      roundRect(ctx, item.x, utilY, utilW, utilH, 12);
      ctx.fillStyle = 'rgba(26, 19, 14, 0.86)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(244, 218, 178, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = '#F7EFE2';
      ctx.font = `700 ${isWide ? 14 : 13}px sans-serif`;
      ctx.fillText(item.label, item.x + utilW / 2, utilY + utilH / 2 + 1, utilW - 12);
      this._addBtn(item.id, item.x, utilY, utilW, utilH);
    }

    // Control hint
    ctx.fillStyle = 'rgba(244, 224, 190, 0.58)';
    ctx.font = `600 ${isWide ? 12 : 11}px sans-serif`;
    ctx.fillText(isWide ? t.dragHintDesktop : t.dragHintMobile, cx, hintY, W - 24);
  }

  _renderPlaying(ctx, sim, t, W, H) {
    const isNarrow = W < 520;
    const pad = isNarrow ? 12 : 20;
    const pct = sim.remainingPct;
    const pctColor = pct < 18 ? '#FF5247' : pct < 35 ? '#FFB347' : '#FFF8EC';

    // Top-left Tofu % pill
    const pillW = isNarrow ? 140 : 180;
    const pillH = isNarrow ? 64 : 74;
    roundRect(ctx, pad, pad, pillW, pillH, 12);
    ctx.fillStyle = 'rgba(14, 10, 7, 0.62)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(244, 218, 178, 0.22)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = 'rgba(244, 224, 190, 0.78)';
    ctx.font = `700 ${isNarrow ? 11 : 13}px sans-serif`;
    ctx.fillText(t.tofuLeft, pad + 12, pad + 8);

    ctx.fillStyle = pctColor;
    ctx.font = `800 ${isNarrow ? 30 : 38}px Georgia, serif`;
    ctx.fillText(`${pct.toFixed(1)}%`, pad + 11, pad + (isNarrow ? 24 : 26));

    if (sim.isPractice) {
      const bw = isNarrow ? 112 : 134;
      roundRect(ctx, pad, pad + pillH + 6, bw, 22, 6);
      ctx.fillStyle = 'rgba(232, 168, 76, 0.24)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(232, 168, 76, 0.75)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.fillStyle = '#F6D365';
      ctx.font = '700 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(t.practiceBadge, pad + bw / 2, pad + pillH + 17);
    }

    // Top-right Mute button + XXX cm remaining pill
    this._drawTopRightControls(ctx, sim, W, false);
    const muteSpace = isNarrow ? 68 : 86;
    const distW = isNarrow ? 132 : 168;
    const distX = W - muteSpace - distW;

    roundRect(ctx, distX, pad, distW, pillH, 12);
    ctx.fillStyle = 'rgba(14, 10, 7, 0.62)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(244, 218, 178, 0.22)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.textAlign = 'right';
    ctx.textBaseline = 'top';
    ctx.fillStyle = 'rgba(244, 224, 190, 0.78)';
    ctx.font = `700 ${isNarrow ? 11 : 13}px sans-serif`;
    ctx.fillText(t.remaining, distX + distW - 12, pad + 8);

    ctx.fillStyle = '#FFF8EC';
    ctx.font = `800 ${isNarrow ? 26 : 34}px Georgia, serif`;
    ctx.fillText(`${Math.ceil(sim.distanceRemaining)} cm`, distX + distW - 12, pad + (isNarrow ? 26 : 28));

    // Centered 6-segment progress bar (fits between pills on wide, below pills on mobile)
    const barW = Math.min(W - pad * 2, isNarrow ? W - pad * 2 : 520);
    const barX = (W - barW) / 2;
    const barY = isNarrow ? pad + pillH + (sim.isPractice ? 36 : 12) : pad + 28;
    const barH = 9;
    const segGap = 5;
    const segW = (barW - segGap * 5) / 6;

    for (let i = 0; i < 6; i += 1) {
      const sx = barX + i * (segW + segGap);
      const segMin = i * 50;
      const fillRatio = Math.max(0, Math.min(1, (sim.distanceTraveled - segMin) / 50));

      roundRect(ctx, sx, barY, segW, barH, 4);
      ctx.fillStyle = 'rgba(255, 240, 215, 0.20)';
      ctx.fill();

      if (fillRatio > 0) {
        roundRect(ctx, sx, barY, Math.max(4, segW * fillRatio), barH, 4);
        ctx.fillStyle = i === 5 ? '#FF5247' : '#F4C97E';
        ctx.fill();
      }
    }

    // Center-top dramatic Phase Callout Banner
    if (sim.phaseBanner) {
      const b = sim.phaseBanner;
      const alpha = Math.min(1, b.timer * 1.8, (b.maxTimer - b.timer) * 4.5 + 0.15);
      const bw = Math.min(W - 36, 480);
      const bh = isNarrow ? 66 : 74;
      const bx = (W - bw) / 2;
      const by = isNarrow ? barY + 24 : pad + pillH + 14;

      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      roundRect(ctx, bx, by, bw, bh, 12);
      ctx.fillStyle = b.phaseIdx === 5 ? 'rgba(130, 18, 14, 0.88)' : 'rgba(20, 14, 10, 0.86)';
      ctx.fill();
      ctx.strokeStyle = b.phaseIdx === 5 ? '#FF7557' : 'rgba(244, 201, 126, 0.55)';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F6D365';
      ctx.font = `700 ${isNarrow ? 13 : 15}px sans-serif`;
      ctx.fillText(sim.language === 'zh' ? b.zhTitle : b.enTitle, W / 2, by + bh * 0.32, bw - 24);

      ctx.fillStyle = '#FFF9F0';
      ctx.font = `800 ${isNarrow ? 16 : 19}px Georgia, serif`;
      ctx.fillText(sim.language === 'zh' ? b.zhSub : b.enSub, W / 2, by + bh * 0.70, bw - 24);
      ctx.restore();
    }

    // Floating GRAZE! bonus callout
    if (sim.grazeBannerTimer > 0) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, sim.grazeBannerTimer * 2);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFE07D';
      ctx.font = `800 ${isNarrow ? 22 : 26}px Georgia, serif`;
      ctx.fillText(t.graze, W / 2, H * 0.30 - (0.85 - sim.grazeBannerTimer) * 36);
      ctx.restore();
    }
  }

  _renderResult(ctx, sim, t, W, H) {
    const isVictory = sim.state === 'victory';
    const isWide = W >= H * 1.1;
    const cx = W / 2;
    const panelW = Math.min(W - 32, isWide ? 560 : 440);

    const topGradH = Math.min(H * 0.28, 200);
    const topG = ctx.createLinearGradient(0, 0, 0, topGradH);
    topG.addColorStop(0, 'rgba(12, 8, 5, 0.88)');
    topG.addColorStop(1, 'rgba(12, 8, 5, 0)');
    ctx.fillStyle = topG;
    ctx.fillRect(0, 0, W, topGradH);

    const botGradH = Math.min(H * 0.56, isWide ? 360 : 460);
    const botG = ctx.createLinearGradient(0, H - botGradH, 0, H);
    botG.addColorStop(0, 'rgba(12, 8, 5, 0)');
    botG.addColorStop(0.32, 'rgba(12, 8, 5, 0.86)');
    botG.addColorStop(1, 'rgba(10, 6, 4, 0.96)');
    ctx.fillStyle = botG;
    ctx.fillRect(0, H - botGradH, W, botGradH);

    this._drawTopRightControls(ctx, sim, W, true);

    // Headline
    const headY = isWide ? 68 : 96;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = isVictory ? '#F6D365' : '#FF7A59';
    ctx.font = `800 ${isWide ? 38 : 30}px Georgia, serif`;
    ctx.fillText(isVictory ? t.victoryTitle : t.defeatTitle, cx, headY, W - 40);

    ctx.fillStyle = 'rgba(247, 239, 226, 0.86)';
    ctx.font = `600 ${isWide ? 16 : 14}px sans-serif`;
    ctx.fillText(isVictory ? t.victorySub : t.defeatSub, cx, headY + 36, W - 40);

    // Bottom stack anchored cleanly from bottom edge
    const showRevive = sim.canRevive();
    const showDouble = sim.canDoubleScore();
    const rowH = isWide ? 44 : 48;
    const rowY = H - 22 - rowH;
    const playH = isWide ? 52 : 58;
    const playY = rowY - 12 - playH;

    let nextTopY = playY;

    // Opt-in Rewarded Ad buttons (only shown on Poki / CrazyGames / Yandex!)
    if (showRevive || showDouble) {
      const adH = isWide ? 46 : 50;
      const adY = nextTopY - 10 - adH;
      nextTopY = adY;

      if (showRevive && showDouble) {
        const adGap = 10;
        const adW = (panelW - adGap) / 2;
        const x1 = cx - panelW / 2;
        const x2 = x1 + adW + adGap;

        // REVIVE (50% TOFU)
        roundRect(ctx, x1, adY, adW, adH, 12);
        ctx.fillStyle = '#2E8B57';
        ctx.fill();
        ctx.strokeStyle = '#7CE8A8';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `800 ${isWide ? 15 : 13}px sans-serif`;
        ctx.fillText(t.reviveAd, x1 + adW / 2, adY + adH / 2 + 1, adW - 14);
        this._addBtn('revive_ad', x1, adY, adW, adH);

        // 2x SCORE BONUS
        roundRect(ctx, x2, adY, adW, adH, 12);
        ctx.fillStyle = '#B86B14';
        ctx.fill();
        ctx.strokeStyle = '#FFD479';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `800 ${isWide ? 15 : 13}px sans-serif`;
        ctx.fillText(t.doubleScoreAd, x2 + adW / 2, adY + adH / 2 + 1, adW - 14);
        this._addBtn('double_score_ad', x2, adY, adW, adH);
      } else if (showRevive) {
        const adW = Math.min(panelW, 380);
        const adX = cx - adW / 2;
        roundRect(ctx, adX, adY, adW, adH, 12);
        ctx.fillStyle = '#2E8B57';
        ctx.fill();
        ctx.strokeStyle = '#7CE8A8';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `800 ${isWide ? 17 : 15}px sans-serif`;
        ctx.fillText(t.reviveAd, cx, adY + adH / 2 + 1, adW - 16);
        this._addBtn('revive_ad', adX, adY, adW, adH);
      } else if (showDouble) {
        const adW = Math.min(panelW, 380);
        const adX = cx - adW / 2;
        roundRect(ctx, adX, adY, adW, adH, 12);
        ctx.fillStyle = '#B86B14';
        ctx.fill();
        ctx.strokeStyle = '#FFD479';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `800 ${isWide ? 17 : 15}px sans-serif`;
        ctx.fillText(t.doubleScoreAd, cx, adY + adH / 2 + 1, adW - 16);
        this._addBtn('double_score_ad', adX, adY, adW, adH);
      }
    } else if (sim.doubleScoreClaimed) {
      ctx.fillStyle = '#7CE8A8';
      ctx.font = '700 14px sans-serif';
      ctx.fillText(t.doubleClaimed, cx, nextTopY - 16);
      nextTopY -= 26;
    }

    // 4-Stat Strip above buttons
    const stats = [
      { label: t.distance, val: `${Math.round(sim.distanceTraveled)}cm` },
      { label: t.tofuLeft, val: `${sim.remainingPct.toFixed(1)}%` },
      { label: t.grazes, val: `${sim.grazeCount}` },
      { label: t.score, val: `${Math.round(sim.score)}` },
    ];
    const statH = isWide ? 68 : 74;
    const statY = nextTopY - 14 - statH;
    const statGap = 8;
    const statW = (panelW - statGap * 3) / 4;
    const statX0 = cx - panelW / 2;

    for (let i = 0; i < stats.length; i += 1) {
      const x = statX0 + i * (statW + statGap);
      roundRect(ctx, x, statY, statW, statH, 10);
      ctx.fillStyle = 'rgba(26, 19, 14, 0.88)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(244, 218, 178, 0.32)';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.fillStyle = 'rgba(235, 214, 185, 0.72)';
      ctx.font = `700 ${isWide ? 11 : 10}px sans-serif`;
      ctx.fillText(stats[i].label, x + statW / 2, statY + statH * 0.30, statW - 8);

      ctx.fillStyle = '#FFF8EC';
      ctx.font = `800 ${isWide ? 19 : 16}px Georgia, serif`;
      ctx.fillText(stats[i].val, x + statW / 2, statY + statH * 0.68, statW - 8);
    }

    // Primary PLAY AGAIN button
    const playW = Math.min(panelW, 380);
    const playX = cx - playW / 2;
    roundRect(ctx, playX, playY, playW, playH, 14);
    ctx.fillStyle = '#F7EBD5';
    ctx.fill();
    ctx.strokeStyle = '#D49B54';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = '#1B120C';
    ctx.font = `800 ${isWide ? 24 : 22}px Georgia, serif`;
    ctx.fillText(t.playAgain, cx, playY + playH / 2 + 1);
    this._addBtn('play_again', playX, playY, playW, playH);

    // Secondary 3-button row: SAVE CARD, LEADERBOARD, HOME
    const rg = 10;
    const rw = (panelW - rg * 2) / 3;
    const rx0 = cx - panelW / 2;
    const rowItems = [
      { id: 'share', label: t.shareCard },
      { id: 'leaderboard', label: t.leaderboard },
      { id: 'home', label: t.home },
    ];
    for (let i = 0; i < rowItems.length; i += 1) {
      const x = rx0 + i * (rw + rg);
      roundRect(ctx, x, rowY, rw, rowH, 10);
      ctx.fillStyle = 'rgba(26, 19, 14, 0.88)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(244, 218, 178, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = '#F7EFE2';
      ctx.font = `700 ${isWide ? 13 : 12}px sans-serif`;
      ctx.fillText(rowItems[i].label, x + rw / 2, rowY + rowH / 2 + 1, rw - 10);
      this._addBtn(rowItems[i].id, x, rowY, rw, rowH);
    }
  }

  _renderPracticeModal(ctx, sim, t, W, H) {
    ctx.fillStyle = 'rgba(8, 5, 3, 0.80)';
    ctx.fillRect(0, 0, W, H);

    const mw = Math.min(W - 36, 520);
    const mh = Math.min(H - 48, 520);
    const mx = (W - mw) / 2;
    const my = (H - mh) / 2;

    roundRect(ctx, mx, my, mw, mh, 18);
    ctx.fillStyle = '#1D140F';
    ctx.fill();
    ctx.strokeStyle = 'rgba(244, 201, 126, 0.55)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#F7EFE2';
    ctx.font = '800 24px Georgia, serif';
    ctx.fillText(t.practiceTitle, W / 2, my + 38, mw - 32);

    ctx.fillStyle = 'rgba(235, 214, 185, 0.75)';
    ctx.font = '600 13px sans-serif';
    ctx.fillText(t.practiceNote, W / 2, my + 68, mw - 32);

    const stages = [50, 100, 150, 200, 250];
    const labelsEn = [
      '50 cm · Rapid Blades',
      '100 cm · Dual Knife Dice Cage',
      '150 cm · Phantom Cuts',
      '200 cm · Blade Storm',
      '250 cm · Kitchen Breaker',
    ];
    const labelsZh = [
      '50 cm · 疾速斩击',
      '100 cm · 双刀切丁网格',
      '150 cm · 隐形幻影斩',
      '200 cm · 疾风乱斩',
      '250 cm · 厨房粉碎奥义',
    ];

    const listTop = my + 96;
    const closeH = 44;
    const closeY = my + mh - closeH - 18;
    const availH = closeY - listTop - 14;
    const step = availH / stages.length;
    const bh = Math.max(36, step - 10);

    for (let i = 0; i < stages.length; i += 1) {
      const bx = mx + 24;
      const by = listTop + i * step;
      const bw = mw - 48;
      roundRect(ctx, bx, by, bw, bh, 10);
      ctx.fillStyle = 'rgba(42, 30, 22, 0.95)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(244, 201, 126, 0.35)';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.fillStyle = '#FFF6E8';
      ctx.font = '700 17px Georgia, serif';
      ctx.fillText(sim.language === 'zh' ? labelsZh[i] : labelsEn[i], W / 2, by + bh / 2 + 1, bw - 20);
      this._addBtn('practice_jump', bx, by, bw, bh, stages[i]);
    }

    const cw = 180;
    const cx = (W - cw) / 2;
    roundRect(ctx, cx, closeY, cw, closeH, 12);
    ctx.fillStyle = '#F7EBD5';
    ctx.fill();
    ctx.fillStyle = '#1C130E';
    ctx.font = '800 16px sans-serif';
    ctx.fillText(t.close, W / 2, closeY + closeH / 2 + 1);
    this._addBtn('close_modal', cx, closeY, cw, closeH);
  }

  _renderLeaderboardModal(ctx, sim, t, W, H) {
    ctx.fillStyle = 'rgba(8, 5, 3, 0.80)';
    ctx.fillRect(0, 0, W, H);

    const mw = Math.min(W - 36, 520);
    const mh = Math.min(H - 48, 560);
    const mx = (W - mw) / 2;
    const my = (H - mh) / 2;

    roundRect(ctx, mx, my, mw, mh, 18);
    ctx.fillStyle = '#1D140F';
    ctx.fill();
    ctx.strokeStyle = 'rgba(244, 201, 126, 0.55)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#F7EFE2';
    ctx.font = '800 24px Georgia, serif';
    ctx.fillText(t.leaderboardTitle, W / 2, my + 38, mw - 32);

    const closeH = 44;
    const closeY = my + mh - closeH - 18;
    const entries = sim.leaderboardEntries || [];

    if (sim.leaderboardLoading && entries.length === 0) {
      ctx.fillStyle = 'rgba(235, 214, 185, 0.75)';
      ctx.font = '600 17px sans-serif';
      ctx.fillText(t.loading, W / 2, my + mh * 0.45);
    } else {
      const show = entries.slice(0, 8);
      const listTop = my + 74;
      const availH = closeY - listTop - 12;
      const step = Math.min(52, availH / Math.max(1, show.length));
      const rh = Math.max(32, step - 8);

      for (let i = 0; i < show.length; i += 1) {
        const e = show[i];
        const ry = listTop + i * step;
        roundRect(ctx, mx + 22, ry, mw - 44, rh, 10);
        ctx.fillStyle = e.username === 'YOU' ? 'rgba(212, 155, 84, 0.25)' : 'rgba(38, 27, 20, 0.9)';
        ctx.fill();

        ctx.textAlign = 'left';
        ctx.fillStyle = i < 3 ? '#F6D365' : '#E8D6BE';
        ctx.font = '800 17px Georgia, serif';
        ctx.fillText(`#${e.rank || i + 1}`, mx + 36, ry + rh / 2 + 1);

        ctx.fillStyle = '#FFF8EC';
        ctx.font = '700 16px sans-serif';
        ctx.fillText(String(e.username || 'PLAYER').slice(0, 14), mx + 88, ry + rh / 2 + 1);

        ctx.textAlign = 'right';
        ctx.fillStyle = '#F4C97E';
        ctx.font = '800 17px Georgia, serif';
        ctx.fillText(`${Math.round(Number(e.score) || 0)}`, mx + mw - 36, ry + rh / 2 + 1);
      }
    }

    const cw = 180;
    const cx = (W - cw) / 2;
    roundRect(ctx, cx, closeY, cw, closeH, 12);
    ctx.fillStyle = '#F7EBD5';
    ctx.fill();
    ctx.fillStyle = '#1C130E';
    ctx.font = '800 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(t.close, W / 2, closeY + closeH / 2 + 1);
    this._addBtn('close_modal', cx, closeY, cw, closeH);
  }
}
