export const CATEGORY_LABELS = {
  food: 'Food & Drink',
  nature: 'Nature',
  travel: 'Travel',
  home: 'Home & Living',
  people: 'People',
  work: 'Work & Career',
  education: 'Education',
  health: 'Health',
  tech: 'Technology',
  city: 'City & Places',
  arts: 'Arts & Culture',
  sports: 'Sports',
  time: 'Time',
  emotion: 'Emotions',
  action: 'Action',
  concept: 'Concept',
  science: 'Science',
  economy: 'Economy',
  law: 'Law & Society',
  language: 'Language',
};

const CATEGORY_THEMES = {
  food: {
    start: '#2b130a',
    mid: '#7c2d12',
    end: '#0f0d14',
    accent: '#fbbf24',
    glow: '#f59e0b',
    icon:
      '<path d="M4 17h16"/>' +
      '<path d="M6 17a6 6 0 0 1 12 0"/>' +
      '<path d="M12 11V9"/>' +
      '<circle cx="12" cy="8" r="1"/>' +
      '<path d="M3 19.5h18"/>' +
      '<path d="M8.5 5.5c.6-.8.6-1.7 0-2.5"/>' +
      '<path d="M15.5 5.5c.6-.8.6-1.7 0-2.5"/>',
  },
  nature: {
    start: '#061c15',
    mid: '#065f46',
    end: '#071117',
    accent: '#34d399',
    glow: '#10b981',
    icon:
      '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>' +
      '<path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  },
  travel: {
    start: '#061826',
    mid: '#0c4a6e',
    end: '#08101c',
    accent: '#38bdf8',
    glow: '#0ea5e9',
    icon:
      '<circle cx="12" cy="12" r="9"/>' +
      '<polygon points="15.8 8.2 13.8 13.8 8.2 15.8 10.2 10.2 15.8 8.2"/>' +
      '<circle cx="12" cy="12" r="1"/>',
  },
  home: {
    start: '#1e1510',
    mid: '#5c3422',
    end: '#0d0d14',
    accent: '#f59e0b',
    glow: '#d97706',
    icon:
      '<path d="M3 11.5 12 4l9 7.5"/>' +
      '<path d="M5.5 10v9.5a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V10"/>' +
      '<path d="M9.5 20.5v-6h5v6"/>' +
      '<path d="M10 10.5h4"/>',
  },
  people: {
    start: '#220e1b',
    mid: '#701a49',
    end: '#0d0c16',
    accent: '#f472b6',
    glow: '#ec4899',
    icon:
      '<circle cx="9.5" cy="8.5" r="3.2"/>' +
      '<path d="M3.5 19.5a6 6 0 0 1 12 0"/>' +
      '<circle cx="16.5" cy="9.5" r="2.3"/>' +
      '<path d="M16 14.3a4.5 4.5 0 0 1 4.5 4.5"/>',
  },
  work: {
    start: '#0d1526',
    mid: '#1e3a5f',
    end: '#080e1a',
    accent: '#60a5fa',
    glow: '#3b82f6',
    icon:
      '<rect x="3" y="7.5" width="18" height="12" rx="2.2"/>' +
      '<path d="M8.5 7.5V5.8A1.8 1.8 0 0 1 10.3 4h3.4a1.8 1.8 0 0 1 1.8 1.8v1.7"/>' +
      '<path d="M3 12.8h18"/>' +
      '<path d="M10.5 12.8v1.7h3v-1.7"/>',
  },
  education: {
    start: '#10102d',
    mid: '#312e81',
    end: '#090b1a',
    accent: '#818cf8',
    glow: '#6366f1',
    icon:
      '<path d="M2 10 12 5l10 5-10 5-10-5Z"/>' +
      '<path d="M6 12v4.8c1.6 1.5 3.7 2.2 6 2.2s4.4-.7 6-2.2V12"/>' +
      '<path d="M22 10v6"/>',
  },
  health: {
    start: '#051d20',
    mid: '#115e59',
    end: '#071216',
    accent: '#2dd4bf',
    glow: '#14b8a6',
    icon:
      '<path d="M12 20s-7.5-4.7-7.5-10.4A4.3 4.3 0 0 1 12 6.8a4.3 4.3 0 0 1 7.5 2.8C19.5 15.3 12 20 12 20Z"/>' +
      '<path d="M7.5 12h2.2l1.2-2.4 2.1 4.6 1.3-2.2h2.2"/>',
  },
  tech: {
    start: '#071224',
    mid: '#172e63',
    end: '#060c18',
    accent: '#38bdf8',
    glow: '#2563eb',
    icon:
      '<rect x="7" y="7" width="10" height="10" rx="2"/>' +
      '<rect x="10" y="10" width="4" height="4" rx="0.8"/>' +
      '<path d="M9.5 3v4M14.5 3v4M9.5 17v4M14.5 17v4M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4"/>',
  },
  city: {
    start: '#0f1622',
    mid: '#28364a',
    end: '#080c14',
    accent: '#94a3b8',
    glow: '#64748b',
    icon:
      '<path d="M3.5 20.5h17"/>' +
      '<path d="M5.5 20.5V9.5h5v11"/>' +
      '<path d="M10.5 20.5V4.5h7v16"/>' +
      '<path d="M13 8h2M13 11.5h2M13 15h2M7.5 13h1M7.5 16h1"/>',
  },
  arts: {
    start: '#1a0c2a',
    mid: '#581c87',
    end: '#0c0918',
    accent: '#c084fc',
    glow: '#a855f7',
    icon:
      '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.6 0 2.5-1 2.5-2.1 0-.6-.2-1.1-.6-1.5-.4-.4-.6-.9-.6-1.5 0-1.2 1-2.1 2.2-2.1h1.7A3.3 3.3 0 0 0 20.5 10C20.5 6.3 16.7 3.5 12 3.5Z"/>' +
      '<circle cx="8" cy="11" r="1"/>' +
      '<circle cx="10.5" cy="7.5" r="1"/>' +
      '<circle cx="14.8" cy="8.2" r="1"/>' +
      '<circle cx="7.8" cy="15.2" r="1"/>',
  },
  sports: {
    start: '#0a1c10',
    mid: '#166534',
    end: '#07120e',
    accent: '#4ade80',
    glow: '#22c55e',
    icon:
      '<path d="M7.5 4.5h9v5a4.5 4.5 0 0 1-9 0v-5Z"/>' +
      '<path d="M7.5 6.5H5a2 2 0 0 0 2.5 3"/>' +
      '<path d="M16.5 6.5H19a2 2 0 0 1-2.5 3"/>' +
      '<path d="M12 14v3.8"/>' +
      '<path d="M8.5 20h7"/>' +
      '<path d="M9.5 17.8h5"/>',
  },
  time: {
    start: '#121329',
    mid: '#3b336b',
    end: '#0b0c18',
    accent: '#fcd34d',
    glow: '#d97706',
    icon:
      '<circle cx="12" cy="12" r="8.8"/>' +
      '<path d="M12 7v5.2l3.4 2.1"/>' +
      '<path d="M12 4.6v.8M12 18.6v.8M4.6 12h.8M18.6 12h.8"/>',
  },
  emotion: {
    start: '#220b15',
    mid: '#881337',
    end: '#0f0912',
    accent: '#fb7185',
    glow: '#f43f5e',
    icon:
      '<circle cx="12" cy="12" r="4.2"/>' +
      '<path d="M12 3.2v2.2M12 18.6v2.2M3.2 12h2.2M18.6 12h2.2"/>' +
      '<path d="m5.8 5.8 1.6 1.6M16.6 16.6l1.6 1.6M18.2 5.8l-1.6 1.6M7.4 16.6l-1.6 1.6"/>',
  },
  action: {
    start: '#1e110c',
    mid: '#7c2d12',
    end: '#0d0b12',
    accent: '#fb923c',
    glow: '#ea580c',
    icon:
      '<polygon points="13.2 3 5.5 13.5 11.4 13.5 10.8 21 18.5 10.5 12.6 10.5 13.2 3"/>',
  },
  concept: {
    start: '#120f26',
    mid: '#3730a3',
    end: '#090b18',
    accent: '#a5b4fc',
    glow: '#6366f1',
    icon:
      '<polygon points="12 3.2 19.6 7.6 19.6 16.4 12 20.8 4.4 16.4 4.4 7.6 12 3.2"/>' +
      '<path d="M12 12 19.6 7.6M12 12 4.4 7.6M12 12v8.8"/>' +
      '<circle cx="12" cy="12" r="1.4"/>',
  },
  science: {
    start: '#061822',
    mid: '#155e75',
    end: '#060e16',
    accent: '#22d3ee',
    glow: '#06b6d4',
    icon:
      '<circle cx="12" cy="12" r="1.8"/>' +
      '<ellipse cx="12" cy="12" rx="9" ry="3.7"/>' +
      '<ellipse cx="12" cy="12" rx="9" ry="3.7" transform="rotate(60 12 12)"/>' +
      '<ellipse cx="12" cy="12" rx="9" ry="3.7" transform="rotate(120 12 12)"/>',
  },
  economy: {
    start: '#081b15',
    mid: '#14532d',
    end: '#091014',
    accent: '#facc15',
    glow: '#ca8a04',
    icon:
      '<path d="M4 19.5h16"/>' +
      '<path d="M6.5 19.5v-4.5M12 19.5v-8M17.5 19.5v-11"/>' +
      '<path d="m5.5 11.2 5.2-3.7 3.6 2 4.7-4.5"/>' +
      '<path d="M16.2 5h2.8v2.8"/>',
  },
  law: {
    start: '#17121e',
    mid: '#442c4f',
    end: '#0c0b14',
    accent: '#fbbf24',
    glow: '#a16207',
    icon:
      '<path d="M12 4.2v15.6"/>' +
      '<path d="M8.5 19.8h7"/>' +
      '<path d="M5 7.6h14"/>' +
      '<path d="m5 7.6-2.4 5.2a2.6 2.6 0 0 0 4.8 0L5 7.6Z"/>' +
      '<path d="m19 7.6-2.4 5.2a2.6 2.6 0 0 0 4.8 0L19 7.6Z"/>',
  },
  language: {
    start: '#101428',
    mid: '#3b2b6b',
    end: '#090b16',
    accent: '#a78bfa',
    glow: '#7c3aed',
    icon:
      '<path d="M4.5 6.5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-6.8L6.5 20v-3.5a2 2 0 0 1-2-2v-8Z"/>' +
      '<path d="M8.5 9.2h7M8.5 12.2h4.6"/>',
  },
};

function escapeXml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function isSvgCardDataUri(url) {
  return typeof url === 'string' && url.startsWith('data:image/svg+xml');
}

export function buildWordCardSvgDataUri({ english = '', category = 'concept', level = '' } = {}) {
  const safeKey = Object.prototype.hasOwnProperty.call(CATEGORY_THEMES, category) ? category : 'concept';
  const theme = CATEGORY_THEMES[safeKey];
  const rawLabel = CATEGORY_LABELS[safeKey] || 'Concept';
  const upperLabel = rawLabel.toUpperCase();
  const escapedLabel = escapeXml(upperLabel);
  const titleParts = [rawLabel];
  if (english) titleParts.unshift(String(english));
  if (level) titleParts.push(String(level).toUpperCase());
  const escapedTitle = escapeXml(titleParts.join(' - '));

  const pillW = Math.round(Math.max(92, upperLabel.length * 8.1 + 38));
  const pillX = 580 - pillW;
  const dotX = pillX + 14;

  const svg = [
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400" role="img">',
    `<title>${escapedTitle}</title>`,
    '<defs>',
    '<linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">',
    `<stop offset="0%" stop-color="${theme.start}"/>`,
    `<stop offset="52%" stop-color="${theme.mid}"/>`,
    `<stop offset="100%" stop-color="${theme.end}"/>`,
    '</linearGradient>',
    '<radialGradient id="glow" cx="50%" cy="41%" r="48%">',
    `<stop offset="0%" stop-color="${theme.glow}" stop-opacity="0.34"/>`,
    `<stop offset="55%" stop-color="${theme.glow}" stop-opacity="0.09"/>`,
    `<stop offset="100%" stop-color="${theme.end}" stop-opacity="0"/>`,
    '</radialGradient>',
    '<linearGradient id="scrim" x1="0%" y1="0%" x2="0%" y2="100%">',
    '<stop offset="0%" stop-color="#020617" stop-opacity="0"/>',
    '<stop offset="55%" stop-color="#020617" stop-opacity="0.45"/>',
    '<stop offset="100%" stop-color="#020617" stop-opacity="0.88"/>',
    '</linearGradient>',
    '<pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse">',
    `<circle cx="14" cy="14" r="1.15" fill="${theme.accent}" fill-opacity="0.14"/>`,
    '</pattern>',
    '</defs>',
    '<rect width="600" height="400" fill="url(#bg)"/>',
    '<rect width="600" height="400" fill="url(#dots)"/>',
    '<rect width="600" height="400" fill="url(#glow)"/>',
    `<circle cx="300" cy="162" r="186" fill="none" stroke="${theme.accent}" stroke-opacity="0.08" stroke-width="1"/>`,
    `<circle cx="300" cy="162" r="138" fill="none" stroke="${theme.accent}" stroke-opacity="0.14" stroke-width="1.1" stroke-dasharray="6 9"/>`,
    `<circle cx="300" cy="162" r="94" fill="none" stroke="${theme.accent}" stroke-opacity="0.22" stroke-width="1.2"/>`,
    `<circle cx="300" cy="162" r="62" fill="#020617" fill-opacity="0.34" stroke="${theme.accent}" stroke-opacity="0.45" stroke-width="1.5"/>`,
    `<circle cx="300" cy="162" r="53" fill="none" stroke="${theme.accent}" stroke-opacity="0.14" stroke-width="1"/>`,
    `<g transform="translate(274,136) scale(2.167)" fill="none" stroke="${theme.accent}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${theme.icon}</g>`,
    `<rect x="${pillX}" y="18" width="${pillW}" height="28" rx="14" fill="#020617" fill-opacity="0.52" stroke="${theme.accent}" stroke-opacity="0.36" stroke-width="1"/>`,
    `<circle cx="${dotX}" cy="32" r="3" fill="${theme.accent}" fill-opacity="0.9"/>`,
    `<text x="566" y="36" text-anchor="end" fill="#e2e8f0" fill-opacity="0.92" font-family="ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif" font-size="10.2" font-weight="700" letter-spacing="1.2">${escapedLabel}</text>`,
    '<rect y="232" width="600" height="168" fill="url(#scrim)"/>',
    '</svg>',
  ].join('');

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg).replace(/'/g, '%27')}`;
}
