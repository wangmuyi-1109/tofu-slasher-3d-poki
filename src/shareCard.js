/**
 * Tofu Slasher 3D — 720x1080 Canvas Share Card Exporter
 * Composites the live 3D WebGL scene with Japanese izakaya typography,
 * hanko stamp, distance/tofu%/score telemetry, and exports a PNG data URL.
 */

export function renderShareCard(glCanvas, sim) {
  const W = 720;
  const H = 1080;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const isZh = sim.language === 'zh';
  const isVictory = sim.state === 'victory';

  // Background fill
  ctx.fillStyle = '#140E0A';
  ctx.fillRect(0, 0, W, H);

  // Composite live 3D WebGL canvas
  if (glCanvas) {
    try {
      ctx.drawImage(glCanvas, 0, 0, W, H);
    } catch (_err) {
      // Safe fallback in headless mocks
    }
  }

  // Atmospheric top/bottom vignette
  const topGrad = ctx.createLinearGradient(0, 0, 0, 320);
  topGrad.addColorStop(0, 'rgba(14, 9, 6, 0.88)');
  topGrad.addColorStop(1, 'rgba(14, 9, 6, 0.0)');
  ctx.fillStyle = topGrad;
  ctx.fillRect(0, 0, W, 320);

  const botGrad = ctx.createLinearGradient(0, H - 420, 0, H);
  botGrad.addColorStop(0, 'rgba(14, 9, 6, 0.0)');
  botGrad.addColorStop(0.45, 'rgba(14, 9, 6, 0.82)');
  botGrad.addColorStop(1, 'rgba(10, 7, 5, 0.96)');
  ctx.fillStyle = botGrad;
  ctx.fillRect(0, H - 420, W, 420);

  // Inner wood-gold border
  ctx.strokeStyle = 'rgba(244, 224, 188, 0.35)';
  ctx.lineWidth = 3;
  ctx.strokeRect(24, 24, W - 48, H - 48);

  // Header brand + crimson hanko stamp
  ctx.fillStyle = '#F7EFE2';
  ctx.font = '700 44px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('TOFU SLASHER 3D', 48, 48);

  ctx.fillStyle = 'rgba(244, 215, 168, 0.8)';
  ctx.font = '600 20px sans-serif';
  const modeMap = {
    normal: isZh ? '普通 · 大厨模式' : 'CHEF MODE (NORMAL)',
    hard: isZh ? '困难 · 居合斩模式' : 'IAIDO MODE (HARD)',
    extreme: isZh ? '极限 · 三刀流模式' : '3-BLADE MODE (EXTREME)',
  };
  ctx.fillText(modeMap[sim.difficulty] || modeMap.normal, 50, 102);

  // Crimson hanko stamp top-right
  ctx.save();
  ctx.translate(W - 92, 92);
  ctx.rotate(0.06);
  ctx.fillStyle = '#B8251E';
  ctx.fillRect(-38, -38, 76, 76);
  ctx.strokeStyle = '#F5DFC4';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(-33, -33, 66, 66);
  ctx.fillStyle = '#FBF4EA';
  ctx.font = '700 26px serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('斬撃', 0, -13);
  ctx.fillText('豆腐', 0, 15);
  ctx.restore();

  // Result headline
  ctx.textAlign = 'center';
  ctx.fillStyle = isVictory ? '#F6D365' : '#FF7657';
  ctx.font = '800 54px Georgia, serif';
  const headline = isVictory
    ? (isZh ? '豆腐角撞飞大厨！' : 'CHEF KNOCKED OUT!')
    : (isZh ? '惨变味噌汤豆腐丁…' : 'DICED INTO MISO SOUP');
  ctx.fillText(headline, W / 2, H - 315);

  // Stat cards
  const stats = [
    {
      label: isZh ? '推进距离' : 'DISTANCE',
      value: `${Math.round(sim.distanceTraveled)} / 300 cm`,
    },
    {
      label: isZh ? '剩余豆腐' : 'TOFU LEFT',
      value: `${sim.remainingPct.toFixed(1)}%`,
    },
    {
      label: isZh ? '擦刀次数' : 'GRAZES',
      value: `${sim.grazeCount}`,
    },
    {
      label: isZh ? '最终得分' : 'SCORE',
      value: `${Math.round(sim.score)}`,
    },
  ];

  const cardW = 148;
  const cardH = 112;
  const gap = 16;
  const startX = (W - (cardW * 4 + gap * 3)) / 2;
  const cardY = H - 235;

  for (let i = 0; i < stats.length; i += 1) {
    const x = startX + i * (cardW + gap);
    ctx.fillStyle = 'rgba(28, 20, 15, 0.85)';
    ctx.fillRect(x, cardY, cardW, cardH);
    ctx.strokeStyle = 'rgba(244, 214, 168, 0.28)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x, cardY, cardW, cardH);

    ctx.fillStyle = 'rgba(235, 214, 185, 0.72)';
    ctx.font = '600 15px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(stats[i].label, x + cardW / 2, cardY + 26);

    ctx.fillStyle = '#FFF7EA';
    ctx.font = '800 24px Georgia, serif';
    ctx.fillText(stats[i].value, x + cardW / 2, cardY + 70);
  }

  // Footer CTA
  ctx.fillStyle = 'rgba(245, 232, 210, 0.72)';
  ctx.font = '600 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    isZh ? '你能保留多少豆腐闯过 300 cm 刀阵？' : 'How much tofu can you save across 300 cm?',
    W / 2,
    H - 78
  );

  try {
    return canvas.toDataURL('image/png');
  } catch (_err) {
    return '';
  }
}
