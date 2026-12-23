// ============================================================================
// Central Studio State Store (with Undo/Redo History & Classic Page Actions)
// ============================================================================

import { DEMO_PHOTOS, FORMAT_SPECS, TEMPLATES, THEMES, getPanelBoxes, resolveSpreadLayout } from './presets.js';
import { buildDefaultTexts, generateSpreadsForFormat } from './autoLayout.js';

const listeners = new Set();
const MAX_HISTORY = 40;
const undoStack = [];
const redoStack = [];

export const state = {
  photos: [...DEMO_PHOTOS],
  trayLayout: 'grid', // 'grid' (2 col uncropped) | 'large' (1 col full-width uncropped)
  trayFilter: 'all', // 'all' | 'unused'

  format: 'triptych',
  variantId: FORMAT_SPECS.triptych.variants[0].id,
  viewMode: '2d',
  stageZoom: 1,
  showGuides: true,
  foldAngle: 138,
  orbitX: -8,
  orbitY: 14,

  themeId: FORMAT_SPECS.triptych.defaultTheme,
  fontPairId: FORMAT_SPECS.triptych.defaultFont,
  padding: 24,
  gap: 14,
  radius: 0,
  hairline: false,
  matBorder: false,
  glossEffect: true,

  spreads: [],
  activeSpreadIndex: 0,
  activePanelIndex: 0,
  pageCountFilter: 'all',
  selectedSlotId: null,
  swapPendingSlotId: null,
  shuffleSeed: 0,
};

state.spreads = generateSpreadsForFormat(state.format, state.photos, 0);

function createSnapshot() {
  return JSON.stringify({
    format: state.format,
    variantId: state.variantId,
    themeId: state.themeId,
    fontPairId: state.fontPairId,
    padding: state.padding,
    gap: state.gap,
    radius: state.radius,
    hairline: state.hairline,
    matBorder: state.matBorder,
    glossEffect: state.glossEffect,
    spreads: state.spreads,
    activeSpreadIndex: state.activeSpreadIndex,
    activePanelIndex: state.activePanelIndex,
  });
}

function restoreSnapshot(jsonStr) {
  const snap = JSON.parse(jsonStr);
  state.format = snap.format;
  state.variantId = snap.variantId;
  state.themeId = snap.themeId;
  state.fontPairId = snap.fontPairId;
  state.padding = snap.padding;
  state.gap = snap.gap;
  state.radius = snap.radius;
  state.hairline = snap.hairline;
  state.matBorder = snap.matBorder;
  state.glossEffect = snap.glossEffect;
  state.spreads = snap.spreads;
  state.activeSpreadIndex = Math.min(snap.activeSpreadIndex, Math.max(0, state.spreads.length - 1));
  state.activePanelIndex = snap.activePanelIndex || 0;
  state.selectedSlotId = null;
  state.swapPendingSlotId = null;
}

export function pushHistory() {
  undoStack.push(createSnapshot());
  if (undoStack.length > MAX_HISTORY) undoStack.shift();
  redoStack.length = 0;
}

export function canUndo() {
  return undoStack.length > 0;
}

export function canRedo() {
  return redoStack.length > 0;
}

export function undo() {
  if (!undoStack.length) return false;
  redoStack.push(createSnapshot());
  restoreSnapshot(undoStack.pop());
  notify('undo');
  return true;
}

export function redo() {
  if (!redoStack.length) return false;
  undoStack.push(createSnapshot());
  restoreSnapshot(redoStack.pop());
  notify('redo');
  return true;
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function notify(reason = 'update') {
  listeners.forEach((fn) => fn(state, reason));
}

export function getActiveSpread() {
  return state.spreads[state.activeSpreadIndex] || state.spreads[0];
}

export function getActiveVariant() {
  const spec = FORMAT_SPECS[state.format];
  return spec.variants.find((v) => v.id === state.variantId) || spec.variants[0];
}

export function getActiveTheme() {
  return THEMES.find((t) => t.id === state.themeId) || THEMES[0];
}

export function getSpreadDimensions(spread) {
  const variant = getActiveVariant();
  if (spread && spread.isCover) {
    return { width: variant.coverW, height: variant.coverH };
  }
  return { width: variant.sheetW, height: variant.sheetH };
}

export function getPhotoById(id) {
  return state.photos.find((p) => p.id === id) || null;
}

export function setFormat(format) {
  if (!FORMAT_SPECS[format] || state.format === format) return;
  pushHistory();
  const spec = FORMAT_SPECS[format];
  state.format = format;
  state.variantId = spec.variants[0].id;
  state.themeId = spec.defaultTheme;
  state.fontPairId = spec.defaultFont;
  state.selectedSlotId = null;
  state.swapPendingSlotId = null;
  state.activeSpreadIndex = 0;
  state.activePanelIndex = 0;
  state.spreads = generateSpreadsForFormat(format, state.photos, state.shuffleSeed);
  notify('format');
}

export function rebuildAutoLayout() {
  pushHistory();
  state.shuffleSeed += 1;
  state.selectedSlotId = null;
  state.swapPendingSlotId = null;
  state.activePanelIndex = 0;
  state.spreads = generateSpreadsForFormat(state.format, state.photos, state.shuffleSeed);
  state.activeSpreadIndex = 0;
  notify('layout');
}

export function addPhotos(newPhotos) {
  pushHistory();
  const hadOnlyDemo = state.photos.length > 0 && state.photos.every((p) => p.id.startsWith('demo-'));
  if (hadOnlyDemo && newPhotos.length > 0) {
    state.photos = [...newPhotos];
    state.spreads = generateSpreadsForFormat(state.format, state.photos, 0);
    state.activeSpreadIndex = 0;
    state.activePanelIndex = 0;
    state.selectedSlotId = null;
  } else {
    state.photos = [...state.photos, ...newPhotos];
    if (state.spreads.length === 0) {
      state.spreads = generateSpreadsForFormat(state.format, state.photos, 0);
    }
  }
  notify('photos');
}

export function loadDemoPhotos() {
  pushHistory();
  state.photos = [...DEMO_PHOTOS];
  state.shuffleSeed = 0;
  state.spreads = generateSpreadsForFormat(state.format, state.photos, 0);
  state.activeSpreadIndex = 0;
  state.activePanelIndex = 0;
  state.selectedSlotId = null;
  state.swapPendingSlotId = null;
  notify('photos');
}

export function clearPhotos() {
  pushHistory();
  state.photos = [];
  state.spreads.forEach((sp) => {
    Object.values(sp.slots).forEach((s) => {
      s.photoId = null;
    });
  });
  state.selectedSlotId = null;
  state.swapPendingSlotId = null;
  notify('photos');
}

export function removePhoto(photoId) {
  pushHistory();
  state.photos = state.photos.filter((p) => p.id !== photoId);
  state.spreads.forEach((sp) => {
    Object.values(sp.slots).forEach((s) => {
      if (s.photoId === photoId) s.photoId = null;
    });
  });
  notify('photos');
}

export function assignPhotoToSlot(spreadIndex, slotId, photoId) {
  const spread = state.spreads[spreadIndex];
  if (!spread) return;
  pushHistory();
  const photo = getPhotoById(photoId);
  if (!spread.slots[slotId]) {
    spread.slots[slotId] = {
      photoId,
      zoom: 1,
      panX: 0,
      panY: 0,
      rotation: 0,
      flipH: false,
      brightness: 100,
      contrast: 100,
      filter: 'none',
      caption: photo?.caption || '',
    };
  } else {
    spread.slots[slotId].photoId = photoId;
    spread.slots[slotId].zoom = 1;
    spread.slots[slotId].panX = 0;
    spread.slots[slotId].panY = 0;
    spread.slots[slotId].rotation = 0;
    spread.slots[slotId].flipH = false;
    if (photo?.caption) spread.slots[slotId].caption = photo.caption;
  }
  state.selectedSlotId = slotId;
  state.swapPendingSlotId = null;
  notify('slot');
}

export function swapSlots(spreadIndex, fromSlotId, toSlotId) {
  const spread = state.spreads[spreadIndex];
  if (!spread || fromSlotId === toSlotId) return;
  pushHistory();
  const blank = {
    photoId: null,
    zoom: 1,
    panX: 0,
    panY: 0,
    rotation: 0,
    flipH: false,
    brightness: 100,
    contrast: 100,
    filter: 'none',
    caption: '',
  };
  const a = spread.slots[fromSlotId] || blank;
  const b = spread.slots[toSlotId] || blank;
  spread.slots[fromSlotId] = { ...b };
  spread.slots[toSlotId] = { ...a };
  state.selectedSlotId = toSlotId;
  state.swapPendingSlotId = null;
  notify('slot');
}

export function makeSlotHero(spreadIndex, slotId) {
  const spread = state.spreads[spreadIndex];
  if (!spread) return;
  const { width, height } = getSpreadDimensions(spread);
  const layout = resolveSpreadLayout(state.format, spread, width, height, {
    padding: state.padding,
    gap: state.gap,
  });
  const currentDef = layout.slots.find((s) => s.id === slotId);
  if (!currentDef) return;
  const samePanel = layout.slots.filter((s) =>
    currentDef.panelIndex !== undefined ? s.panelIndex === currentDef.panelIndex : true
  );
  const largest = [...samePanel].sort((a, b) => b.area - a.area)[0];
  if (largest && largest.id !== slotId) {
    swapSlots(spreadIndex, slotId, largest.id);
  }
}

export function changeSpreadTemplate(spreadIndex, templateId) {
  const spread = state.spreads[spreadIndex];
  const tpl = TEMPLATES[templateId];
  if (!spread || !tpl) return;
  pushHistory();

  const oldSlots = Object.values(spread.slots).filter((s) => s.photoId);
  spread.panelLayouts = null;
  spread.templateId = templateId;

  const { width, height } = getSpreadDimensions(spread);
  const layout = resolveSpreadLayout(state.format, spread, width, height, {
    padding: state.padding,
    gap: state.gap,
  });

  const nextSlots = {};
  layout.slots.forEach((slotDef, idx) => {
    if (spread.slots[slotDef.id] && spread.slots[slotDef.id].photoId) {
      nextSlots[slotDef.id] = spread.slots[slotDef.id];
    } else if (oldSlots[idx]) {
      nextSlots[slotDef.id] = { ...oldSlots[idx] };
    } else {
      const fallbackPhoto = state.photos[idx % Math.max(1, state.photos.length)];
      nextSlots[slotDef.id] = {
        photoId: fallbackPhoto ? fallbackPhoto.id : null,
        zoom: 1,
        panX: 0,
        panY: 0,
        rotation: 0,
        flipH: false,
        brightness: 100,
        contrast: 100,
        filter: 'none',
        caption: fallbackPhoto?.caption || slotDef.label,
      };
    }
  });

  spread.slots = nextSlots;
  const defaults = buildDefaultTexts(state.format, spread.isCover, spreadIndex + 1);
  spread.texts = { ...defaults, ...spread.texts };
  state.selectedSlotId = null;
  state.swapPendingSlotId = null;
  notify('template');
}

export function setPanelLayout(spreadIndex, panelIndex, pageLayoutId) {
  const spread = state.spreads[spreadIndex];
  if (!spread) return;
  pushHistory();
  const { width, height } = getSpreadDimensions(spread);
  const boxes = getPanelBoxes(state.format, spread.isCover, width, height);

  const prevLayout = resolveSpreadLayout(state.format, spread, width, height, {
    padding: state.padding,
    gap: state.gap,
  });

  const photosByPanel = boxes.map(() => []);
  prevLayout.slots.forEach((sDef) => {
    const sData = spread.slots[sDef.id];
    if (!sData || !sData.photoId) return;
    const centerX = sDef.x + sDef.w / 2;
    let pIdx = boxes.findIndex((b) => centerX >= b.x && centerX <= b.x + b.w);
    if (pIdx < 0) pIdx = 0;
    photosByPanel[pIdx].push({ ...sData });
  });

  if (!Array.isArray(spread.panelLayouts) || spread.panelLayouts.length !== boxes.length) {
    const tplDefaults = TEMPLATES[spread.templateId]?.defaultPanels || [];
    spread.panelLayouts = boxes.map((_, i) => tplDefaults[i] || '1-framed');
  }
  spread.panelLayouts[panelIndex] = pageLayoutId;

  const nextLayout = resolveSpreadLayout(state.format, spread, width, height, {
    padding: state.padding,
    gap: state.gap,
  });

  const allExisting = photosByPanel.flat();
  const nextSlots = {};
  const perPanelCursor = boxes.map(() => 0);

  nextLayout.slots.forEach((sDef, globalIdx) => {
    const pIdx = sDef.panelIndex ?? 0;
    const localIdx = perPanelCursor[pIdx];
    perPanelCursor[pIdx] += 1;

    const panelSaved = photosByPanel[pIdx][localIdx];
    if (panelSaved) {
      nextSlots[sDef.id] = panelSaved;
    } else {
      const usedNow = new Set(Object.values(nextSlots).map((x) => x.photoId).filter(Boolean));
      const fresh =
        state.photos.find((p) => !usedNow.has(p.id)) ||
        allExisting[globalIdx % Math.max(1, allExisting.length)] ||
        null;
      const photoObj = fresh && fresh.photoId ? getPhotoById(fresh.photoId) : fresh;
      nextSlots[sDef.id] = {
        photoId: photoObj ? photoObj.id : null,
        zoom: 1,
        panX: 0,
        panY: 0,
        rotation: 0,
        flipH: false,
        brightness: 100,
        contrast: 100,
        filter: 'none',
        caption: photoObj?.caption || sDef.label,
      };
    }
  });

  spread.slots = nextSlots;
  state.selectedSlotId = null;
  state.swapPendingSlotId = null;
  notify('template');
}

export function addNewSpread() {
  pushHistory();
  const idx = state.spreads.length;
  const candidates = Object.values(TEMPLATES).filter((t) => t.format === state.format && !t.isCover);
  const tpl = candidates[idx % candidates.length] || candidates[0];
  if (!tpl) return;
  const { width, height } = getSpreadDimensions({ isCover: false });
  const layout = resolveSpreadLayout(state.format, { templateId: tpl.id, isCover: false }, width, height, {
    padding: state.padding,
    gap: state.gap,
  });
  const slots = {};
  layout.slots.forEach((slotDef, sIdx) => {
    const photo = state.photos[(idx * 2 + sIdx) % Math.max(1, state.photos.length)] || null;
    slots[slotDef.id] = {
      photoId: photo ? photo.id : null,
      zoom: 1,
      panX: 0,
      panY: 0,
      rotation: 0,
      flipH: false,
      brightness: 100,
      contrast: 100,
      filter: 'none',
      caption: photo?.caption || slotDef.label,
    };
  });

  state.spreads.push({
    id: `spread-custom-${Date.now()}`,
    title: `Разворот ${idx}`,
    isCover: false,
    templateId: tpl.id,
    panelLayouts: null,
    hideCoverText: false,
    slots,
    texts: buildDefaultTexts(state.format, false, idx + 1),
  });
  state.activeSpreadIndex = state.spreads.length - 1;
  state.activePanelIndex = 0;
  state.selectedSlotId = null;
  notify('spreads');
}

export function duplicateSpread(spreadIndex) {
  const src = state.spreads[spreadIndex];
  if (!src || src.isCover) return;
  pushHistory();
  const clone = JSON.parse(JSON.stringify(src));
  clone.id = `spread-dup-${Date.now()}`;
  clone.title = `${src.title} (копия)`;
  state.spreads.splice(spreadIndex + 1, 0, clone);
  state.activeSpreadIndex = spreadIndex + 1;
  state.selectedSlotId = null;
  notify('spreads');
}

export function deleteSpread(spreadIndex) {
  const sp = state.spreads[spreadIndex];
  if (!sp || sp.isCover || state.spreads.length <= 2) return;
  pushHistory();
  state.spreads.splice(spreadIndex, 1);
  state.activeSpreadIndex = Math.max(0, Math.min(spreadIndex, state.spreads.length - 1));
  state.selectedSlotId = null;
  notify('spreads');
}

export function moveSpread(spreadIndex, delta) {
  const target = spreadIndex + delta;
  if (spreadIndex < 0 || target < 0 || target >= state.spreads.length) return;
  if (state.spreads[spreadIndex].isCover || state.spreads[target].isCover) return;
  pushHistory();
  const [item] = state.spreads.splice(spreadIndex, 1);
  state.spreads.splice(target, 0, item);
  state.activeSpreadIndex = target;
  state.selectedSlotId = null;
  notify('spreads');
}
