export const WATERMARK_TEXT = 'Memories Stay Forever · 2023–2026';

export function drawWatermark(ctx, width, height, alpha = 0.07) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = '#ffffff';
  ctx.font = '14px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const spacing = 100;
  for (let y = -height; y < height * 2; y += spacing) {
    for (let x = -width; x < width * 2; x += spacing) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(-Math.PI / 4);
      ctx.fillText(WATERMARK_TEXT, 0, 0);
      ctx.restore();
    }
  }
  ctx.restore();
}

export async function fetchImageAsCanvas(src) {
  const response = await fetch(src, { cache: 'force-cache' });
  const blob = await response.blob();
  const bitmap = await createImageBitmap(blob);
  const canvas = document.createElement('canvas');
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(bitmap, 0, 0);
  drawWatermark(ctx, bitmap.width, bitmap.height);
  bitmap.close();
  return canvas;
}

export async function fetchVideoAsBlob(src) {
  const response = await fetch(src);
  const blob = await response.blob();
  return URL.createObjectURL(blob);
}
