// ============================================================================
// Presets: Formats (incl. 20x30), Themes, Font Pairs, Cover & 1-6 Page Collages
// ============================================================================

export const DEMO_PHOTOS = [
  {
    id: 'demo-1',
    name: 'editorial-cover.jpg',
    src: './assets/demo/01-editorial-cover.jpg',
    width: 864,
    height: 1152,
    caption: 'LOOK 01 · Тренч из кашемира',
  },
  {
    id: 'demo-2',
    name: 'travertine-duo.jpg',
    src: './assets/demo/02-travertine-duo.jpg',
    width: 1344,
    height: 756,
    caption: 'LOOK 02 · Монохром и травертин',
  },
  {
    id: 'demo-3',
    name: 'studio-portrait.jpg',
    src: './assets/demo/03-studio-portrait.jpg',
    width: 864,
    height: 1152,
    caption: 'LOOK 03 · Портрет в студии',
  },
  {
    id: 'demo-4',
    name: 'accessories-still.jpg',
    src: './assets/demo/04-accessories-still.jpg',
    width: 864,
    height: 1152,
    caption: 'DETAIL · Детали коллекции',
  },
  {
    id: 'demo-5',
    name: 'group-steps.jpg',
    src: './assets/demo/05-group-steps.jpg',
    width: 1248,
    height: 832,
    caption: 'STORY · Вечер на ступенях',
  },
  {
    id: 'demo-6',
    name: 'bw-portrait.jpg',
    src: './assets/demo/06-bw-portrait.jpg',
    width: 864,
    height: 1152,
    caption: 'NOIR · Силуэт и свет',
  },
];

export const FORMAT_SPECS = {
  triptych: {
    id: 'triptych',
    name: 'Фото-планшет «Триптих»',
    shortName: 'Триптих 3 створки',
    variants: [
      { id: '3x20x30', label: '3 × 20×30 см', sheetW: 960, sheetH: 480, coverW: 960, coverH: 480, mmLabel: '600 × 300 мм (3 × 20×30)' },
      { id: '3x21x30', label: '3 × 21×30 см', sheetW: 960, sheetH: 458, coverW: 960, coverH: 458, mmLabel: '630 × 300 мм (3 × 21×30)' },
      { id: '3x20x20', label: '3 × 20×20 см', sheetW: 960, sheetH: 320, coverW: 960, coverH: 320, mmLabel: '600 × 200 мм (квадрат)' },
    ],
    creases: [1 / 3, 2 / 3],
    defaultTheme: 'atelier-ivory',
    defaultFont: 'cormorant',
  },
  diptych: {
    id: 'diptych',
    name: 'Фото-планшет «Папка-диптих»',
    shortName: 'Папка 2 створки',
    variants: [
      { id: '20x30', label: '20×30 см', sheetW: 960, sheetH: 720, coverW: 480, coverH: 720, mmLabel: '200 × 300 мм (разворот 400×300)' },
      { id: '21x30', label: '21×30 см', sheetW: 960, sheetH: 686, coverW: 480, coverH: 686, mmLabel: '210 × 300 мм (разворот 420×300)' },
      { id: '25x25', label: '25×25 см', sheetW: 960, sheetH: 480, coverW: 480, coverH: 480, mmLabel: '250 × 250 мм (квадрат)' },
    ],
    creases: [0.5],
    defaultTheme: 'velvet-noir',
    defaultFont: 'playfair',
  },
  magazine: {
    id: 'magazine',
    name: 'Модный журнал',
    shortName: 'Глянцевый журнал',
    variants: [
      { id: '20x30', label: '20×30 см', sheetW: 960, sheetH: 720, coverW: 480, coverH: 720, mmLabel: '200 × 300 мм (разворот 400×300)' },
      { id: 'a4', label: 'Глянец A4', sheetW: 1040, sheetH: 735, coverW: 520, coverH: 735, mmLabel: '210 × 297 мм (разворот 420×297)' },
      { id: 'editorial', label: '23×30 см', sheetW: 1080, sheetH: 704, coverW: 540, coverH: 704, mmLabel: '230 × 300 мм (разворот 460×300)' },
    ],
    creases: [0.5],
    defaultTheme: 'vogue-ivory',
    defaultFont: 'playfair',
  },
  photobook: {
    id: 'photobook',
    name: 'Фотокнига Layflat',
    shortName: 'Фотокнига',
    variants: [
      { id: '20x30', label: '20×30 см', sheetW: 960, sheetH: 720, coverW: 480, coverH: 720, mmLabel: '200 × 300 мм (разворот 400×300)' },
      { id: '30x30', label: '30×30 см', sheetW: 1000, sheetH: 500, coverW: 500, coverH: 500, mmLabel: '300 × 300 мм (квадрат)' },
      { id: '30x20', label: '30×20 см', sheetW: 1080, sheetH: 360, coverW: 540, coverH: 360, mmLabel: '300 × 200 мм (альбом)' },
    ],
    creases: [0.5],
    defaultTheme: 'kinfolk-sand',
    defaultFont: 'cormorant',
  },
};

export const THEMES = [
  {
    id: 'vogue-ivory',
    name: 'Глянец Ivory',
    bg: '#FAF8F4',
    ink: '#141311',
    muted: '#726C63',
    accent: '#9E2A2B',
    hairline: 'rgba(20, 19, 17, 0.24)',
    coverInk: '#FFFFFF',
    coverAccent: '#E7C88B',
    isDark: false,
  },
  {
    id: 'velvet-noir',
    name: 'Noir & Gold',
    bg: '#161514',
    ink: '#F3EFE7',
    muted: '#9D978C',
    accent: '#D8B573',
    hairline: 'rgba(216, 181, 115, 0.32)',
    coverInk: '#F3EFE7',
    coverAccent: '#D8B573',
    isDark: true,
  },
  {
    id: 'atelier-ivory',
    name: 'Atelier Классика',
    bg: '#F2ECE1',
    ink: '#1D1B18',
    muted: '#766E62',
    accent: '#8C6D3F',
    hairline: 'rgba(29, 27, 24, 0.22)',
    coverInk: '#FFFFFF',
    coverAccent: '#EAD4A4',
    isDark: false,
  },
  {
    id: 'kinfolk-sand',
    name: 'Kinfolk Минимал',
    bg: '#EAE3D6',
    ink: '#26231F',
    muted: '#7A7267',
    accent: '#5B5347',
    hairline: 'rgba(38, 35, 31, 0.2)',
    coverInk: '#FFFFFF',
    coverAccent: '#F3ECE0',
    isDark: false,
  },
  {
    id: 'midnight-navy',
    name: 'Студийный Синий',
    bg: '#15202B',
    ink: '#F2F0EA',
    muted: '#94A3B3',
    accent: '#D6B679',
    hairline: 'rgba(214, 182, 121, 0.3)',
    coverInk: '#F2F0EA',
    coverAccent: '#D6B679',
    isDark: true,
  },
  {
    id: 'crimson-bazaar',
    name: 'Crimson Issue',
    bg: '#FFFFFF',
    ink: '#111111',
    muted: '#666666',
    accent: '#C81E2B',
    hairline: 'rgba(17, 17, 17, 0.22)',
    coverInk: '#FFFFFF',
    coverAccent: '#FF3B4A',
    isDark: false,
  },
];

export const FONT_PAIRS = [
  {
    id: 'playfair',
    name: 'Playfair Display + Inter (Высокая мода)',
    display: "'Playfair Display', Georgia, serif",
    body: "'Inter', -apple-system, sans-serif",
    canvasDisplay: '"Playfair Display", Georgia, serif',
    canvasBody: '"Inter", sans-serif',
  },
  {
    id: 'cormorant',
    name: 'Cormorant Garamond + Inter (Ателье)',
    display: "'Cormorant Garamond', Georgia, serif",
    body: "'Inter', -apple-system, sans-serif",
    canvasDisplay: '"Cormorant Garamond", Georgia, serif',
    canvasBody: '"Inter", sans-serif',
  },
  {
    id: 'syne',
    name: 'Syne + Inter (Авангард / Подиум)',
    display: "'Syne', 'Inter', sans-serif",
    body: "'Inter', -apple-system, sans-serif",
    canvasDisplay: '"Syne", sans-serif',
    canvasBody: '"Inter", sans-serif',
  },
];

export const FILTERS = {
  none: { label: 'Оригинал', css: 'none' },
  bw: { label: 'Ч/Б Noir', css: 'grayscale(100%) contrast(1.16) brightness(1.02)' },
  warm: { label: 'Тёплая плёнка', css: 'sepia(22%) saturate(112%) contrast(1.04) brightness(1.02)' },
  editorial: { label: 'Глянец', css: 'contrast(114%) saturate(90%) brightness(1.03)' },
  muted: { label: 'Матовый', css: 'contrast(92%) saturate(78%) brightness(1.04)' },
  sepia: { label: 'Архив', css: 'sepia(55%) contrast(106%) brightness(98%)' },
};

export function buildSlotFilterCss(slotState) {
  if (!slotState) return 'none';
  const parts = [];
  const base = FILTERS[slotState.filter || 'none'];
  if (base && base.css !== 'none') parts.push(base.css);
  const br = slotState.brightness ?? 100;
  const ct = slotState.contrast ?? 100;
  if (br !== 100) parts.push(`brightness(${br}%)`);
  if (ct !== 100) parts.push(`contrast(${ct}%)`);
  return parts.length ? parts.join(' ') : 'none';
}

function safePad(padding, w, h) {
  return Math.min(padding, Math.floor(Math.min(w, h) * 0.14));
}

// ============================================================================
// Modular Per-Page / Per-Wing Collage Layouts (1 to 6 photos, mixed sizes!)
// ============================================================================

export const PAGE_LAYOUTS = {
  '1-full': {
    id: '1-full',
    count: 1,
    name: '1 фото · По края',
    thumb: [{ x: 0, y: 0, w: 100, h: 100 }],
    compute(box) {
      return [
        {
          localId: 's0',
          label: 'Фото по края (на всю стр.)',
          x: box.x,
          y: box.y,
          w: box.w,
          h: box.h,
          bleed: true,
          preferredOrient: box.w > box.h * 1.05 ? 'landscape' : 'portrait',
        },
      ];
    },
  },
  '1-framed': {
    id: '1-framed',
    count: 1,
    name: '1 фото · С полями',
    thumb: [{ x: 10, y: 10, w: 80, h: 80 }],
    compute(box, opts) {
      const p = safePad(opts.padding, box.w, box.h);
      return [
        {
          localId: 's0',
          label: 'Портрет с полями',
          x: box.x + p,
          y: box.y + p,
          w: box.w - p * 2,
          h: box.h - p * 2,
          preferredOrient: box.w > box.h * 1.05 ? 'landscape' : 'portrait',
        },
      ];
    },
  },
  '2-big-small': {
    id: '2-big-small',
    count: 2,
    name: '2 фото · Большое + Малое',
    thumb: [
      { x: 6, y: 6, w: 88, h: 58 },
      { x: 34, y: 68, w: 60, h: 26 },
    ],
    compute(box, opts) {
      const p = safePad(opts.padding, box.w, box.h);
      const g = Math.max(4, opts.gap);
      const iw = box.w - p * 2;
      const ih = box.h - p * 2;
      const h1 = (ih - g) * 0.65;
      const h2 = ih - g - h1;
      const w2 = iw * 0.64;
      return [
        { localId: 's0', label: 'Большое фото', x: box.x + p, y: box.y + p, w: iw, h: h1, preferredOrient: 'any' },
        { localId: 's1', label: 'Малое фото', x: box.x + p + (iw - w2), y: box.y + p + h1 + g, w: w2, h: h2, preferredOrient: 'landscape' },
      ];
    },
  },
  '2-split': {
    id: '2-split',
    count: 2,
    name: '2 фото · Поровну',
    thumb: [
      { x: 6, y: 6, w: 88, h: 42 },
      { x: 6, y: 52, w: 88, h: 42 },
    ],
    compute(box, opts) {
      const p = safePad(opts.padding, box.w, box.h);
      const g = Math.max(4, opts.gap);
      const iw = box.w - p * 2;
      const ih = box.h - p * 2;
      const h1 = (ih - g) / 2;
      return [
        { localId: 's0', label: 'Верхнее фото', x: box.x + p, y: box.y + p, w: iw, h: h1, preferredOrient: 'landscape' },
        { localId: 's1', label: 'Нижнее фото', x: box.x + p, y: box.y + p + h1 + g, w: iw, h: h1, preferredOrient: 'landscape' },
      ];
    },
  },
  '3-hero-top': {
    id: '3-hero-top',
    count: 3,
    name: '3 фото · 1 Большое + 2 Малых',
    thumb: [
      { x: 6, y: 6, w: 88, h: 54 },
      { x: 6, y: 64, w: 42, h: 30 },
      { x: 52, y: 64, w: 42, h: 30 },
    ],
    compute(box, opts) {
      const p = safePad(opts.padding, box.w, box.h);
      const g = Math.max(4, opts.gap);
      const iw = box.w - p * 2;
      const ih = box.h - p * 2;
      const h1 = (ih - g) * 0.62;
      const h2 = ih - g - h1;
      const cw = (iw - g) / 2;
      return [
        { localId: 's0', label: 'Главное фото', x: box.x + p, y: box.y + p, w: iw, h: h1, preferredOrient: 'any' },
        { localId: 's1', label: 'Малое 1', x: box.x + p, y: box.y + p + h1 + g, w: cw, h: h2, preferredOrient: 'any' },
        { localId: 's2', label: 'Малое 2', x: box.x + p + cw + g, y: box.y + p + h1 + g, w: cw, h: h2, preferredOrient: 'any' },
      ];
    },
  },
  '3-hero-side': {
    id: '3-hero-side',
    count: 3,
    name: '3 фото · Большое + 2 Сбоку',
    thumb: [
      { x: 6, y: 6, w: 54, h: 88 },
      { x: 64, y: 6, w: 30, h: 42 },
      { x: 64, y: 52, w: 30, h: 42 },
    ],
    compute(box, opts) {
      const p = safePad(opts.padding, box.w, box.h);
      const g = Math.max(4, opts.gap);
      const iw = box.w - p * 2;
      const ih = box.h - p * 2;
      const w1 = (iw - g) * 0.6;
      const w2 = iw - g - w1;
      const ch = (ih - g) / 2;
      return [
        { localId: 's0', label: 'Большое сбоку', x: box.x + p, y: box.y + p, w: w1, h: ih, preferredOrient: 'portrait' },
        { localId: 's1', label: 'Деталь 1', x: box.x + p + w1 + g, y: box.y + p, w: w2, h: ch, preferredOrient: 'any' },
        { localId: 's2', label: 'Деталь 2', x: box.x + p + w1 + g, y: box.y + p + ch + g, w: w2, h: ch, preferredOrient: 'any' },
      ];
    },
  },
  '4-hero-3small': {
    id: '4-hero-3small',
    count: 4,
    name: '4 фото · 1 Большое + 3 Малых',
    thumb: [
      { x: 6, y: 6, w: 88, h: 58 },
      { x: 6, y: 68, w: 27, h: 26 },
      { x: 36, y: 68, w: 27, h: 26 },
      { x: 66, y: 68, w: 28, h: 26 },
    ],
    compute(box, opts) {
      const p = safePad(opts.padding, box.w, box.h);
      const g = Math.max(4, opts.gap);
      const iw = box.w - p * 2;
      const ih = box.h - p * 2;
      const h1 = (ih - g) * 0.64;
      const h2 = ih - g - h1;
      const cw = (iw - g * 2) / 3;
      return [
        { localId: 's0', label: 'Главное фото', x: box.x + p, y: box.y + p, w: iw, h: h1, preferredOrient: 'any' },
        { localId: 's1', label: 'Малое 1', x: box.x + p, y: box.y + p + h1 + g, w: cw, h: h2, preferredOrient: 'portrait' },
        { localId: 's2', label: 'Малое 2', x: box.x + p + cw + g, y: box.y + p + h1 + g, w: cw, h: h2, preferredOrient: 'portrait' },
        { localId: 's3', label: 'Малое 3', x: box.x + p + (cw + g) * 2, y: box.y + p + h1 + g, w: cw, h: h2, preferredOrient: 'portrait' },
      ];
    },
  },
  '4-mixed': {
    id: '4-mixed',
    count: 4,
    name: '4 фото · Разные размеры',
    thumb: [
      { x: 6, y: 6, w: 50, h: 54 },
      { x: 60, y: 6, w: 34, h: 32 },
      { x: 6, y: 64, w: 50, h: 30 },
      { x: 60, y: 42, w: 34, h: 52 },
    ],
    compute(box, opts) {
      const p = safePad(opts.padding, box.w, box.h);
      const g = Math.max(4, opts.gap);
      const iw = box.w - p * 2;
      const ih = box.h - p * 2;
      const lw = (iw - g) * 0.56;
      const rw = iw - g - lw;
      const lTopH = (ih - g) * 0.6;
      const lBotH = ih - g - lTopH;
      const rTopH = (ih - g) * 0.36;
      const rBotH = ih - g - rTopH;
      return [
        { localId: 's0', label: 'Большое (лево)', x: box.x + p, y: box.y + p, w: lw, h: lTopH, preferredOrient: 'any' },
        { localId: 's1', label: 'Малое (верх)', x: box.x + p + lw + g, y: box.y + p, w: rw, h: rTopH, preferredOrient: 'any' },
        { localId: 's2', label: 'Среднее (низ)', x: box.x + p, y: box.y + p + lTopH + g, w: lw, h: lBotH, preferredOrient: 'landscape' },
        { localId: 's3', label: 'Высокое (право)', x: box.x + p + lw + g, y: box.y + p + rTopH + g, w: rw, h: rBotH, preferredOrient: 'portrait' },
      ];
    },
  },
  '4-grid': {
    id: '4-grid',
    count: 4,
    name: '4 фото · Сетка 2×2',
    thumb: [
      { x: 6, y: 6, w: 42, h: 42 },
      { x: 52, y: 6, w: 42, h: 42 },
      { x: 6, y: 52, w: 42, h: 42 },
      { x: 52, y: 52, w: 42, h: 42 },
    ],
    compute(box, opts) {
      const p = safePad(opts.padding, box.w, box.h);
      const g = Math.max(4, opts.gap);
      const iw = box.w - p * 2;
      const ih = box.h - p * 2;
      const cw = (iw - g) / 2;
      const ch = (ih - g) / 2;
      return [
        { localId: 's0', label: 'Кадр 1', x: box.x + p, y: box.y + p, w: cw, h: ch, preferredOrient: 'any' },
        { localId: 's1', label: 'Кадр 2', x: box.x + p + cw + g, y: box.y + p, w: cw, h: ch, preferredOrient: 'any' },
        { localId: 's2', label: 'Кадр 3', x: box.x + p, y: box.y + p + ch + g, w: cw, h: ch, preferredOrient: 'any' },
        { localId: 's3', label: 'Кадр 4', x: box.x + p + cw + g, y: box.y + p + ch + g, w: cw, h: ch, preferredOrient: 'any' },
      ];
    },
  },
  '5-hero-4small': {
    id: '5-hero-4small',
    count: 5,
    name: '5 фото · 1 Большое + 4 Малых',
    thumb: [
      { x: 6, y: 6, w: 88, h: 48 },
      { x: 6, y: 58, w: 42, h: 17 },
      { x: 52, y: 58, w: 42, h: 17 },
      { x: 6, y: 78, w: 42, h: 17 },
      { x: 52, y: 78, w: 42, h: 17 },
    ],
    compute(box, opts) {
      const p = safePad(opts.padding, box.w, box.h);
      const g = Math.max(4, opts.gap);
      const iw = box.w - p * 2;
      const ih = box.h - p * 2;
      const h1 = (ih - g) * 0.52;
      const subH = (ih - g * 2 - h1) / 2;
      const cw = (iw - g) / 2;
      const y2 = box.y + p + h1 + g;
      const y3 = y2 + subH + g;
      return [
        { localId: 's0', label: 'Главное (Большое)', x: box.x + p, y: box.y + p, w: iw, h: h1, preferredOrient: 'any' },
        { localId: 's1', label: 'Малое 1', x: box.x + p, y: y2, w: cw, h: subH, preferredOrient: 'any' },
        { localId: 's2', label: 'Малое 2', x: box.x + p + cw + g, y: y2, w: cw, h: subH, preferredOrient: 'any' },
        { localId: 's3', label: 'Малое 3', x: box.x + p, y: y3, w: cw, h: subH, preferredOrient: 'any' },
        { localId: 's4', label: 'Малое 4', x: box.x + p + cw + g, y: y3, w: cw, h: subH, preferredOrient: 'any' },
      ];
    },
  },
  '5-mosaic': {
    id: '5-mosaic',
    count: 5,
    name: '5 фото · Мозаика (2+3)',
    thumb: [
      { x: 6, y: 6, w: 54, h: 42 },
      { x: 64, y: 6, w: 30, h: 42 },
      { x: 6, y: 52, w: 30, h: 20 },
      { x: 6, y: 75, w: 30, h: 20 },
      { x: 40, y: 52, w: 54, h: 43 },
    ],
    compute(box, opts) {
      const p = safePad(opts.padding, box.w, box.h);
      const g = Math.max(4, opts.gap);
      const iw = box.w - p * 2;
      const ih = box.h - p * 2;
      const topH = (ih - g) * 0.45;
      const botH = ih - g - topH;
      const wBigTop = (iw - g) * 0.62;
      const wSmTop = iw - g - wBigTop;
      const wSmBot = (iw - g) * 0.36;
      const wBigBot = iw - g - wSmBot;
      const smBotH = (botH - g) / 2;
      const yBot = box.y + p + topH + g;
      return [
        { localId: 's0', label: 'Крупное 1', x: box.x + p, y: box.y + p, w: wBigTop, h: topH, preferredOrient: 'landscape' },
        { localId: 's1', label: 'Малое 1', x: box.x + p + wBigTop + g, y: box.y + p, w: wSmTop, h: topH, preferredOrient: 'portrait' },
        { localId: 's2', label: 'Малое 2', x: box.x + p, y: yBot, w: wSmBot, h: smBotH, preferredOrient: 'any' },
        { localId: 's3', label: 'Малое 3', x: box.x + p, y: yBot + smBotH + g, w: wSmBot, h: smBotH, preferredOrient: 'any' },
        { localId: 's4', label: 'Крупное 2', x: box.x + p + wSmBot + g, y: yBot, w: wBigBot, h: botH, preferredOrient: 'portrait' },
      ];
    },
  },
  '6-hero-5small': {
    id: '6-hero-5small',
    count: 6,
    name: '6 фото · 1 Большое + 5 Малых',
    thumb: [
      { x: 6, y: 6, w: 56, h: 54 },
      { x: 66, y: 6, w: 28, h: 25 },
      { x: 66, y: 35, w: 28, h: 25 },
      { x: 6, y: 64, w: 27, h: 30 },
      { x: 36, y: 64, w: 27, h: 30 },
      { x: 66, y: 64, w: 28, h: 30 },
    ],
    compute(box, opts) {
      const p = safePad(opts.padding, box.w, box.h);
      const g = Math.max(4, opts.gap);
      const iw = box.w - p * 2;
      const ih = box.h - p * 2;
      const topH = (ih - g) * 0.56;
      const botH = ih - g - topH;
      const heroW = (iw - g) * 0.64;
      const sideW = iw - g - heroW;
      const sideH = (topH - g) / 2;
      const botCW = (iw - g * 2) / 3;
      const yBot = box.y + p + topH + g;
      return [
        { localId: 's0', label: 'Большое главное', x: box.x + p, y: box.y + p, w: heroW, h: topH, preferredOrient: 'any' },
        { localId: 's1', label: 'Малое 1', x: box.x + p + heroW + g, y: box.y + p, w: sideW, h: sideH, preferredOrient: 'any' },
        { localId: 's2', label: 'Малое 2', x: box.x + p + heroW + g, y: box.y + p + sideH + g, w: sideW, h: sideH, preferredOrient: 'any' },
        { localId: 's3', label: 'Малое 3', x: box.x + p, y: yBot, w: botCW, h: botH, preferredOrient: 'portrait' },
        { localId: 's4', label: 'Малое 4', x: box.x + p + botCW + g, y: yBot, w: botCW, h: botH, preferredOrient: 'portrait' },
        { localId: 's5', label: 'Малое 5', x: box.x + p + (botCW + g) * 2, y: yBot, w: botCW, h: botH, preferredOrient: 'portrait' },
      ];
    },
  },
  '6-mixed-grid': {
    id: '6-mixed-grid',
    count: 6,
    name: '6 фото · Сетка 2×3',
    thumb: [
      { x: 6, y: 6, w: 42, h: 27 },
      { x: 52, y: 6, w: 42, h: 27 },
      { x: 6, y: 36, w: 42, h: 27 },
      { x: 52, y: 36, w: 42, h: 27 },
      { x: 6, y: 66, w: 42, h: 28 },
      { x: 52, y: 66, w: 42, h: 28 },
    ],
    compute(box, opts) {
      const p = safePad(opts.padding, box.w, box.h);
      const g = Math.max(4, opts.gap);
      const iw = box.w - p * 2;
      const ih = box.h - p * 2;
      const cw = (iw - g) / 2;
      const ch = (ih - g * 2) / 3;
      const out = [];
      for (let r = 0; r < 3; r += 1) {
        for (let c = 0; c < 2; c += 1) {
          out.push({
            localId: `s${r * 2 + c}`,
            label: `Кадр ${r * 2 + c + 1}`,
            x: box.x + p + c * (cw + g),
            y: box.y + p + r * (ch + g),
            w: cw,
            h: ch,
            preferredOrient: 'any',
          });
        }
      }
      return out;
    },
  },
};

// ============================================================================
// Whole-Spread & Cover Template Registry
// ============================================================================

export const TEMPLATES = {
  // ---------------- TRIPTYCH INNER SPREADS ----------------
  'tri-classic-studio': {
    id: 'tri-classic-studio',
    format: 'triptych',
    isCover: false,
    name: 'Классика: Портрет + Центр + Коллаж 4',
    defaultPanels: ['1-framed', '1-framed', '4-grid'],
    thumb: [
      { x: 4, y: 12, w: 26, h: 66 },
      { x: 35, y: 8, w: 30, h: 84 },
      { x: 69, y: 12, w: 13, h: 36 },
      { x: 84, y: 12, w: 13, h: 36 },
      { x: 69, y: 52, w: 13, h: 36 },
      { x: 84, y: 52, w: 13, h: 36 },
    ],
    compute(W, H, opts) {
      const pw = W / 3;
      const p = safePad(Math.round(opts.padding * 0.72), pw, H);
      const g = Math.max(4, Math.round(opts.gap * 0.75));
      const innerW = pw - p * 2;
      const innerH = H - p * 2;
      const rColW = (innerW - g) / 2;
      const rGridTop = p + 34;
      const rGridH = H - p - rGridTop;
      const rRowH = (rGridH - g) / 2;

      return {
        slots: [
          { id: 's1', label: 'Левый портрет', x: p, y: p + 32, w: innerW, h: innerH - 86, preferredOrient: 'portrait' },
          { id: 's2', label: 'Центр (Главный)', x: pw + p, y: p, w: innerW, h: innerH - 28, preferredOrient: 'any', showCaption: true },
          { id: 's3', label: 'Коллаж 1', x: pw * 2 + p, y: rGridTop, w: rColW, h: rRowH, preferredOrient: 'any' },
          { id: 's4', label: 'Коллаж 2', x: pw * 2 + p + rColW + g, y: rGridTop, w: rColW, h: rRowH, preferredOrient: 'any' },
          { id: 's5', label: 'Коллаж 3', x: pw * 2 + p, y: rGridTop + rRowH + g, w: rColW, h: rRowH, preferredOrient: 'any' },
          { id: 's6', label: 'Коллаж 4', x: pw * 2 + p + rColW + g, y: rGridTop + rRowH + g, w: rColW, h: rRowH, preferredOrient: 'any' },
        ],
        texts: [
          { id: 'kicker', kind: 'kicker', label: 'Серия / Год', x: p, y: p + 4, w: innerW, h: 18, align: 'center', fontSize: 9 },
          { id: 'headline', kind: 'headline', label: 'Заголовок планшета', x: p, y: H - p - 46, w: innerW, h: 26, align: 'center', fontSize: 20 },
          { id: 'subtitle', kind: 'deck', label: 'Подзаголовок / Имя', x: p, y: H - p - 18, w: innerW, h: 18, align: 'center', fontSize: 12 },
          { id: 'centerFolio', kind: 'folio', label: 'Подпись центра', x: pw + p, y: H - p - 16, w: innerW, h: 14, align: 'center', fontSize: 9 },
          { id: 'rightHeader', kind: 'kicker', label: 'Заголовок правой створки', x: pw * 2 + p, y: p + 8, w: innerW, h: 18, align: 'center', fontSize: 9 },
        ],
        rules: [
          { x: p + 24, y: p + 22, w: innerW - 48, h: 1 },
          { x: pw * 2 + p + 18, y: p + 25, w: innerW - 36, h: 1 },
        ],
      };
    },
  },

  'tri-graduation-vignette': {
    id: 'tri-graduation-vignette',
    format: 'triptych',
    isCover: false,
    name: 'Выпускной: Портрет + Группа + Виньетка 6',
    defaultPanels: ['1-framed', '1-framed', '6-mixed-grid'],
    thumb: [
      { x: 4, y: 10, w: 26, h: 72 },
      { x: 35, y: 22, w: 30, h: 52 },
      { x: 69, y: 14, w: 12, h: 22 },
      { x: 84, y: 14, w: 12, h: 22 },
      { x: 69, y: 40, w: 12, h: 22 },
      { x: 84, y: 40, w: 12, h: 22 },
      { x: 69, y: 66, w: 12, h: 22 },
      { x: 84, y: 66, w: 12, h: 22 },
    ],
    compute(W, H, opts) {
      const pw = W / 3;
      const p = safePad(Math.round(opts.padding * 0.72), pw, H);
      const g = Math.max(4, Math.round(opts.gap * 0.65));
      const innerW = pw - p * 2;
      const vW = (innerW - g) / 2;
      const vTop = p + 34;
      const vH = (H - p - vTop - g * 2) / 3;

      return {
        slots: [
          { id: 's1', label: 'Индивидуальный портрет', x: p, y: p, w: innerW, h: H - p * 2 - 58, preferredOrient: 'portrait' },
          { id: 's2', label: 'Общее фото (Центр)', x: pw + p, y: p + 64, w: innerW, h: H - p * 2 - 122, preferredOrient: 'landscape' },
          { id: 's3', label: 'Кадр 1', x: pw * 2 + p, y: vTop, w: vW, h: vH, preferredOrient: 'any', showCaption: true },
          { id: 's4', label: 'Кадр 2', x: pw * 2 + p + vW + g, y: vTop, w: vW, h: vH, preferredOrient: 'any', showCaption: true },
          { id: 's5', label: 'Кадр 3', x: pw * 2 + p, y: vTop + vH + g, w: vW, h: vH, preferredOrient: 'any', showCaption: true },
          { id: 's6', label: 'Кадр 4', x: pw * 2 + p + vW + g, y: vTop + vH + g, w: vW, h: vH, preferredOrient: 'any', showCaption: true },
          { id: 's7', label: 'Кадр 5', x: pw * 2 + p, y: vTop + (vH + g) * 2, w: vW, h: vH, preferredOrient: 'any', showCaption: true },
          { id: 's8', label: 'Кадр 6', x: pw * 2 + p + vW + g, y: vTop + (vH + g) * 2, w: vW, h: vH, preferredOrient: 'any', showCaption: true },
        ],
        texts: [
          { id: 'headline', kind: 'headline', label: 'Имя / Заголовок', x: p, y: H - p - 46, w: innerW, h: 26, align: 'center', fontSize: 19 },
          { id: 'subtitle', kind: 'deck', label: 'Подпись под портретом', x: p, y: H - p - 18, w: innerW, h: 16, align: 'center', fontSize: 12 },
          { id: 'kicker', kind: 'kicker', label: 'Год / Выпуск', x: pw + p, y: p + 8, w: innerW, h: 16, align: 'center', fontSize: 9 },
          { id: 'centerTitle', kind: 'headline', label: 'Заголовок группы', x: pw + p, y: p + 28, w: innerW, h: 26, align: 'center', fontSize: 21 },
          { id: 'quote', kind: 'body', label: 'Памятная цитата', x: pw + p + 10, y: H - p - 44, w: innerW - 20, h: 40, align: 'center', fontSize: 10 },
          { id: 'rightHeader', kind: 'kicker', label: 'Заголовок виньетки', x: pw * 2 + p, y: p + 8, w: innerW, h: 16, align: 'center', fontSize: 9 },
        ],
        rules: [
          { x: pw + p + 36, y: p + 55, w: innerW - 72, h: 1 },
          { x: pw * 2 + p + 24, y: p + 25, w: innerW - 48, h: 1 },
        ],
      };
    },
  },

  'tri-editorial-trio': {
    id: 'tri-editorial-trio',
    format: 'triptych',
    isCover: false,
    name: 'Галерейный триптих (3 портрета)',
    defaultPanels: ['1-framed', '1-framed', '1-framed'],
    thumb: [
      { x: 4, y: 12, w: 26, h: 74 },
      { x: 37, y: 12, w: 26, h: 64 },
      { x: 70, y: 12, w: 26, h: 74 },
    ],
    compute(W, H, opts) {
      const pw = W / 3;
      const p = safePad(Math.round(opts.padding * 0.85), pw, H);
      const innerW = pw - p * 2;
      const h = H - p * 2;
      return {
        slots: [
          { id: 's1', label: 'Левая створка', x: p, y: p, w: innerW, h: h - 22, preferredOrient: 'portrait' },
          { id: 's2', label: 'Центр', x: pw + p, y: p, w: innerW, h: h - 56, preferredOrient: 'portrait' },
          { id: 's3', label: 'Правая створка', x: pw * 2 + p, y: p, w: innerW, h: h - 22, preferredOrient: 'portrait' },
        ],
        texts: [
          { id: 'kicker', kind: 'kicker', label: 'Номер / Серия', x: p, y: H - p - 14, w: innerW, h: 14, align: 'left', fontSize: 8.5 },
          { id: 'headline', kind: 'headline', label: 'Главный заголовок', x: pw + p, y: H - p - 46, w: innerW, h: 26, align: 'center', fontSize: 20 },
          { id: 'subtitle', kind: 'deck', label: 'Подпись', x: pw + p, y: H - p - 18, w: innerW, h: 16, align: 'center', fontSize: 12 },
          { id: 'rightHeader', kind: 'folio', label: 'Правая подпись', x: pw * 2 + p, y: H - p - 14, w: innerW, h: 14, align: 'right', fontSize: 8.5 },
        ],
        rules: [],
      };
    },
  },

  'tri-panorama-collage': {
    id: 'tri-panorama-collage',
    format: 'triptych',
    isCover: false,
    name: 'Панорама 2 створки + 3 кадра',
    defaultPanels: ['1-full', '1-full', '3-hero-top'],
    thumb: [
      { x: 4, y: 14, w: 58, h: 72 },
      { x: 69, y: 14, w: 27, h: 22 },
      { x: 69, y: 40, w: 27, h: 22 },
      { x: 69, y: 66, w: 27, h: 22 },
    ],
    compute(W, H, opts) {
      const pw = W / 3;
      const p = safePad(Math.round(opts.padding * 0.72), pw, H);
      const g = Math.max(4, Math.round(opts.gap * 0.7));
      const innerW = pw - p * 2;
      const cellH = (H - p * 2 - 26 - g * 2) / 3;
      return {
        slots: [
          { id: 's1', label: 'Панорамный разворот', x: p, y: p, w: pw * 2 - p * 2, h: H - p * 2 - 44, preferredOrient: 'landscape' },
          { id: 's2', label: 'Деталь 1', x: pw * 2 + p, y: p + 26, w: innerW, h: cellH, preferredOrient: 'any' },
          { id: 's3', label: 'Деталь 2', x: pw * 2 + p, y: p + 26 + cellH + g, w: innerW, h: cellH, preferredOrient: 'any' },
          { id: 's4', label: 'Деталь 3', x: pw * 2 + p, y: p + 26 + (cellH + g) * 2, w: innerW, h: cellH, preferredOrient: 'any' },
        ],
        texts: [
          { id: 'headline', kind: 'headline', label: 'Название серии', x: p, y: H - p - 34, w: pw, h: 26, align: 'left', fontSize: 20 },
          { id: 'subtitle', kind: 'deck', label: 'Описание / Дата', x: pw + p, y: H - p - 28, w: innerW, h: 20, align: 'right', fontSize: 13 },
          { id: 'rightHeader', kind: 'kicker', label: 'Заголовок деталей', x: pw * 2 + p, y: p + 4, w: innerW, h: 16, align: 'center', fontSize: 9 },
        ],
        rules: [{ x: pw * 2 + p, y: p + 20, w: innerW, h: 1 }],
      };
    },
  },

  // ---------------- TRIPTYCH OUTER COVERS ----------------
  'tri-cover-full': {
    id: 'tri-cover-full',
    format: 'triptych',
    isCover: true,
    name: 'Обложка по края (Правая створка)',
    defaultPanels: ['1-framed', '1-framed', '1-full'],
    thumb: [{ x: 67, y: 0, w: 33, h: 100 }],
    compute(W, H) {
      const pw = W / 3;
      return {
        slots: [
          { id: 's1', label: 'Титульная створка (по края)', x: pw * 2, y: 0, w: pw, h: H, bleed: true, preferredOrient: 'portrait' },
        ],
        scrimBottom: true,
        texts: [
          { id: 'kicker', kind: 'kicker', label: 'Верхний гриф', x: pw * 2 + 16, y: 20, w: pw - 32, h: 16, align: 'center', fontSize: 9, onPhoto: true },
          { id: 'headline', kind: 'headline', label: 'Заголовок обложки', x: pw * 2 + 16, y: H - 68, w: pw - 32, h: 28, align: 'center', fontSize: 24, onPhoto: true },
          { id: 'subtitle', kind: 'deck', label: 'Год / Событие', x: pw * 2 + 16, y: H - 36, w: pw - 32, h: 18, align: 'center', fontSize: 13, onPhoto: true },
          { id: 'backMark', kind: 'folio', label: 'Марка на обороте', x: 18, y: H - 28, w: pw - 36, h: 14, align: 'center', fontSize: 8.5 },
        ],
        rules: [],
      };
    },
  },

  'tri-cover-wrap': {
    id: 'tri-cover-wrap',
    format: 'triptych',
    isCover: true,
    name: 'Фото по края на весь планшет',
    defaultPanels: ['1-full', '1-full', '1-full'],
    thumb: [{ x: 0, y: 0, w: 100, h: 100 }],
    compute(W, H) {
      const pw = W / 3;
      return {
        slots: [{ id: 's1', label: 'Вся обложка (по края)', x: 0, y: 0, w: W, h: H, bleed: true, preferredOrient: 'landscape' }],
        scrimBottom: true,
        texts: [
          { id: 'headline', kind: 'headline', label: 'Заголовок обложки', x: pw * 2 + 18, y: H - 66, w: pw - 36, h: 28, align: 'center', fontSize: 24, onPhoto: true },
          { id: 'subtitle', kind: 'deck', label: 'Подзаголовок', x: pw * 2 + 18, y: H - 34, w: pw - 36, h: 18, align: 'center', fontSize: 13, onPhoto: true },
        ],
        rules: [],
      };
    },
  },

  'tri-cover-cameo': {
    id: 'tri-cover-cameo',
    format: 'triptych',
    isCover: true,
    name: 'Обложка с окном (паспарту)',
    defaultPanels: ['1-framed', '1-framed', '1-framed'],
    thumb: [{ x: 71, y: 20, w: 22, h: 48 }],
    compute(W, H, opts) {
      const pw = W / 3;
      const p = safePad(Math.round(opts.padding * 0.8), pw, H);
      const innerW = pw - p * 2;
      const photoW = innerW * 0.78;
      const photoX = pw * 2 + (pw - photoW) / 2;
      return {
        slots: [
          { id: 's1', label: 'Обложка (Правая створка)', x: photoX, y: p + 48, w: photoW, h: H - p * 2 - 118, preferredOrient: 'portrait' },
        ],
        texts: [
          { id: 'kicker', kind: 'kicker', label: 'Верхний гриф', x: pw * 2 + p, y: p + 12, w: innerW, h: 16, align: 'center', fontSize: 9 },
          { id: 'headline', kind: 'headline', label: 'Заголовок обложки', x: pw * 2 + p, y: H - p - 56, w: innerW, h: 28, align: 'center', fontSize: 22 },
          { id: 'subtitle', kind: 'deck', label: 'Год / Событие', x: pw * 2 + p, y: H - p - 24, w: innerW, h: 18, align: 'center', fontSize: 13 },
          { id: 'backMark', kind: 'folio', label: 'Марка на обороте', x: p, y: H - p - 20, w: innerW, h: 14, align: 'center', fontSize: 8.5 },
        ],
        rules: [{ x: pw * 2 + p + 20, y: p + 34, w: innerW - 40, h: 1 }],
      };
    },
  },

  // ---------------- DIPTYCH COVERS ----------------
  'dip-cover-full': {
    id: 'dip-cover-full',
    format: 'diptych',
    isCover: true,
    name: 'Фото по края (на всю страницу)',
    defaultPanels: ['1-full'],
    thumb: [{ x: 0, y: 0, w: 100, h: 100 }],
    compute(W, H) {
      return {
        slots: [{ id: 's1', label: 'Титульная (по края)', x: 0, y: 0, w: W, h: H, bleed: true, preferredOrient: 'portrait' }],
        scrimBottom: true,
        texts: [
          { id: 'kicker', kind: 'kicker', label: 'Надпись сверху', x: 32, y: 28, w: W - 64, h: 18, align: 'center', fontSize: 10, onPhoto: true },
          { id: 'headline', kind: 'headline', label: 'Заголовок', x: 32, y: H - 92, w: W - 64, h: 40, align: 'center', fontSize: 32, onPhoto: true },
          { id: 'subtitle', kind: 'deck', label: 'Подзаголовок', x: 32, y: H - 46, w: W - 64, h: 22, align: 'center', fontSize: 15, onPhoto: true },
        ],
        rules: [],
      };
    },
  },

  'dip-cover-cameo': {
    id: 'dip-cover-cameo',
    format: 'diptych',
    isCover: true,
    name: 'Классика с паспарту',
    defaultPanels: ['1-framed'],
    thumb: [{ x: 18, y: 18, w: 64, h: 56 }],
    compute(W, H, opts) {
      const p = safePad(Math.max(24, opts.padding), W, H);
      const photoW = W - p * 2 - 56;
      const photoX = (W - photoW) / 2;
      return {
        slots: [
          { id: 's1', label: 'Фото на обложке', x: photoX, y: p + 54, w: photoW, h: H - p * 2 - 140, preferredOrient: 'portrait' },
        ],
        texts: [
          { id: 'kicker', kind: 'kicker', label: 'Серия / Год', x: p, y: p + 12, w: W - p * 2, h: 18, align: 'center', fontSize: 10 },
          { id: 'headline', kind: 'headline', label: 'Название альбома', x: p, y: H - p - 68, w: W - p * 2, h: 36, align: 'center', fontSize: 28 },
          { id: 'subtitle', kind: 'deck', label: 'Подзаголовок', x: p, y: H - p - 26, w: W - p * 2, h: 20, align: 'center', fontSize: 15 },
        ],
        rules: [{ x: W / 2 - 42, y: p + 36, w: 84, h: 1 }],
      };
    },
  },

  // ---------------- DIPTYCH INNER SPREADS ----------------
  'dip-spread-hero-grid': {
    id: 'dip-spread-hero-grid',
    format: 'diptych',
    isCover: false,
    name: 'Главный портрет + Коллаж 3',
    defaultPanels: ['1-framed', '3-hero-top'],
    thumb: [
      { x: 5, y: 10, w: 40, h: 78 },
      { x: 54, y: 10, w: 41, h: 38 },
      { x: 54, y: 52, w: 19, h: 36 },
      { x: 76, y: 52, w: 19, h: 36 },
    ],
    compute(W, H, opts) {
      const half = W / 2;
      const p = safePad(opts.padding, half, H);
      const g = Math.max(6, opts.gap);
      const lw = half - p * 2;
      const rw = half - p * 2;
      const topH = (H - p * 2 - 40 - g) * 0.54;
      const botH = H - p * 2 - 40 - g - topH;
      const colW = (rw - g) / 2;
      return {
        slots: [
          { id: 's1', label: 'Левая створка (Главное)', x: p, y: p, w: lw, h: H - p * 2 - 54, preferredOrient: 'portrait' },
          { id: 's2', label: 'Правая верх (Широкое)', x: half + p, y: p + 36, w: rw, h: topH, preferredOrient: 'landscape' },
          { id: 's3', label: 'Правая низ-лево', x: half + p, y: p + 36 + topH + g, w: colW, h: botH, preferredOrient: 'any' },
          { id: 's4', label: 'Правая низ-право', x: half + p + colW + g, y: p + 36 + topH + g, w: colW, h: botH, preferredOrient: 'any' },
        ],
        texts: [
          { id: 'headline', kind: 'headline', label: 'Заголовок разворота', x: p, y: H - p - 44, w: lw, h: 28, align: 'left', fontSize: 22 },
          { id: 'subtitle', kind: 'deck', label: 'Дата / Имя', x: p, y: H - p - 16, w: lw, h: 16, align: 'left', fontSize: 13 },
          { id: 'kicker', kind: 'kicker', label: 'Колонтитул справа', x: half + p, y: p + 8, w: rw, h: 16, align: 'right', fontSize: 9.5 },
        ],
        rules: [{ x: half + p, y: p + 25, w: rw, h: 1 }],
      };
    },
  },

  'dip-spread-duet': {
    id: 'dip-spread-duet',
    format: 'diptych',
    isCover: false,
    name: 'Парный дуэт 1 + 1',
    defaultPanels: ['1-framed', '1-framed'],
    thumb: [
      { x: 6, y: 12, w: 38, h: 74 },
      { x: 56, y: 12, w: 38, h: 64 },
    ],
    compute(W, H, opts) {
      const half = W / 2;
      const p = safePad(Math.max(20, opts.padding), half, H);
      const w = half - p * 2;
      return {
        slots: [
          { id: 's1', label: 'Левая створка', x: p, y: p, w, h: H - p * 2 - 22, preferredOrient: 'portrait' },
          { id: 's2', label: 'Правая створка', x: half + p, y: p, w, h: H - p * 2 - 64, preferredOrient: 'portrait' },
        ],
        texts: [
          { id: 'kicker', kind: 'folio', label: 'Подпись слева', x: p, y: H - p - 14, w, h: 14, align: 'left', fontSize: 9 },
          { id: 'headline', kind: 'headline', label: 'Заголовок', x: half + p, y: H - p - 50, w, h: 28, align: 'right', fontSize: 22 },
          { id: 'subtitle', kind: 'deck', label: 'Комментарий', x: half + p, y: H - p - 20, w, h: 18, align: 'right', fontSize: 13 },
        ],
        rules: [],
      };
    },
  },

  'dip-spread-panorama': {
    id: 'dip-spread-panorama',
    format: 'diptych',
    isCover: false,
    name: 'Панорама на обе створки',
    defaultPanels: ['1-full', '1-full'],
    thumb: [{ x: 4, y: 14, w: 92, h: 72 }],
    compute(W, H, opts) {
      const p = safePad(opts.padding, W, H);
      return {
        slots: [{ id: 's1', label: 'Панорамное фото', x: p, y: p, w: W - p * 2, h: H - p * 2 - 36, preferredOrient: 'landscape' }],
        texts: [
          { id: 'headline', kind: 'headline', label: 'Название разворота', x: p, y: H - p - 28, w: W / 2 - p, h: 24, align: 'left', fontSize: 19 },
          { id: 'subtitle', kind: 'folio', label: 'Справа', x: W / 2, y: H - p - 22, w: W / 2 - p, h: 16, align: 'right', fontSize: 10 },
        ],
        rules: [],
      };
    },
  },

  // ---------------- FASHION MAGAZINE COVERS ----------------
  'mag-cover-vogue': {
    id: 'mag-cover-vogue',
    format: 'magazine',
    isCover: true,
    name: 'Глянец Classic (По края)',
    defaultPanels: ['1-full'],
    thumb: [{ x: 0, y: 0, w: 100, h: 100 }],
    compute(W, H) {
      return {
        slots: [{ id: 's1', label: 'Главная обложка (по края)', x: 0, y: 0, w: W, h: H, bleed: true, preferredOrient: 'portrait' }],
        scrimTop: true,
        scrimBottom: true,
        texts: [
          { id: 'masthead', kind: 'masthead', label: 'Название журнала', x: 24, y: 20, w: W - 48, h: 96, align: 'center', fontSize: 76, onPhoto: true },
          { id: 'issueLine', kind: 'issueStrip', label: 'Выпуск и дата', x: 26, y: 112, w: W - 52, h: 22, align: 'between', fontSize: 9, onPhoto: true },
          { id: 'coverHeroTitle', kind: 'coverTitle', label: 'Главный анонс', x: 28, y: H - 182, w: W * 0.66, h: 84, align: 'left', fontSize: 36, onPhoto: true },
          { id: 'coverHeroSub', kind: 'coverSub', label: 'Подзаголовок анонса', x: 28, y: H - 94, w: W * 0.62, h: 42, align: 'left', fontSize: 10.5, onPhoto: true },
          { id: 'coverSide1', kind: 'coverTitle', label: 'Боковой анонс 1', x: W * 0.56, y: H * 0.44, w: W * 0.38, h: 52, align: 'right', fontSize: 17, onPhoto: true },
          { id: 'coverSide2', kind: 'coverSub', label: 'Боковой анонс 2', x: W * 0.56, y: H * 0.53, w: W * 0.38, h: 48, align: 'right', fontSize: 10, onPhoto: true },
        ],
        barcode: { x: W - 114, y: H - 66, code: '9 772619 042008' },
        rules: [],
      };
    },
  },

  'mag-cover-atelier': {
    id: 'mag-cover-atelier',
    format: 'magazine',
    isCover: true,
    name: 'Арт-журнал (В паспарту)',
    defaultPanels: ['1-framed'],
    thumb: [{ x: 12, y: 20, w: 76, h: 66 }],
    compute(W, H, opts) {
      const p = Math.max(26, safePad(opts.padding + 8, W, H));
      return {
        slots: [
          { id: 's1', label: 'Фото в рамке', x: p + 12, y: 144, w: W - (p + 12) * 2, h: H - 234, preferredOrient: 'portrait' },
        ],
        texts: [
          { id: 'masthead', kind: 'masthead', label: 'Название журнала', x: p, y: 24, w: W - p * 2, h: 76, align: 'center', fontSize: 62 },
          { id: 'issueLine', kind: 'issueStrip', label: 'Выпуск и дата', x: p + 12, y: 106, w: W - (p + 12) * 2, h: 22, align: 'between', fontSize: 9 },
          { id: 'coverHeroTitle', kind: 'coverTitle', label: 'Главный анонс', x: p + 12, y: H - 76, w: W - 150, h: 32, align: 'left', fontSize: 21 },
          { id: 'coverHeroSub', kind: 'coverSub', label: 'Подзаголовок', x: p + 12, y: H - 42, w: W - 150, h: 22, align: 'left', fontSize: 10 },
        ],
        barcode: { x: W - p - 102, y: H - 72, code: '9 772619 042008' },
        rules: [],
      };
    },
  },

  'mag-cover-poster': {
    id: 'mag-cover-poster',
    format: 'magazine',
    isCover: true,
    name: 'Современный постер',
    defaultPanels: ['1-framed'],
    thumb: [{ x: 8, y: 26, w: 84, h: 66 }],
    compute(W, H) {
      return {
        slots: [{ id: 's1', label: 'Фото постера', x: 24, y: 184, w: W - 48, h: H - 220, preferredOrient: 'portrait' }],
        texts: [
          { id: 'issueLine', kind: 'issueStrip', label: 'Выпуск', x: 24, y: 22, w: W - 48, h: 22, align: 'between', fontSize: 9 },
          { id: 'masthead', kind: 'masthead', label: 'Заголовок', x: 24, y: 52, w: W - 48, h: 80, align: 'left', fontSize: 66 },
          { id: 'coverHeroTitle', kind: 'coverTitle', label: 'Ключевая тема', x: 24, y: 138, w: W - 48, h: 30, align: 'left', fontSize: 20 },
          { id: 'coverHeroSub', kind: 'coverSub', label: 'Кредиты', x: 24, y: H - 28, w: W - 150, h: 16, align: 'left', fontSize: 9.5 },
        ],
        barcode: { x: W - 114, y: H - 56, code: '9 772619 042008' },
        rules: [],
      };
    },
  },

  // ---------------- FASHION MAGAZINE SPREADS ----------------
  'mag-spread-feature': {
    id: 'mag-spread-feature',
    format: 'magazine',
    isCover: false,
    name: 'Главная статья (Cover Story)',
    defaultPanels: ['1-framed', '1-full'],
    thumb: [
      { x: 6, y: 54, w: 38, h: 36 },
      { x: 50, y: 0, w: 50, h: 100 },
    ],
    compute(W, H, opts) {
      const half = W / 2;
      const p = Math.max(24, safePad(opts.padding, half, H));
      const lw = half - p * 2;
      return {
        slots: [
          { id: 's2', label: 'Деталь / Вставка (Лево)', x: p, y: H * 0.56, w: lw, h: H * 0.44 - p - 24, preferredOrient: 'any', showCaption: true },
          { id: 's1', label: 'Герой разворота (Право)', x: half, y: 0, w: half, h: H, bleed: true, preferredOrient: 'portrait' },
        ],
        texts: [
          { id: 'folioLeft', kind: 'folio', label: 'Колонтитул слева', x: p, y: p - 8, w: lw, h: 14, align: 'left', fontSize: 8.5 },
          { id: 'kicker', kind: 'kicker', label: 'Рубрика', x: p, y: p + 26, w: lw, h: 16, align: 'left', fontSize: 9.5 },
          { id: 'headline', kind: 'headline', label: 'Заголовок статьи', x: p, y: p + 50, w: lw, h: 108, align: 'left', fontSize: 42 },
          { id: 'deck', kind: 'deck', label: 'Лид / Вступление', x: p, y: p + 166, w: lw, h: 52, align: 'left', fontSize: 16.5 },
          { id: 'body', kind: 'body', label: 'Текст статьи', x: p, y: p + 230, w: lw, h: 120, align: 'left', fontSize: 11, dropcap: true },
          { id: 'folioRight', kind: 'folio', label: 'Номер страницы', x: p, y: H - p + 4, w: lw, h: 14, align: 'left', fontSize: 8.5 },
        ],
        rules: [
          { x: p, y: p + 14, w: lw, h: 1 },
          { x: p, y: p + 220, w: 64, h: 1.5 },
        ],
      };
    },
  },

  'mag-spread-duet': {
    id: 'mag-spread-duet',
    format: 'magazine',
    isCover: false,
    name: 'Editorial Дуэт (2 фото + цитата)',
    defaultPanels: ['1-framed', '1-framed'],
    thumb: [
      { x: 6, y: 12, w: 38, h: 66 },
      { x: 54, y: 20, w: 40, h: 52 },
    ],
    compute(W, H, opts) {
      const half = W / 2;
      const p = Math.max(24, safePad(opts.padding, half, H));
      const lw = half - p * 2;
      return {
        slots: [
          { id: 's1', label: 'Портрет (Левая стр.)', x: p, y: p + 30, w: lw, h: H - p * 2 - 122, preferredOrient: 'portrait', showCaption: true },
          { id: 's2', label: 'Кадр (Правая стр.)', x: half + p, y: p + 84, w: lw, h: H - p * 2 - 156, preferredOrient: 'any', showCaption: true },
        ],
        texts: [
          { id: 'folioLeft', kind: 'folio', label: 'Верхний колонтитул', x: p, y: p, w: lw, h: 14, align: 'left', fontSize: 8.5 },
          { id: 'quote', kind: 'deck', label: 'Цитата / Акцент', x: p, y: H - p - 76, w: lw, h: 56, align: 'left', fontSize: 19 },
          { id: 'kicker', kind: 'kicker', label: 'Рубрика справа', x: half + p, y: p, w: lw, h: 14, align: 'right', fontSize: 8.5 },
          { id: 'headline', kind: 'headline', label: 'Заголовок справа', x: half + p, y: p + 26, w: lw, h: 48, align: 'right', fontSize: 28 },
          { id: 'body', kind: 'body', label: 'Заметка под фото', x: half + p, y: H - p - 56, w: lw, h: 48, align: 'right', fontSize: 10.5 },
        ],
        rules: [
          { x: p, y: p + 18, w: lw, h: 1 },
          { x: half + p, y: p + 18, w: lw, h: 1 },
        ],
      };
    },
  },

  'mag-spread-lookbook4': {
    id: 'mag-spread-lookbook4',
    format: 'magazine',
    isCover: false,
    name: 'Lookbook Сетка (4 образа)',
    defaultPanels: ['2-split', '2-big-small'],
    thumb: [
      { x: 5, y: 16, w: 20, h: 72 },
      { x: 27, y: 24, w: 19, h: 64 },
      { x: 54, y: 16, w: 19, h: 42 },
      { x: 75, y: 16, w: 20, h: 72 },
    ],
    compute(W, H, opts) {
      const half = W / 2;
      const p = Math.max(22, safePad(opts.padding, half, H));
      const g = Math.max(8, opts.gap);
      const colW = (half - p * 2 - g) / 2;
      const topY = p + 54;
      const fullH = H - topY - p - 24;
      return {
        slots: [
          { id: 's1', label: 'LOOK 01', x: p, y: topY, w: colW, h: fullH, preferredOrient: 'portrait', showCaption: true },
          { id: 's2', label: 'LOOK 02', x: p + colW + g, y: topY + 46, w: colW, h: fullH - 46, preferredOrient: 'portrait', showCaption: true },
          { id: 's3', label: 'LOOK 03', x: half + p, y: topY, w: colW, h: fullH * 0.62, preferredOrient: 'any', showCaption: true },
          { id: 's4', label: 'LOOK 04', x: half + p + colW + g, y: topY, w: colW, h: fullH, preferredOrient: 'portrait', showCaption: true },
        ],
        texts: [
          { id: 'kicker', kind: 'kicker', label: 'Раздел', x: p, y: p, w: half - p * 2, h: 16, align: 'left', fontSize: 9 },
          { id: 'headline', kind: 'headline', label: 'Заголовок Лукбука', x: p, y: p + 18, w: half - p * 2, h: 28, align: 'left', fontSize: 24 },
          { id: 'folioRight', kind: 'folio', label: 'Индекс справа', x: half + p, y: p, w: half - p * 2, h: 16, align: 'right', fontSize: 9 },
          { id: 'body', kind: 'body', label: 'Заметка к Look 03', x: half + p, y: topY + fullH * 0.62 + 12, w: colW, h: fullH * 0.38 - 12, align: 'left', fontSize: 10 },
          { id: 'folioLeft', kind: 'folio', label: 'Номер разворота', x: p, y: H - p - 12, w: W - p * 2, h: 14, align: 'between', fontSize: 8.5 },
        ],
        rules: [{ x: p, y: p + 46, w: W - p * 2, h: 1 }],
      };
    },
  },

  'mag-spread-trio': {
    id: 'mag-spread-trio',
    format: 'magazine',
    isCover: false,
    name: 'Модная история (1 большое + 2)',
    defaultPanels: ['1-framed', '2-split'],
    thumb: [
      { x: 4, y: 12, w: 42, h: 62 },
      { x: 54, y: 12, w: 40, h: 38 },
      { x: 54, y: 54, w: 22, h: 34 },
    ],
    compute(W, H, opts) {
      const half = W / 2;
      const p = Math.max(24, safePad(opts.padding, half, H));
      const g = Math.max(8, opts.gap);
      const rw = half - p * 2;
      const topH = (H - p * 2 - 44 - g) * 0.56;
      const botH = H - p * 2 - 44 - g - topH;
      return {
        slots: [
          { id: 's1', label: 'Главный кадр', x: p, y: p + 26, w: rw, h: H - p * 2 - 110, preferredOrient: 'any', showCaption: true },
          { id: 's2', label: 'Широкий кадр', x: half + p, y: p + 26, w: rw, h: topH, preferredOrient: 'landscape', showCaption: true },
          { id: 's3', label: 'Деталь', x: half + p, y: p + 26 + topH + g, w: rw * 0.58, h: botH, preferredOrient: 'portrait', showCaption: true },
        ],
        texts: [
          { id: 'folioLeft', kind: 'folio', label: 'Колонтитул', x: p, y: p, w: rw, h: 14, align: 'left', fontSize: 8.5 },
          { id: 'headline', kind: 'headline', label: 'Заголовок', x: p, y: H - p - 72, w: rw, h: 34, align: 'left', fontSize: 26 },
          { id: 'deck', kind: 'deck', label: 'Подпись', x: p, y: H - p - 34, w: rw, h: 28, align: 'left', fontSize: 13.5 },
          { id: 'kicker', kind: 'kicker', label: 'Рубрика справа', x: half + p, y: p, w: rw, h: 14, align: 'right', fontSize: 8.5 },
          { id: 'body', kind: 'body', label: 'Сайдбар-текст', x: half + p + rw * 0.58 + g, y: p + 26 + topH + g, w: rw * 0.42 - g, h: botH, align: 'left', fontSize: 10 },
        ],
        rules: [{ x: p, y: p + 18, w: W - p * 2, h: 1 }],
      };
    },
  },

  'mag-spread-panorama': {
    id: 'mag-spread-panorama',
    format: 'magazine',
    isCover: false,
    name: 'Панорама на разворот',
    defaultPanels: ['1-full', '1-full'],
    thumb: [{ x: 0, y: 0, w: 100, h: 100 }],
    compute(W, H) {
      return {
        slots: [{ id: 's1', label: 'Панорама (Full Bleed)', x: 0, y: 0, w: W, h: H, bleed: true, preferredOrient: 'landscape' }],
        scrimBottom: true,
        texts: [
          { id: 'kicker', kind: 'kicker', label: 'Надпись сверху', x: 32, y: 24, w: W / 2 - 48, h: 16, align: 'left', fontSize: 9.5, onPhoto: true },
          { id: 'headline', kind: 'headline', label: 'Заголовок', x: 32, y: H - 96, w: W * 0.55, h: 48, align: 'left', fontSize: 38, onPhoto: true },
          { id: 'deck', kind: 'deck', label: 'Кредиты / Подзаголовок', x: 32, y: H - 44, w: W * 0.55, h: 24, align: 'left', fontSize: 15, onPhoto: true },
        ],
        rules: [],
      };
    },
  },

  'mag-spread-contact': {
    id: 'mag-spread-contact',
    format: 'magazine',
    isCover: false,
    name: 'Контакт-лист / Индекс (6 фото)',
    defaultPanels: ['4-grid', '2-split'],
    thumb: [
      { x: 5, y: 18, w: 20, h: 34 },
      { x: 27, y: 18, w: 20, h: 34 },
      { x: 53, y: 18, w: 20, h: 34 },
      { x: 75, y: 18, w: 20, h: 34 },
      { x: 5, y: 56, w: 20, h: 34 },
      { x: 27, y: 56, w: 20, h: 34 },
    ],
    compute(W, H, opts) {
      const half = W / 2;
      const p = Math.max(22, safePad(opts.padding, half, H));
      const g = Math.max(8, opts.gap);
      const colW = (half - p * 2 - g) / 2;
      const topY = p + 48;
      const rowH = (H - topY - p - g) / 2;
      return {
        slots: [
          { id: 's1', label: '№ 01', x: p, y: topY, w: colW, h: rowH, preferredOrient: 'any', showCaption: true },
          { id: 's2', label: '№ 02', x: p + colW + g, y: topY, w: colW, h: rowH, preferredOrient: 'any', showCaption: true },
          { id: 's3', label: '№ 03', x: p, y: topY + rowH + g, w: colW, h: rowH, preferredOrient: 'any', showCaption: true },
          { id: 's4', label: '№ 04', x: p + colW + g, y: topY + rowH + g, w: colW, h: rowH, preferredOrient: 'any', showCaption: true },
          { id: 's5', label: '№ 05', x: half + p, y: topY, w: colW, h: rowH, preferredOrient: 'any', showCaption: true },
          { id: 's6', label: '№ 06', x: half + p + colW + g, y: topY, w: colW, h: rowH, preferredOrient: 'any', showCaption: true },
        ],
        texts: [
          { id: 'kicker', kind: 'kicker', label: 'Рубрика', x: p, y: p, w: half - p * 2, h: 16, align: 'left', fontSize: 9 },
          { id: 'headline', kind: 'headline', label: 'Индекс выпуска', x: p, y: p + 16, w: half - p * 2, h: 26, align: 'left', fontSize: 22 },
          { id: 'body', kind: 'body', label: 'Колофон / Участники', x: half + p, y: topY + rowH + g + 8, w: half - p * 2, h: rowH - 8, align: 'left', fontSize: 10.5 },
        ],
        rules: [{ x: p, y: p + 42, w: W - p * 2, h: 1 }],
      };
    },
  },

  // ---------------- PHOTOBOOK COVERS & SPREADS ----------------
  'book-cover-full': {
    id: 'book-cover-full',
    format: 'photobook',
    isCover: true,
    name: 'Фото по края (на всю страницу)',
    defaultPanels: ['1-full'],
    thumb: [{ x: 0, y: 0, w: 100, h: 100 }],
    compute(W, H) {
      return {
        slots: [{ id: 's1', label: 'Титульная (по края)', x: 0, y: 0, w: W, h: H, bleed: true, preferredOrient: 'portrait' }],
        scrimBottom: true,
        texts: [
          { id: 'kicker', kind: 'kicker', label: 'Серия / Год', x: 32, y: 28, w: W - 64, h: 18, align: 'center', fontSize: 9.5, onPhoto: true },
          { id: 'headline', kind: 'headline', label: 'Название книги', x: 32, y: H - 92, w: W - 64, h: 36, align: 'center', fontSize: 30, onPhoto: true },
          { id: 'subtitle', kind: 'deck', label: 'Подзаголовок', x: 32, y: H - 48, w: W - 64, h: 22, align: 'center', fontSize: 15, onPhoto: true },
        ],
        rules: [],
      };
    },
  },

  'book-cover-museum': {
    id: 'book-cover-museum',
    format: 'photobook',
    isCover: true,
    name: 'Музейная обложка',
    defaultPanels: ['1-framed'],
    thumb: [{ x: 18, y: 20, w: 64, h: 56 }],
    compute(W, H, opts) {
      const p = Math.max(28, safePad(opts.padding + 8, W, H));
      return {
        slots: [{ id: 's1', label: 'Фото на обложке', x: p + 26, y: p + 26, w: W - (p + 26) * 2, h: H - p * 2 - 110, preferredOrient: 'any' }],
        texts: [
          { id: 'kicker', kind: 'kicker', label: 'Серия / Год', x: p, y: p - 2, w: W - p * 2, h: 16, align: 'center', fontSize: 9.5 },
          { id: 'headline', kind: 'headline', label: 'Название книги', x: p, y: H - p - 64, w: W - p * 2, h: 32, align: 'center', fontSize: 26 },
          { id: 'subtitle', kind: 'deck', label: 'Подзаголовок', x: p, y: H - p - 28, w: W - p * 2, h: 20, align: 'center', fontSize: 14 },
        ],
        rules: [],
      };
    },
  },

  'book-spread-duet': {
    id: 'book-spread-duet',
    format: 'photobook',
    isCover: false,
    name: 'Классика 1 + 1',
    defaultPanels: ['1-framed', '1-framed'],
    thumb: [
      { x: 6, y: 14, w: 38, h: 72 },
      { x: 56, y: 14, w: 38, h: 72 },
    ],
    compute(W, H, opts) {
      const half = W / 2;
      const p = Math.max(24, safePad(opts.padding, half, H));
      const w = half - p * 2;
      return {
        slots: [
          { id: 's1', label: 'Левая страница', x: p, y: p, w, h: H - p * 2 - 22, preferredOrient: 'any' },
          { id: 's2', label: 'Правая страница', x: half + p, y: p, w, h: H - p * 2 - 22, preferredOrient: 'any' },
        ],
        texts: [
          { id: 'folioLeft', kind: 'folio', label: 'Подпись слева', x: p, y: H - p - 14, w, h: 14, align: 'left', fontSize: 9 },
          { id: 'folioRight', kind: 'folio', label: 'Подпись справа', x: half + p, y: H - p - 14, w, h: 14, align: 'right', fontSize: 9 },
        ],
        rules: [],
      };
    },
  },

  'book-spread-trio': {
    id: 'book-spread-trio',
    format: 'photobook',
    isCover: false,
    name: 'Асимметрия 1 + 2',
    defaultPanels: ['1-framed', '2-split'],
    thumb: [
      { x: 4, y: 10, w: 42, h: 80 },
      { x: 54, y: 14, w: 40, h: 34 },
      { x: 54, y: 52, w: 40, h: 34 },
    ],
    compute(W, H, opts) {
      const half = W / 2;
      const p = Math.max(20, safePad(opts.padding, half, H));
      const g = Math.max(8, opts.gap);
      const w = half - p * 2;
      const cellH = (H - p * 2 - 28 - g) / 2;
      return {
        slots: [
          { id: 's1', label: 'Левый кадр', x: p, y: p, w, h: H - p * 2, preferredOrient: 'portrait' },
          { id: 's2', label: 'Правый верх', x: half + p, y: p + 28, w, h: cellH, preferredOrient: 'landscape' },
          { id: 's3', label: 'Правый низ', x: half + p, y: p + 28 + cellH + g, w, h: cellH, preferredOrient: 'landscape' },
        ],
        texts: [
          { id: 'headline', kind: 'headline', label: 'Заголовок главы', x: half + p, y: p - 2, w, h: 24, align: 'left', fontSize: 18 },
        ],
        rules: [],
      };
    },
  },

  'book-spread-panorama': {
    id: 'book-spread-panorama',
    format: 'photobook',
    isCover: false,
    name: 'Бесшовная панорама',
    defaultPanels: ['1-full', '1-full'],
    thumb: [{ x: 0, y: 0, w: 100, h: 100 }],
    compute(W, H) {
      return {
        slots: [{ id: 's1', label: 'Панорама на разворот', x: 0, y: 0, w: W, h: H, bleed: true, preferredOrient: 'landscape' }],
        scrimBottom: true,
        texts: [
          { id: 'headline', kind: 'headline', label: 'Подпись панорамы', x: 28, y: H - 56, w: W * 0.5, h: 32, align: 'left', fontSize: 24, onPhoto: true },
        ],
        rules: [],
      };
    },
  },
};

export function getTemplatesForSpread(format, isCover) {
  return Object.values(TEMPLATES).filter((t) => t.format === format && Boolean(t.isCover) === Boolean(isCover));
}

export function getPanelBoxes(format, isCover, W, H) {
  if (format === 'triptych') {
    const pw = W / 3;
    return [
      { index: 0, label: 'Створка 1', x: 0, y: 0, w: pw, h: H },
      { index: 1, label: 'Створка 2', x: pw, y: 0, w: pw, h: H },
      { index: 2, label: 'Створка 3', x: pw * 2, y: 0, w: pw, h: H },
    ];
  }
  if (isCover) {
    return [{ index: 0, label: 'Титульная стр.', x: 0, y: 0, w: W, h: H }];
  }
  const half = W / 2;
  return [
    { index: 0, label: 'Левая стр.', x: 0, y: 0, w: half, h: H },
    { index: 1, label: 'Правая стр.', x: half, y: 0, w: half, h: H },
  ];
}

// Unified spread layout resolver (supports BOTH whole-spread templates & modular per-page 1..6 collages!)
export function resolveSpreadLayout(format, spread, W, H, opts) {
  if (spread && Array.isArray(spread.panelLayouts) && spread.panelLayouts.length > 0) {
    const boxes = getPanelBoxes(format, spread.isCover, W, H);
    const slots = [];
    boxes.forEach((box, idx) => {
      const pageLayoutId = spread.panelLayouts[idx] || '1-framed';
      const pTpl = PAGE_LAYOUTS[pageLayoutId] || PAGE_LAYOUTS['1-framed'];
      const panelSlots = pTpl.compute(box, opts);
      panelSlots.forEach((s) => {
        slots.push({
          ...s,
          id: `p${idx}_${s.localId}`,
          panelIndex: idx,
          area: s.w * s.h,
        });
      });
    });
    return {
      slots,
      texts: [],
      rules: [],
      barcode: null,
      scrimTop: false,
      scrimBottom: false,
    };
  }

  const tpl = TEMPLATES[spread.templateId];
  const base = tpl.compute(W, H, opts);
  const slots = (base.slots || []).map((s) => ({ ...s, area: s.w * s.h }));
  if (spread.hideCoverText) {
    return {
      slots,
      texts: [],
      rules: [],
      barcode: null,
      scrimTop: false,
      scrimBottom: false,
    };
  }
  return { ...base, slots };
}
