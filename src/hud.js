/**
 * Tofu Slasher 3D — Faithful 1:1 Zangeki Tofu (斬撃豆腐) Minimalist Canvas 2D HUD
 * Zero heavy glass boxes! Adapts seamlessly to BOTH 16:9 Desktop (right-side column keeping
 * the center cutting board, tofu, and chef 100% unobstructed) AND 9:16 Mobile (clean translucent
 * bottom stack keeping hero tofu clearly visible above the UI).
 * Supports EN / 中文 / 日本語 instant toggle and portal-gated Rewarded Ad placements.
 */

const COPY = {
  en: {
    langLabel: 'EN',
    subtitle: 'TOFU SLASHER 3D',
    start: 'START',
    leaderboard: 'LEADERBOARD',
    practice: 'PRACTICE',
    modes: {
      normal: {
        name: 'CHEF',
        diff: 'NORMAL',
        line1: 'Advance 300 cm down the board.',
        line2: 'Ram his forehead with your tofu corner.',
      },
      hard: {
        name: 'IAIDO',
        diff: 'HARD',
        line1: 'Lingering cuts stay on the board.',
        line2: 'They detonate together on the sheath-click.',
      },
      extreme: {
        name: '3-BLADE',
        diff: 'VERY HARD',
        line1: 'Three blades strike at once.',
        line2: 'Thread the narrow gaps between them.',
      },
    },
    best: 'BEST',
    cleared: 'CLEARED',
    cmLeft: (cm) => `${cm} cm left`,
    fromChef: (cm) => `${cm} cm from the Chef`,
    graze: 'GRAZE +150',
    practiceBadge: 'PRACTICE',
    practiceTitle: 'PRACTICE STAGE JUMP',
    practiceNote: 'Jump to any 50 cm phase. Does not overwrite Leaderboard PB.',
    leaderboardTitle: 'LEADERBOARD',
    loading: 'Loading...',
    close: 'CLOSE',
    victoryTitle: 'You knocked out the Chef!',
    victorySub: 'Direct hit with your tofu corner.',
    defeatTitle: 'You became a delicious bowl of Miso Soup.',
    tofuLeft: 'TOFU',
    score: 'SCORE',
    playAgain: 'PLAY AGAIN',
    reviveAd: '▶ REVIVE 50%',
    doubleScoreAd: '▶ 2× SCORE',
    doubleClaimed: '2× SCORE CLAIMED',
    shareCard: 'SAVE CARD',
    home: 'TITLE',
  },
  zh: {
    langLabel: '中文',
    subtitle: '',
    start: '开始',
    leaderboard: '排行榜',
    practice: '阶段练习',
    modes: {
      normal: {
        name: '主厨',
        diff: '普通',
        line1: '穿过 300 cm 砧板，躲开厨师的刀锋。',
        line2: '用豆腐角，撞他的脑门。',
      },
      hard: {
        name: '拔刀',
        diff: '困难',
        line1: '斩击线会滞留在空中与砧板上。',
        line2: '听见収刀声的瞬间同时引爆。',
      },
      extreme: {
        name: '三刃',
        diff: '极难',
        line1: '三把刀同时挥出密集斩击。',
        line2: '钻进三刃之间的窄缝求生。',
      },
    },
    best: '最佳',
    cleared: '已通关',
    cmLeft: (cm) => `还有 ${cm} cm`,
    fromChef: (cm) => `离厨师还有 ${cm}cm`,
    graze: '擦刀 +150',
    practiceBadge: '练习模式',
    practiceTitle: '阶段直达练习',
    practiceNote: '直达任意 50 cm 阶段，不覆盖排行榜最高分。',
    leaderboardTitle: '排行榜',
    loading: '加载中…',
    close: '关闭',
    victoryTitle: '用豆腐角击倒了主厨！',
    victorySub: '一记精准的豆腐角头槌！',
    defeatTitle: '化作了一碗美味的味噌汤。',
    tofuLeft: '剩余豆腐',
    score: '得分',
    playAgain: '再来一局',
    reviveAd: '▶ 复活 50%',
    doubleScoreAd: '▶ 2× 得分',
    doubleClaimed: '已领取 2× 得分',
    shareCard: '保存战绩卡',
    home: '返回标题',
  },
  ja: {
    langLabel: '日本語',
    subtitle: '',
    start: '開始',
    leaderboard: 'ランキング',
    practice: '練習',
    modes: {
      normal: {
        name: '板前',
        diff: '普通',
        line1: '300 cm のまな板を突き進め。',
        line2: '豆腐の角で、あいつの額をぶつけろ。',
      },
      hard: {
        name: '抜刀',
        diff: '困難',
        line1: '残る斬撃線がまな板に刻まれる。',
        line2: '収刀の音とともに一斉に炸裂する。',
      },
      extreme: {
        name: '三刃',
        diff: '極難',
        line1: '三本の刃が同時に襲いかかる。',
        line2: '三刃のわずかな隙間をくぐり抜けろ。',
      },
    },
    best: 'ベスト',
    cleared: 'クリア',
    cmLeft: (cm) => `残り ${cm} cm`,
    fromChef: (cm) => `料理長まであと ${cm}cm`,
    graze: 'かすり +150',
    practiceBadge: '練習',
    practiceTitle: 'ステージ練習',
    practiceNote: '任意の 50 cm 地点から開始（記録は保存されません）。',
    leaderboardTitle: 'ランキング',
    loading: '読み込み中…',
    close: '閉じる',
    victoryTitle: '料理長をノックアウト！',
    victorySub: '豆腐の角が額にクリーンヒット！',
    defeatTitle: '美味しい味噌汁になりました。',
    tofuLeft: '残り豆腐',
    score: 'スコア',
    playAgain: 'もう一度',
    reviveAd: '▶ 50%で復活',
    doubleScoreAd: '▶ スコア 2×',
    doubleClaimed: 'スコア 2× 獲得済',
    shareCard: '記録保存',
    home: 'タイトル',
  },
};

const FONT_SERIF = '"Hiragino Mincho ProN", "Songti SC", "Yu Mincho", Georgia, serif';
const FONT_COND = '"DIN Condensed", "Arial Narrow", "Helvetica Neue", Arial, sans-serif';
const FONT_SANS = '"Hiragino Sans", "PingFang SC", "Helvetica Neue", Arial, sans-serif';

function drawTextShadow(ctx, text, x, y, maxW) {
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.72)';
  ctx.shadowBlur = 8;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 2;
  if (maxW) ctx.fillText(text, x, y, maxW);
  else ctx.fillText(text, x, y);
  ctx.restore();
}

function drawMuteIcon(ctx, cx, cy, muted, size = 18) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = muted ? 'rgba(255, 110, 96, 0.92)' : 'rgba(245, 242, 236, 0.92)';
  ctx.fillStyle = muted ? 'rgba(255, 110, 96, 0.92)' : 'rgba(245, 242, 236, 0.92)';
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const s = size * 0.5;
  // Speaker body
  ctx.beginPath();
  ctx.moveTo(-s * 0.8, -s * 0.32);
  ctx.lineTo(-s * 0.35, -s * 0.32);
  ctx.lineTo(s * 0.15, -s * 0.75);
  ctx.lineTo(s * 0.15, s * 0.75);
  ctx.lineTo(-s * 0.35, s * 0.32);
  ctx.lineTo(-s * 0.8, s * 0.32);
  ctx.closePath();
  ctx.fill();

  if (muted) {
    ctx.beginPath();
    ctx.moveTo(s * 0.42, -s * 0.35);
    ctx.lineTo(s * 0.95, s * 0.35);
    ctx.moveTo(s * 0.95, -s * 0.35);
    ctx.lineTo(s * 0.42, s * 0.35);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(s * 0.25, 0, s * 0.42, -0.7, 0.7);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(s * 0.25, 0, s * 0.75, -0.75, 0.75);
    ctx.stroke();
  }
  ctx.restore();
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

    if (sim.flashAlpha > 0.01) {
      ctx.fillStyle = sim.state === 'victory'
        ? `rgba(255, 245, 225, ${sim.flashAlpha})`
        : `rgba(255, 235, 230, ${sim.flashAlpha * 0.65})`;
      ctx.fillRect(0, 0, W, H);
    }

    const t = COPY[sim.language] || COPY.en;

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

  _drawMinimalTopRight(ctx, sim, t, W, showLang = true) {
    const pad = W < 520 ? 16 : 24;
    const muteW = 36;
    const muteH = 34;
    const muteX = W - pad - muteW;
    const muteY = pad;

    drawMuteIcon(ctx, muteX + muteW / 2, muteY + muteH / 2, sim.muted, 18);
    this._addBtn('mute', muteX, muteY, muteW, muteH);

    if (showLang) {
      const langW = 54;
      const langX = muteX - 10 - langW;
      ctx.strokeStyle = 'rgba(234, 231, 223, 0.42)';
      ctx.lineWidth = 1;
      ctx.strokeRect(langX, muteY + 3, langW, muteH - 6);
      ctx.fillStyle = '#EAE7DF';
      ctx.font = `600 12px ${FONT_SANS}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(t.langLabel, langX + langW / 2, muteY + muteH / 2);
      this._addBtn('lang', langX, muteY, langW, muteH);
    }
  }

  _renderTitle(ctx, sim, t, W, H) {
    const aspect = W / Math.max(1, H);
    const isDesktop = aspect >= 1.15;

    this._drawMinimalTopRight(ctx, sim, t, W, true);

    // Top-left: Large stacked vertical serif 斬撃 / 豆腐
    const padL = isDesktop ? 38 : 22;
    const padT = isDesktop ? 36 : 26;
    const titleSize = isDesktop ? Math.min(76, Math.round(H * 0.105)) : Math.min(58, Math.round(W * 0.145));

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#F5F2EC';
    ctx.font = `700 ${titleSize}px ${FONT_SERIF}`;
    drawTextShadow(ctx, '斬撃', padL, padT);
    drawTextShadow(ctx, '豆腐', padL, padT + titleSize * 1.04);

    if (t.subtitle) {
      ctx.fillStyle = 'rgba(234, 231, 223, 0.74)';
      ctx.font = `600 ${isDesktop ? 13 : 11}px ${FONT_SANS}`;
      drawTextShadow(ctx, t.subtitle, padL + 4, padT + titleSize * 2.15);
    }

    const modes = ['normal', 'hard', 'extreme'];
    const curMode = t.modes[sim.difficulty] || t.modes.normal;
    const curRec = sim.savedState.modes[sim.difficulty] || { bestCm: 0, bestPct: 0, cleared: false };
    const pbLine = curRec.cleared
      ? `${t.cleared}  ·  ${curRec.bestPct.toFixed(1)}%`
      : `${t.best}  ${curRec.bestCm} cm`;

    if (isDesktop) {
      // 16:9 DESKTOP: Sleek right-side column (~300px wide) — center board, tofu & chef 100% unobstructed!
      const colW = Math.min(300, Math.max(250, Math.round(W * 0.25)));
      const colX = W - colW - 34;

      // Subtle right-edge gradient scrim only behind column
      const sideG = ctx.createLinearGradient(colX - 50, 0, W, 0);
      sideG.addColorStop(0, 'rgba(12, 11, 10, 0)');
      sideG.addColorStop(0.35, 'rgba(12, 11, 10, 0.45)');
      sideG.addColorStop(1, 'rgba(12, 11, 10, 0.68)');
      ctx.fillStyle = sideG;
      ctx.fillRect(colX - 50, 0, colW + 84, H);

      const colH = 310;
      const topY = Math.max(78, Math.round((H - colH) * 0.54));

      // 3 Mode Tabs across top of right column
      const tabGap = 6;
      const tabW = (colW - tabGap * 2) / 3;
      const tabH = 54;
      for (let i = 0; i < modes.length; i += 1) {
        const m = modes[i];
        const active = sim.difficulty === m;
        const tx = colX + i * (tabW + tabGap);
        ctx.fillStyle = active ? '#EAE7DF' : 'rgba(18, 16, 14, 0.52)';
        ctx.fillRect(tx, topY, tabW, tabH);
        ctx.strokeStyle = active ? '#EAE7DF' : 'rgba(234, 231, 223, 0.36)';
        ctx.lineWidth = 1;
        ctx.strokeRect(tx, topY, tabW, tabH);

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = active ? '#181614' : '#EAE7DF';
        ctx.font = `700 15px ${FONT_SERIF}`;
        ctx.fillText(t.modes[m].name, tx + tabW / 2, topY + 20, tabW - 8);

        ctx.fillStyle = active ? 'rgba(24, 22, 20, 0.68)' : 'rgba(234, 231, 223, 0.62)';
        ctx.font = `600 10px ${FONT_SANS}`;
        ctx.fillText(t.modes[m].diff, tx + tabW / 2, topY + 39, tabW - 8);

        this._addBtn('mode', tx, topY, tabW, tabH, m);
      }

      // 2-line tagline + PB
      const descY = topY + tabH + 22;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = 'rgba(245, 242, 236, 0.90)';
      ctx.font = `500 13px ${FONT_SANS}`;
      drawTextShadow(ctx, curMode.line1, colX, descY, colW);
      drawTextShadow(ctx, curMode.line2, colX, descY + 20, colW);

      ctx.fillStyle = 'rgba(234, 231, 223, 0.66)';
      ctx.font = `600 12px ${FONT_SANS}`;
      drawTextShadow(ctx, pbLine, colX, descY + 48, colW);

      // Flat off-white #EAE7DF START button
      const startY = descY + 82;
      const startH = 52;
      ctx.fillStyle = '#EAE7DF';
      ctx.fillRect(colX, startY, colW, startH);
      ctx.fillStyle = '#181614';
      ctx.font = `700 20px ${FONT_SERIF}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(t.start, colX + colW / 2, startY + startH / 2 + 1);
      this._addBtn('start', colX, startY, colW, startH);

      // Bottom text links: LEADERBOARD | PRACTICE
      const linkY = startY + startH + 18;
      const linkH = 34;
      const halfW = colW / 2;
      ctx.font = `600 13px ${FONT_SANS}`;
      ctx.fillStyle = 'rgba(234, 231, 223, 0.82)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      drawTextShadow(ctx, t.leaderboard, colX + halfW * 0.5, linkY + linkH / 2, halfW - 8);
      drawTextShadow(ctx, t.practice, colX + halfW * 1.5, linkY + linkH / 2, halfW - 8);

      // Subtle vertical divider
      ctx.fillStyle = 'rgba(234, 231, 223, 0.30)';
      ctx.fillRect(colX + halfW, linkY + 9, 1, 16);

      this._addBtn('leaderboard', colX, linkY, halfW, linkH);
      this._addBtn('practice', colX + halfW, linkY, halfW, linkH);
    } else {
      // 9:16 MOBILE: Clean translucent bottom stack keeping hero tofu clearly visible above!
      const padX = 20;
      const panelW = W - padX * 2;

      const botG = ctx.createLinearGradient(0, H - 300, 0, H);
      botG.addColorStop(0, 'rgba(12, 11, 10, 0)');
      botG.addColorStop(0.35, 'rgba(12, 11, 10, 0.52)');
      botG.addColorStop(1, 'rgba(10, 9, 8, 0.82)');
      ctx.fillStyle = botG;
      ctx.fillRect(0, H - 300, W, 300);

      const linkH = 34;
      const linkY = H - 16 - linkH;
      const startH = 50;
      const startY = linkY - 12 - startH;
      const descH = 42;
      const descY = startY - 10 - descH;
      const tabH = 52;
      const tabY = descY - 12 - tabH;

      // 3 mode cards (active solid off-white #EAE7DF, inactive dark translucent with 1px light border)
      const tabGap = 8;
      const tabW = (panelW - tabGap * 2) / 3;
      for (let i = 0; i < modes.length; i += 1) {
        const m = modes[i];
        const active = sim.difficulty === m;
        const tx = padX + i * (tabW + tabGap);
        ctx.fillStyle = active ? '#EAE7DF' : 'rgba(18, 16, 14, 0.54)';
        ctx.fillRect(tx, tabY, tabW, tabH);
        ctx.strokeStyle = active ? '#EAE7DF' : 'rgba(234, 231, 223, 0.36)';
        ctx.lineWidth = 1;
        ctx.strokeRect(tx, tabY, tabW, tabH);

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = active ? '#181614' : '#EAE7DF';
        ctx.font = `700 14px ${FONT_SERIF}`;
        ctx.fillText(t.modes[m].name, tx + tabW / 2, tabY + 19, tabW - 8);

        ctx.fillStyle = active ? 'rgba(24, 22, 20, 0.68)' : 'rgba(234, 231, 223, 0.62)';
        ctx.font = `600 10px ${FONT_SANS}`;
        ctx.fillText(t.modes[m].diff, tx + tabW / 2, tabY + 37, tabW - 8);

        this._addBtn('mode', tx, tabY, tabW, tabH, m);
      }

      // 2-line tagline + PB
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillStyle = 'rgba(245, 242, 236, 0.90)';
      ctx.font = `500 12px ${FONT_SANS}`;
      drawTextShadow(ctx, `${curMode.line2}`, W / 2, descY + 2, panelW);
      ctx.fillStyle = 'rgba(234, 231, 223, 0.68)';
      ctx.font = `600 11px ${FONT_SANS}`;
      drawTextShadow(ctx, pbLine, W / 2, descY + 22, panelW);

      // Flat off-white #EAE7DF START button
      ctx.fillStyle = '#EAE7DF';
      ctx.fillRect(padX, startY, panelW, startH);
      ctx.fillStyle = '#181614';
      ctx.font = `700 19px ${FONT_SERIF}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(t.start, W / 2, startY + startH / 2 + 1);
      this._addBtn('start', padX, startY, panelW, startH);

      // Bottom text links
      const halfW = panelW / 2;
      ctx.font = `600 13px ${FONT_SANS}`;
      ctx.fillStyle = 'rgba(234, 231, 223, 0.85)';
      drawTextShadow(ctx, t.leaderboard, padX + halfW * 0.5, linkY + linkH / 2, halfW - 8);
      drawTextShadow(ctx, t.practice, padX + halfW * 1.5, linkY + linkH / 2, halfW - 8);
      ctx.fillStyle = 'rgba(234, 231, 223, 0.30)';
      ctx.fillRect(padX + halfW, linkY + 9, 1, 16);

      this._addBtn('leaderboard', padX, linkY, halfW, linkH);
      this._addBtn('practice', padX + halfW, linkY, halfW, linkH);
    }
  }

  _renderPlaying(ctx, sim, t, W, H) {
    // ZERO DARK BOXES/CARDS — pure Zangeki Tofu minimalist HUD!
    const isNarrow = W < 520;
    const padX = isNarrow ? 16 : 28;
    const padY = isNarrow ? 14 : 18;

    // Top-left: Large crisp condensed sans-serif 100.0% (flashes #FF4D3A for 0.35s when sliced!)
    const pct = sim.remainingPct;
    const pctColor = sim.sliceAlertTimer > 0
      ? '#FF4D3A'
      : pct < 18
        ? '#FF6B5A'
        : '#FFFFFF';

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = pctColor;
    ctx.font = `700 ${isNarrow ? 38 : 48}px ${FONT_COND}`;
    drawTextShadow(ctx, `${pct.toFixed(1)}%`, padX, padY);

    if (sim.isPractice) {
      ctx.fillStyle = 'rgba(234, 231, 223, 0.72)';
      ctx.font = `600 11px ${FONT_SANS}`;
      drawTextShadow(ctx, t.practiceBadge, padX + 2, padY + (isNarrow ? 42 : 52));
    }

    // Top-right: Minimalist mute icon above "还有 XXX cm" / "XXX cm left"
    const muteW = 32;
    const muteH = 26;
    const muteX = W - padX - muteW;
    const muteY = padY - 2;
    drawMuteIcon(ctx, muteX + muteW / 2, muteY + muteH / 2, sim.muted, 16);
    this._addBtn('mute', muteX, muteY, muteW, muteH);

    ctx.textAlign = 'right';
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `600 ${isNarrow ? 16 : 19}px ${FONT_SANS}`;
    drawTextShadow(ctx, t.cmLeft(Math.ceil(sim.distanceRemaining)), W - padX, padY + 26);

    // Full-width ultra-thin 2px white progress line right below the numbers, with 5 upward tick marks!
    const lineY = padY + (isNarrow ? 54 : 60);
    const lineW = W - padX * 2;
    const fillRatio = Math.max(0, Math.min(1, sim.distanceTraveled / 300));

    ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.fillRect(padX, lineY, lineW, 2);

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(padX, lineY, lineW * fillRatio, 2);

    // 5 upward tick marks dividing the 6 x 50cm segments
    for (let i = 1; i <= 5; i += 1) {
      const tx = padX + (lineW * i) / 6;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
      ctx.fillRect(tx - 0.5, lineY - 6, 1.5, 6);
    }

    // Upper-center plain floating white phase callout text (ZERO background box, soft shadow only!)
    if (sim.phaseBanner) {
      const b = sim.phaseBanner;
      const alpha = Math.min(1, b.timer * 1.6, (b.maxTimer - b.timer) * 4.0 + 0.12);
      const msg = sim.language === 'zh' ? b.zhText : sim.language === 'ja' ? b.jaText : b.enText;
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `600 ${isNarrow ? 18 : 24}px ${FONT_SERIF}`;
      drawTextShadow(ctx, msg, W / 2, lineY + 26, W - 40);
      ctx.restore();
    }

    // Subtle floating GRAZE text
    if (sim.grazeBannerTimer > 0) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, sim.grazeBannerTimer * 2);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFE4A0';
      ctx.font = `700 ${isNarrow ? 16 : 20}px ${FONT_COND}`;
      drawTextShadow(ctx, t.graze, W / 2, H * 0.30 - (0.8 - sim.grazeBannerTimer) * 28);
      ctx.restore();
    }
  }

  _renderResult(ctx, sim, t, W, H) {
    const isVictory = sim.state === 'victory';
    const isWide = W >= H * 1.1;
    const cx = W / 2;
    const panelW = Math.min(W - 36, isWide ? 420 : 340);

    // Soft bottom vignette for crisp minimal text legibility over live 3D Miso Soup / KO scene
    const botG = ctx.createLinearGradient(0, H * 0.45, 0, H);
    botG.addColorStop(0, 'rgba(10, 9, 8, 0)');
    botG.addColorStop(0.5, 'rgba(10, 9, 8, 0.58)');
    botG.addColorStop(1, 'rgba(10, 9, 8, 0.88)');
    ctx.fillStyle = botG;
    ctx.fillRect(0, H * 0.45, W, H * 0.55);

    this._drawMinimalTopRight(ctx, sim, t, W, true);

    // Top editorial headline
    const headY = isWide ? 56 : 74;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#F5F2EC';
    ctx.font = `600 ${isWide ? 26 : 20}px ${FONT_SERIF}`;
    drawTextShadow(ctx, isVictory ? t.victoryTitle : t.defeatTitle, cx, headY, W - 40);

    // Huge distance / remaining readout
    const bigText = isVictory
      ? `${sim.remainingPct.toFixed(1)}%`
      : `${Math.round(sim.distanceTraveled)} cm`;
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 ${isWide ? 62 : 52}px ${FONT_COND}`;
    drawTextShadow(ctx, bigText, cx, headY + (isWide ? 38 : 34));

    const subLine = isVictory
      ? `${t.score} ${Math.round(sim.score)}`
      : `${t.fromChef(Math.ceil(sim.distanceRemaining))}  ·  ${t.score} ${Math.round(sim.score)}`;
    ctx.fillStyle = 'rgba(234, 231, 223, 0.80)';
    ctx.font = `500 ${isWide ? 14 : 13}px ${FONT_SANS}`;
    drawTextShadow(ctx, subLine, cx, headY + (isWide ? 106 : 92), W - 40);

    // Bottom stack anchored cleanly from bottom edge
    const showRevive = sim.canRevive();
    const showDouble = sim.canDoubleScore();

    const rowH = 34;
    const rowY = H - 18 - rowH;
    const playH = 50;
    const playY = rowY - 14 - playH;
    let nextTopY = playY;

    // Clean opt-in Rewarded Ad buttons (Poki / CrazyGames / Yandex only; hidden on itch / standalone)
    if (showRevive || showDouble) {
      const adH = 42;
      const adY = nextTopY - 10 - adH;
      nextTopY = adY;

      if (showRevive && showDouble) {
        const gap = 10;
        const adW = (panelW - gap) / 2;
        const x1 = cx - panelW / 2;
        const x2 = x1 + adW + gap;

        ctx.fillStyle = 'rgba(24, 22, 20, 0.72)';
        ctx.fillRect(x1, adY, adW, adH);
        ctx.strokeStyle = 'rgba(130, 224, 170, 0.85)';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(x1, adY, adW, adH);
        ctx.fillStyle = '#A8F0C4';
        ctx.font = `700 13px ${FONT_SANS}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(t.reviveAd, x1 + adW / 2, adY + adH / 2, adW - 10);
        this._addBtn('revive_ad', x1, adY, adW, adH);

        ctx.fillStyle = 'rgba(24, 22, 20, 0.72)';
        ctx.fillRect(x2, adY, adW, adH);
        ctx.strokeStyle = 'rgba(244, 205, 126, 0.85)';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(x2, adY, adW, adH);
        ctx.fillStyle = '#F6D992';
        ctx.fillText(t.doubleScoreAd, x2 + adW / 2, adY + adH / 2, adW - 10);
        this._addBtn('double_score_ad', x2, adY, adW, adH);
      } else {
        const isRev = showRevive;
        const adX = cx - panelW / 2;
        ctx.fillStyle = 'rgba(24, 22, 20, 0.72)';
        ctx.fillRect(adX, adY, panelW, adH);
        ctx.strokeStyle = isRev ? 'rgba(130, 224, 170, 0.85)' : 'rgba(244, 205, 126, 0.85)';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(adX, adY, panelW, adH);
        ctx.fillStyle = isRev ? '#A8F0C4' : '#F6D992';
        ctx.font = `700 14px ${FONT_SANS}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(isRev ? t.reviveAd : t.doubleScoreAd, cx, adY + adH / 2, panelW - 16);
        this._addBtn(isRev ? 'revive_ad' : 'double_score_ad', adX, adY, panelW, adH);
      }
    } else if (sim.doubleScoreClaimed) {
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#A8F0C4';
      ctx.font = `600 12px ${FONT_SANS}`;
      drawTextShadow(ctx, t.doubleClaimed, cx, nextTopY - 14);
    }

    // Flat off-white #EAE7DF PLAY AGAIN button
    const playX = cx - panelW / 2;
    ctx.fillStyle = '#EAE7DF';
    ctx.fillRect(playX, playY, panelW, playH);
    ctx.fillStyle = '#181614';
    ctx.font = `700 19px ${FONT_SERIF}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(t.playAgain, cx, playY + playH / 2 + 1);
    this._addBtn('play_again', playX, playY, panelW, playH);

    // Clean bottom text links: SAVE CARD | LEADERBOARD | TITLE
    const thirdW = panelW / 3;
    const rx0 = cx - panelW / 2;
    const rowItems = [
      { id: 'share', label: t.shareCard },
      { id: 'leaderboard', label: t.leaderboard },
      { id: 'home', label: t.home },
    ];
    ctx.font = `600 12px ${FONT_SANS}`;
    ctx.fillStyle = 'rgba(234, 231, 223, 0.82)';
    for (let i = 0; i < rowItems.length; i += 1) {
      const x = rx0 + i * thirdW;
      drawTextShadow(ctx, rowItems[i].label, x + thirdW / 2, rowY + rowH / 2, thirdW - 8);
      if (i > 0) {
        ctx.fillStyle = 'rgba(234, 231, 223, 0.28)';
        ctx.fillRect(x, rowY + 9, 1, 16);
        ctx.fillStyle = 'rgba(234, 231, 223, 0.82)';
      }
      this._addBtn(rowItems[i].id, x, rowY, thirdW, rowH);
    }
  }

  _renderPracticeModal(ctx, sim, t, W, H) {
    ctx.fillStyle = 'rgba(10, 9, 8, 0.82)';
    ctx.fillRect(0, 0, W, H);

    const mw = Math.min(W - 32, 460);
    const mh = Math.min(H - 48, 480);
    const mx = (W - mw) / 2;
    const my = (H - mh) / 2;

    ctx.fillStyle = '#161412';
    ctx.fillRect(mx, my, mw, mh);
    ctx.strokeStyle = 'rgba(234, 231, 223, 0.35)';
    ctx.lineWidth = 1;
    ctx.strokeRect(mx, my, mw, mh);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#F5F2EC';
    ctx.font = `700 20px ${FONT_SERIF}`;
    ctx.fillText(t.practiceTitle, W / 2, my + 34, mw - 32);

    ctx.fillStyle = 'rgba(234, 231, 223, 0.65)';
    ctx.font = `500 12px ${FONT_SANS}`;
    ctx.fillText(t.practiceNote, W / 2, my + 60, mw - 32);

    const stages = [50, 100, 150, 200, 250];
    const labels = sim.language === 'zh'
      ? ['50 cm · 斩击变快了', '100 cm · 双刀与棋盘格斩击', '150 cm · 看不见的斩击', '200 cm · 还要更快', '250 cm · 连厨房一起切碎']
      : sim.language === 'ja'
        ? ['50 cm · 斬撃が速くなってきた', '100 cm · 二本包丁と賽の目斬撃', '150 cm · 見えない斬撃', '200 cm · もっと速く', '250 cm · 厨房ごと切り刻む']
        : ['50 cm · Faster Slashes', '100 cm · Dual Knives & Dice Cage', '150 cm · Invisible Slashes', '200 cm · Even Faster', '250 cm · Kitchen Shredder'];

    const listTop = my + 86;
    const closeH = 42;
    const closeY = my + mh - closeH - 18;
    const availH = closeY - listTop - 14;
    const step = availH / stages.length;
    const bh = Math.max(34, step - 8);

    for (let i = 0; i < stages.length; i += 1) {
      const bx = mx + 22;
      const by = listTop + i * step;
      const bw = mw - 44;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.fillRect(bx, by, bw, bh);
      ctx.strokeStyle = 'rgba(234, 231, 223, 0.28)';
      ctx.lineWidth = 1;
      ctx.strokeRect(bx, by, bw, bh);

      ctx.fillStyle = '#F5F2EC';
      ctx.font = `600 15px ${FONT_SERIF}`;
      ctx.fillText(labels[i], W / 2, by + bh / 2 + 1, bw - 16);
      this._addBtn('practice_jump', bx, by, bw, bh, stages[i]);
    }

    const cw = 160;
    const cx = (W - cw) / 2;
    ctx.fillStyle = '#EAE7DF';
    ctx.fillRect(cx, closeY, cw, closeH);
    ctx.fillStyle = '#181614';
    ctx.font = `700 14px ${FONT_SANS}`;
    ctx.fillText(t.close, W / 2, closeY + closeH / 2 + 1);
    this._addBtn('close_modal', cx, closeY, cw, closeH);
  }

  _renderLeaderboardModal(ctx, sim, t, W, H) {
    ctx.fillStyle = 'rgba(10, 9, 8, 0.82)';
    ctx.fillRect(0, 0, W, H);

    const mw = Math.min(W - 32, 460);
    const mh = Math.min(H - 48, 520);
    const mx = (W - mw) / 2;
    const my = (H - mh) / 2;

    ctx.fillStyle = '#161412';
    ctx.fillRect(mx, my, mw, mh);
    ctx.strokeStyle = 'rgba(234, 231, 223, 0.35)';
    ctx.lineWidth = 1;
    ctx.strokeRect(mx, my, mw, mh);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#F5F2EC';
    ctx.font = `700 20px ${FONT_SERIF}`;
    ctx.fillText(t.leaderboardTitle, W / 2, my + 34, mw - 32);

    const closeH = 42;
    const closeY = my + mh - closeH - 18;
    const entries = sim.leaderboardEntries || [];

    if (sim.leaderboardLoading && entries.length === 0) {
      ctx.fillStyle = 'rgba(234, 231, 223, 0.70)';
      ctx.font = `500 15px ${FONT_SANS}`;
      ctx.fillText(t.loading, W / 2, my + mh * 0.45);
    } else {
      const show = entries.slice(0, 8);
      const listTop = my + 68;
      const availH = closeY - listTop - 12;
      const step = Math.min(48, availH / Math.max(1, show.length));
      const rh = Math.max(30, step - 6);

      for (let i = 0; i < show.length; i += 1) {
        const e = show[i];
        const ry = listTop + i * step;
        ctx.fillStyle = e.username === 'YOU' ? 'rgba(234, 231, 223, 0.14)' : 'rgba(255, 255, 255, 0.04)';
        ctx.fillRect(mx + 20, ry, mw - 40, rh);

        ctx.textAlign = 'left';
        ctx.fillStyle = i < 3 ? '#EAE7DF' : 'rgba(234, 231, 223, 0.65)';
        ctx.font = `700 15px ${FONT_COND}`;
        ctx.fillText(`#${e.rank || i + 1}`, mx + 32, ry + rh / 2 + 1);

        ctx.fillStyle = '#F5F2EC';
        ctx.font = `600 14px ${FONT_SANS}`;
        ctx.fillText(String(e.username || 'PLAYER').slice(0, 14), mx + 78, ry + rh / 2 + 1);

        ctx.textAlign = 'right';
        ctx.fillStyle = '#EAE7DF';
        ctx.font = `700 15px ${FONT_COND}`;
        ctx.fillText(`${Math.round(e.score || 0)}`, mx + mw - 32, ry + rh / 2 + 1);
      }
    }

    const cw = 160;
    const cx = (W - cw) / 2;
    ctx.fillStyle = '#EAE7DF';
    ctx.fillRect(cx, closeY, cw, closeH);
    ctx.fillStyle = '#181614';
    ctx.font = `700 14px ${FONT_SANS}`;
    ctx.textAlign = 'center';
    ctx.fillText(t.close, W / 2, closeY + closeH / 2 + 1);
    this._addBtn('close_modal', cx, closeY, cw, closeH);
  }
}
