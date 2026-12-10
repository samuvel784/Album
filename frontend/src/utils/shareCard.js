import { getPublicAvatar } from './avatar';
import { getAvatarDataUrl } from './avatarGenerator';

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function wrapLines(ctx, text, maxWidth) {
  const words = String(text || '').split(/\s+/);
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawCenteredLines(ctx, lines, x, y, lineHeight) {
  lines.forEach((line, i) => ctx.fillText(line, x, y + i * lineHeight));
  return y + lines.length * lineHeight;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/**
 * Render a shareable 1080×1350 card for a student and trigger a PNG download.
 * Everything happens on-device; no upload.
 */
export async function downloadShareCard(student) {
  const W = 1080;
  const H = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Background
  ctx.fillStyle = '#06060f';
  ctx.fillRect(0, 0, W, H);

  const glow1 = ctx.createRadialGradient(W * 0.15, H * 0.08, 0, W * 0.15, H * 0.08, W * 0.75);
  glow1.addColorStop(0, 'rgba(224,182,106,0.32)');
  glow1.addColorStop(1, 'rgba(224,182,106,0)');
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, W, H);

  const glow2 = ctx.createRadialGradient(W * 0.9, H * 0.85, 0, W * 0.9, H * 0.85, W * 0.75);
  glow2.addColorStop(0, 'rgba(239,155,173,0.26)');
  glow2.addColorStop(1, 'rgba(239,155,173,0)');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, W, H);

  // Border
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 2;
  roundRect(ctx, 36, 36, W - 72, H - 72, 42);
  ctx.stroke();

  // Header
  ctx.textAlign = 'center';
  ctx.fillStyle = '#e0b66a';
  ctx.font = '600 24px "DM Sans", sans-serif';
  ctx.fillText('M E M O R I E S   S T A Y   F O R E V E R', W / 2, 118);
  ctx.fillStyle = 'rgba(242,238,230,0.5)';
  ctx.font = '400 22px "DM Sans", sans-serif';
  ctx.fillText('BATCH 2023 – 2026', W / 2, 158);

  // Avatar
  const cx = W / 2;
  const cy = 390;
  const r = 138;

  const ring = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  ring.addColorStop(0, '#e0b66a');
  ring.addColorStop(1, '#ef9bad');
  ctx.beginPath();
  ctx.arc(cx, cy, r + 12, 0, Math.PI * 2);
  ctx.fillStyle = ring;
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = '#12122a';
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

  let avatar;
  try {
    avatar = await loadImage(student.profileImage || getPublicAvatar(student.id));
  } catch {
    try {
      avatar = await loadImage(getAvatarDataUrl(student.name, student.id));
    } catch {
      avatar = null;
    }
  }
  if (avatar) {
    const size = Math.max(avatar.width, avatar.height);
    const sx = (avatar.width - size) / 2;
    const sy = (avatar.height - size) / 2;
    ctx.drawImage(avatar, sx, sy, size, size, cx - r, cy - r, r * 2, r * 2);
  }
  ctx.restore();

  // Name
  ctx.fillStyle = '#f2eee6';
  ctx.font = '600 84px "Cormorant Garamond", Georgia, serif';
  let y = drawCenteredLines(ctx, wrapLines(ctx, student.name, 840), W / 2, 640, 88);

  // Tagline
  ctx.fillStyle = 'rgba(242,238,230,0.66)';
  ctx.font = 'italic 400 34px "Playfair Display", Georgia, serif';
  const tagline = student.tagline ? `“${student.tagline}”` : '';
  y = drawCenteredLines(ctx, wrapLines(ctx, tagline, 780), W / 2, y + 34, 48);

  // Quote card
  const cardX = 110;
  const cardY = Math.min(y + 44, 860);
  const cardW = W - cardX * 2;
  const cardH = 250;
  ctx.fillStyle = 'rgba(255,255,255,0.05)';
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 2;
  roundRect(ctx, cardX, cardY, cardW, cardH, 30);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#e0b66a';
  ctx.font = 'italic 400 40px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('“', W / 2, cardY + 74);
  ctx.fillStyle = 'rgba(242,238,230,0.9)';
  ctx.font = 'italic 400 32px "Playfair Display", Georgia, serif';
  const quoteLines = wrapLines(ctx, student.quote || student.tagline || '', cardW - 120).slice(0, 3);
  drawCenteredLines(ctx, quoteLines, W / 2, cardY + 128, 44);

  // Footer
  ctx.fillStyle = 'rgba(242,238,230,0.5)';
  ctx.font = '500 24px "DM Sans", sans-serif';
  ctx.fillText(`${student.dept} · ${student.rollNumber || 'Class of 2026'}`, W / 2, H - 116);
  ctx.fillStyle = 'rgba(242,238,230,0.32)';
  ctx.font = '400 20px "DM Sans", sans-serif';
  ctx.fillText('M E M O R I E S  ·  S T A Y  F O R E V E R', W / 2, H - 74);

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png', 0.95));
  if (!blob) throw new Error('Could not create image');

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${student.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-memory-card.png`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);

  return blob;
}
