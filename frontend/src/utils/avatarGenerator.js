/**
 * avatarGenerator.js
 * Generates consistent, beautiful SVG avatar data-URIs from student names.
 * Used as fallback when no profile image is uploaded.
 */

// Palette: 38 unique gradient combinations
const GRADIENTS = [
  ['#d4a853', '#e88fa0'], // gold → rose
  ['#7eb3e8', '#b09fe8'], // sky → lavender
  ['#6fcf97', '#7eb3e8'], // green → sky
  ['#e88fa0', '#b09fe8'], // rose → lavender
  ['#d4a853', '#7eb3e8'], // gold → sky
  ['#e8a87c', '#e88fa0'], // peach → rose
  ['#b09fe8', '#d4a853'], // lavender → gold
  ['#7eb3e8', '#6fcf97'], // sky → green
  ['#e88fa0', '#d4a853'], // rose → gold
  ['#a8d4e8', '#b09fe8'], // light sky → lavender
  ['#d4c4a8', '#e88fa0'], // cream → rose
  ['#8fd4b8', '#7eb3e8'], // mint → sky
  ['#e8c07e', '#d4a853'], // warm gold light → gold
  ['#c8a0e8', '#e88fa0'], // purple → rose
  ['#7ec8e8', '#6fcf97'], // bright sky → green
  ['#e8a0a8', '#b09fe8'], // soft rose → lavender
  ['#d4a853', '#e8c07e'], // gold shades
  ['#a0b8e8', '#7eb3e8'], // periwinkle → sky
  ['#e8b87e', '#e88fa0'], // amber → rose
  ['#b8e8a0', '#7eb3e8'], // sage → sky
  ['#e8a853', '#d4a853'], // orange-gold
  ['#a8b0e8', '#b09fe8'], // blue-lavender
  ['#e88fa0', '#e8b87e'], // rose → amber
  ['#6fcf97', '#b09fe8'], // green → lavender
  ['#d4a853', '#b09fe8'], // gold → lavender
  ['#7eb3e8', '#e88fa0'], // sky → rose
  ['#e8c8a0', '#d4a853'], // warm cream → gold
  ['#a0e8c8', '#7eb3e8'], // aqua → sky
  ['#e8a8b0', '#e88fa0'], // light rose
  ['#b8a0e8', '#7eb3e8'], // violet → sky
  ['#d4c8a0', '#e8b87e'], // warm neutral → amber
  ['#a8d4b8', '#6fcf97'], // mint-green
  ['#e8b09f', '#e88fa0'], // terracotta → rose
  ['#7eb8e8', '#b09fe8'], // cerulean → lavender
  ['#e8d4a8', '#d4a853'], // light gold
  ['#9fe8c8', '#6fcf97'], // seafoam → green
  ['#e8a8c8', '#b09fe8'], // pink → lavender
  ['#c8d4e8', '#7eb3e8'], // light blue → sky
];

function getInitials(name) {
  return name
    .split(' ')
    .map(w => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export function generateAvatarSvg(name, id) {
  const idx = ((id || 1) - 1) % GRADIENTS.length;
  const [c1, c2] = GRADIENTS[idx];
  const initials = getInitials(name || 'ST');
  const gradId = `g${id}`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <defs>
    <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </linearGradient>
    <clipPath id="circle-${id}">
      <circle cx="100" cy="100" r="100"/>
    </clipPath>
  </defs>
  <circle cx="100" cy="100" r="100" fill="url(#${gradId})"/>
  <circle cx="100" cy="100" r="100" fill="rgba(0,0,0,0.1)"/>
  <!-- Subtle pattern -->
  <circle cx="30" cy="30" r="60" fill="rgba(255,255,255,0.06)"/>
  <circle cx="170" cy="170" r="50" fill="rgba(255,255,255,0.04)"/>
  <!-- Initials -->
  <text
    x="100" y="115"
    text-anchor="middle"
    font-family="Georgia, 'Cormorant Garamond', serif"
    font-size="72"
    font-weight="700"
    fill="rgba(7,7,20,0.75)"
    letter-spacing="-2"
  >${initials}</text>
  <text
    x="100" y="112"
    text-anchor="middle"
    font-family="Georgia, 'Cormorant Garamond', serif"
    font-size="72"
    font-weight="700"
    fill="rgba(255,255,255,0.92)"
    letter-spacing="-2"
  >${initials}</text>
</svg>`;
}

export function getAvatarDataUrl(name, id) {
  const svg = generateAvatarSvg(name, id);
  const encoded = encodeURIComponent(svg);
  return `data:image/svg+xml,${encoded}`;
}

export function getGradientColors(id) {
  const idx = ((id || 1) - 1) % GRADIENTS.length;
  return GRADIENTS[idx];
}
