// icons.js — 3D-like SVG awards (large)
export function awardSVG(kind='trophy'){
  const size = 84;
  const g = (id, a, b) => `<defs>
    <linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/>
    </linearGradient>
    <radialGradient id="${id}-r">
      <stop offset="0" stop-color="#fff" stop-opacity=".95"/>
      <stop offset="1" stop-color="#fff0"/>
    </radialGradient>
  </defs>`;
  const c = `width="${size}" height="${size}" viewBox="0 0 24 24"`;
  if(kind==='crown') return `<svg ${c}>${g('c','#FFD700','#FFA500')}<path fill="url(#c)" d="M3 7l4 3 5-6 5 6 4-3-2 10H5L3 7z"/><circle cx="12" cy="7" r="6" fill="url(#c-r)"/></svg>`;
  if(kind==='shield')return `<svg ${c}>${g('s','#9EC9FF','#5B8CFF')}<path fill="url(#s)" d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z"/></svg>`;
  if(kind==='medal') return `<svg ${c}>${g('m','#FFD166','#FFB300')}<circle cx="12" cy="12" r="6.7" fill="url(#m)"/><circle cx="12" cy="12" r="3" fill="#fff"/></svg>`;
  if(kind==='star')  return `<svg ${c}>${g('t','#FFE29F','#FFA751')}<path fill="url(#t)" d="M12 2l2.5 5 5.5.8-4 3.9.9 5.6L12 15l-4.9 2.3.9-5.6-4-3.9 5.5-.8z"/></svg>`;
  if(kind==='diamond')return `<svg ${c}>${g('d','#b8e1ff','#7aa9ff')}<path fill="url(#d)" d="M3 9l5-6h8l5 6-9 13z"/></svg>`;
  if(kind==='cup') return `<svg ${c}>${g('u','#FFE29F','#FFA751')}<path fill="url(#u)" d="M7 4h10v2c0 3-2 6-5 6s-5-3-5-6V4z"/><path d="M5 4h2v3H6c-1.7 0-3-1.3-3-3h2zm12 0h2c0 1.7-3 3-3 3h-1V4h2z" fill="#fff3"/></svg>`;
  return `<svg ${c}>${g('tr','#ffe29f','#ffa751')}<path fill="url(#tr)" d="M5 4h14l-2 8 3 2-8 1-8-1 3-2z"/><rect x="9" y="16" width="6" height="2" rx="1" fill="#ffe29f"/></svg>`;
}
