// ============================================================================
// ATELIER FOLIO — Classic Studio Controller
// ============================================================================

import { getPhotoOrient } from './autoLayout.js';
import { exportAlbumPDF, exportSpreadPNG } from './exporter.js';
import {
  FONT_PAIRS,
  FORMAT_SPECS,
  PAGE_LAYOUTS,
  TEMPLATES,
  THEMES,
  getPanelBoxes,
  getTemplatesForSpread,
  resolveSpreadLayout,
} from './presets.js';
import { renderSheetDOM } from './renderer2d.js';
import { render3DStage, update3DFoldAngleLive } from './renderer3d.js';
import {
  addNewSpread,
  addPhotos,
  assignPhotoToSlot,
  canRedo,
  canUndo,
  changeSpreadTemplate,
  clearPhotos,
  deleteSpread,
  duplicateSpread,
  getActiveSpread,
  getActiveVariant,
  getPhotoById,
  getSpreadDimensions,
  loadDemoPhotos,
  makeSlotHero,
  moveSpread,
  notify,
  pushHistory,
  rebuildAutoLayout,
  redo,
  removePhoto,
  setFormat,
  setPanelLayout,
  state,
  subscribe,
  undo,
} from './state.js';

const els = {
  formatPills: document.querySelectorAll('.format-pill'),
  viewBtns: document.querySelectorAll('.view-btn'),
  btnUndo: document.getElementById('btn-undo'),
  btnRedo: document.getElementById('btn-redo'),
  btnAutoArrange: document.getElementById('btn-auto-arrange'),
  btnExportPng: document.getElementById('btn-export-png'),
  btnExportPdf: document.getElementById('btn-export-pdf'),

  btnTrayGrid: document.getElementById('btn-tray-grid'),
  btnTrayLarge: document.getElementById('btn-tray-large'),
  trayFilterBtns: document.querySelectorAll('[data-tray-filter]'),
  btnUploadInline: document.getElementById('btn-upload-inline'),
  dropzone: document.getElementById('dropzone'),
  fileInput: document.getElementById('file-input'),
  btnLoadDemo: document.getElementById('btn-load-demo'),
  btnClearPhotos: document.getElementById('btn-clear-photos'),
  btnMobileCloseGallery: document.getElementById('btn-mobile-close-gallery'),
  btnMobileCloseInsp: document.getElementById('btn-mobile-close-insp'),
  panelLeft: document.getElementById('panel-left'),
  panelRight: document.getElementById('panel-right'),
  mobileDockBtns: document.querySelectorAll('.mob-dock-btn'),
  photoCounter: document.getElementById('photo-counter'),
  photoTray: document.getElementById('photo-tray'),

  spreadTabs: document.getElementById('spread-tabs'),
  toggleGuides: document.getElementById('toggle-guides'),
  btnZoomOut: document.getElementById('btn-stage-zoom-out'),
  btnZoomIn: document.getElementById('btn-stage-zoom-in'),
  zoomLabel: document.getElementById('stage-zoom-label'),
  stageViewport: document.getElementById('stage-viewport'),
  stageWrapper: document.getElementById('stage-canvas-wrapper'),

  swapBanner: document.getElementById('swap-banner'),
  btnCancelSwap: document.getElementById('btn-cancel-swap'),
  floatingBar: document.getElementById('slot-floating-bar'),
  fltZoomOut: document.getElementById('flt-zoom-out'),
  fltZoomVal: document.getElementById('flt-zoom-val'),
  fltZoomIn: document.getElementById('flt-zoom-in'),
  fltRotate: document.getElementById('flt-rotate'),
  fltFlip: document.getElementById('flt-flip'),
  fltSwap: document.getElementById('flt-swap'),
  fltHero: document.getElementById('flt-hero'),
  fltReset: document.getElementById('flt-reset'),
  fltClear: document.getElementById('flt-clear'),

  formatBadge: document.getElementById('stage-format-badge'),
  controls3d: document.getElementById('controls-3d'),
  sliderFoldAngle: document.getElementById('slider-fold-angle'),
  foldAngleVal: document.getElementById('fold-angle-val'),
  anglePresetBtns: document.querySelectorAll('.angle-presets .chip-btn'),
  btnPrevSpread: document.getElementById('btn-prev-spread'),
  btnNextSpread: document.getElementById('btn-next-spread'),
  spreadIndexLabel: document.getElementById('spread-index-label'),
  pageManageBtns: document.getElementById('page-manage-btns'),
  btnMoveLeft: document.getElementById('btn-move-left'),
  btnMoveRight: document.getElementById('btn-move-right'),
  btnDupSpread: document.getElementById('btn-dup-spread'),
  btnDelSpread: document.getElementById('btn-del-spread'),
  btnAddSpread: document.getElementById('btn-add-spread'),

  inspTabs: document.querySelectorAll('.insp-tab'),
  inspPanes: document.querySelectorAll('.insp-pane'),
  coverOptionsSection: document.getElementById('cover-options-section'),
  checkHideCoverText: document.getElementById('check-hide-cover-text'),
  panelSelectorTabs: document.getElementById('panel-selector-tabs'),
  pageCountPills: document.querySelectorAll('#page-count-pills .count-pill'),
  pageCollageGrid: document.getElementById('page-collage-grid'),
  templateGrid: document.getElementById('layout-template-grid'),
  themeGrid: document.getElementById('theme-grid'),
  selectFontPair: document.getElementById('select-font-pair'),
  sizeVariantGroup: document.getElementById('size-variant-group'),
  rangePadding: document.getElementById('range-padding'),
  rangeGap: document.getElementById('range-gap'),
  rangeRadius: document.getElementById('range-radius'),
  valPadding: document.getElementById('val-padding'),
  valGap: document.getElementById('val-gap'),
  valRadius: document.getElementById('val-radius'),
  checkHairline: document.getElementById('check-hairline'),
  checkMat: document.getElementById('check-mat'),
  checkGloss: document.getElementById('check-gloss'),

  textFieldsContainer: document.getElementById('text-fields-container'),

  slotEmptyNotice: document.getElementById('slot-empty-notice'),
  slotEditorControls: document.getElementById('slot-editor-controls'),
  slotBadge: document.getElementById('slot-badge'),
  btnSlotHero: document.getElementById('btn-slot-hero'),
  btnSlotReset: document.getElementById('btn-slot-reset'),
  btnSlotClear: document.getElementById('btn-slot-clear'),
  btnSlotRotLeft: document.getElementById('btn-slot-rot-left'),
  btnSlotRotRight: document.getElementById('btn-slot-rot-right'),
  btnSlotFlip: document.getElementById('btn-slot-flip'),
  btnSlotCenter: document.getElementById('btn-slot-center'),
  rangeSlotZoom: document.getElementById('range-slot-zoom'),
  rangeSlotPanX: document.getElementById('range-slot-panx'),
  rangeSlotPanY: document.getElementById('range-slot-pany'),
  valSlotZoom: document.getElementById('val-slot-zoom'),
  valSlotPanX: document.getElementById('val-slot-panx'),
  valSlotPanY: document.getElementById('val-slot-pany'),
  rangeSlotBright: document.getElementById('range-slot-bright'),
  rangeSlotContrast: document.getElementById('range-slot-contrast'),
  valSlotBright: document.getElementById('val-slot-bright'),
  valSlotContrast: document.getElementById('val-slot-contrast'),
  slotFilterBtns: document.querySelectorAll('#slot-filter-grid .filter-chip'),
  inputSlotCaption: document.getElementById('input-slot-caption'),

  lightbox: document.getElementById('photo-lightbox'),
  lightboxTitle: document.getElementById('lightbox-title'),
  lightboxImg: document.getElementById('lightbox-img'),
  btnLightboxInsert: document.getElementById('btn-lightbox-insert'),
  btnLightboxClose: document.getElementById('btn-lightbox-close'),

  toast: document.getElementById('toast'),
};

let toastTimer = null;
let lightboxPhotoId = null;
let mobilePane = 'none'; // 'none' | 'gallery' | 'layout' | 'style' | 'slot' | 'text'

function isMobileLayout() {
  return window.innerWidth <= 920;
}

function setMobilePane(pane) {
  mobilePane = pane;
  els.panelLeft.classList.toggle('mobile-open', pane === 'gallery');
  const isInsp = pane === 'layout' || pane === 'style' || pane === 'slot' || pane === 'text';
  els.panelRight.classList.toggle('mobile-open', isInsp);
  if (isInsp) {
    switchInspectorTab(pane);
  }
  els.mobileDockBtns.forEach((b) => {
    const target = b.dataset.mobilePane;
    const isActive =
      target === pane || (target === 'slot' && pane === 'text');
    b.classList.toggle('active', isActive);
  });
  requestAnimationFrame(() => renderStage());
}

function showToast(msg, duration = 2400) {
  els.toast.textContent = msg;
  els.toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.add('hidden'), duration);
}

function orientShortLabel(photo) {
  const o = getPhotoOrient(photo);
  if (o === 'portrait') return '3:4';
  if (o === 'landscape') return '16:9';
  return '1:1';
}

function countPhotoUsage(photoId) {
  let count = 0;
  state.spreads.forEach((sp) => {
    Object.values(sp.slots).forEach((s) => {
      if (s.photoId === photoId) count += 1;
    });
  });
  return count;
}

function openLightbox(photo) {
  lightboxPhotoId = photo.id;
  els.lightboxTitle.textContent = `${photo.name} (${photo.width}×${photo.height})`;
  els.lightboxImg.src = photo.src;
  els.lightboxImg.alt = photo.name;
  els.lightbox.classList.remove('hidden');
}

function closeLightbox() {
  lightboxPhotoId = null;
  els.lightbox.classList.add('hidden');
}

// ============================================================================
// Upload & File Reading
// ============================================================================

async function handleFiles(fileList) {
  const files = Array.from(fileList || []).filter((f) => f.type.startsWith('image/'));
  if (!files.length) {
    showToast('Выберите изображения (JPG, PNG, WEBP)');
    return;
  }
  showToast(`Загружаем ${files.length} фото...`);
  const loaded = await Promise.all(
    files.map(
      (file, idx) =>
        new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () => {
            const img = new Image();
            img.onload = () => {
              resolve({
                id: `user-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
                name: file.name,
                src: reader.result,
                width: img.naturalWidth,
                height: img.naturalHeight,
                caption: file.name.replace(/\.[^/.]+$/, '').slice(0, 28),
              });
            };
            img.onerror = () => resolve(null);
            img.src = reader.result;
          };
          reader.readAsDataURL(file);
        })
    )
  );
  const valid = loaded.filter(Boolean);
  if (valid.length) {
    addPhotos(valid);
    showToast(`Добавлено ${valid.length} фото — макет обновлён`);
  }
}

// ============================================================================
// Left Gallery (Uncropped Full-Frame View)
// ============================================================================

function renderPhotoTray() {
  const unusedCount = state.photos.filter((p) => countPhotoUsage(p.id) === 0).length;
  els.photoCounter.textContent = `${state.photos.length} фото · ${unusedCount} своб.`;

  els.btnTrayGrid.classList.toggle('active', state.trayLayout === 'grid');
  els.btnTrayLarge.classList.toggle('active', state.trayLayout === 'large');
  els.photoTray.classList.toggle('mode-large', state.trayLayout === 'large');

  els.trayFilterBtns.forEach((b) => {
    b.classList.toggle('active', b.dataset.trayFilter === state.trayFilter);
  });

  els.photoTray.innerHTML = '';

  const visiblePhotos =
    state.trayFilter === 'unused'
      ? state.photos.filter((p) => countPhotoUsage(p.id) === 0)
      : state.photos;

  if (visiblePhotos.length === 0) {
    const empty = document.createElement('div');
    empty.style.cssText = 'grid-column:1/-1;text-align:center;padding:24px 8px;color:#726e66;font-size:11.5px;';
    empty.textContent =
      state.photos.length === 0
        ? 'Загрузите фото или нажмите «Демо-съёмка».'
        : 'Все загруженные фото уже размещены в макете.';
    els.photoTray.appendChild(empty);
    return;
  }

  visiblePhotos.forEach((photo) => {
    const card = document.createElement('div');
    card.className = 'tray-card';
    card.draggable = true;
    card.title = `${photo.name} (${photo.width}×${photo.height}) — перетащите на слот или кликните`;

    const thumbFrame = document.createElement('div');
    thumbFrame.className = 'tray-thumb-frame';
    const img = document.createElement('img');
    img.src = photo.src;
    img.alt = photo.name;
    thumbFrame.appendChild(img);
    card.appendChild(thumbFrame);

    const footer = document.createElement('div');
    footer.className = 'tray-card-footer';

    const metaLeft = document.createElement('div');
    metaLeft.className = 'tray-meta-left';
    const orientTag = document.createElement('span');
    orientTag.className = 'tray-orient-tag';
    orientTag.textContent = orientShortLabel(photo);
    metaLeft.appendChild(orientTag);

    const used = countPhotoUsage(photo.id);
    if (used > 0) {
      const usedPill = document.createElement('span');
      usedPill.className = 'tray-used-pill';
      usedPill.title = `Использовано в макете: ${used}`;
      usedPill.textContent = `✓${used}`;
      metaLeft.appendChild(usedPill);
    }

    const actions = document.createElement('div');
    actions.className = 'tray-card-actions';

    const zoomBtn = document.createElement('button');
    zoomBtn.className = 'tray-mini-btn';
    zoomBtn.title = 'Просмотреть полностью';
    zoomBtn.textContent = '🔍';
    zoomBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openLightbox(photo);
    });

    const delBtn = document.createElement('button');
    delBtn.className = 'tray-mini-btn del';
    delBtn.title = 'Удалить фото';
    delBtn.textContent = '×';
    delBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      removePhoto(photo.id);
    });

    actions.appendChild(zoomBtn);
    actions.appendChild(delBtn);

    footer.appendChild(metaLeft);
    footer.appendChild(actions);
    card.appendChild(footer);

    card.addEventListener('dragstart', (e) => {
      card.classList.add('dragging');
      e.dataTransfer.setData('text/photo-id', photo.id);
      e.dataTransfer.effectAllowed = 'copy';
    });
    card.addEventListener('dragend', () => card.classList.remove('dragging'));

    card.addEventListener('dblclick', () => openLightbox(photo));

    card.addEventListener('click', () => {
      const spread = getActiveSpread();
      if (!spread) return;
      const emptySlot = Object.keys(spread.slots).find((id) => !spread.slots[id]?.photoId);
      const targetSlot = state.selectedSlotId || emptySlot || Object.keys(spread.slots)[0];
      if (targetSlot) {
        assignPhotoToSlot(state.activeSpreadIndex, targetSlot, photo.id);
        showToast('Фото вставлено в кадр');
      }
    });

    els.photoTray.appendChild(card);
  });
}

// ============================================================================
// Topbar, Tabs & Page Controls
// ============================================================================

function renderTopAndTabs() {
  els.formatPills.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.format === state.format);
  });

  els.viewBtns.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === state.viewMode);
  });

  els.btnUndo.disabled = !canUndo();
  els.btnRedo.disabled = !canRedo();

  els.spreadTabs.innerHTML = '';
  state.spreads.forEach((sp, idx) => {
    const tab = document.createElement('button');
    tab.className = `spread-tab ${idx === state.activeSpreadIndex ? 'active' : ''}`;
    tab.textContent = sp.title;
    tab.addEventListener('click', () => {
      state.activeSpreadIndex = idx;
      state.selectedSlotId = null;
      state.swapPendingSlotId = null;
      notify('spread-switch');
    });
    els.spreadTabs.appendChild(tab);
  });

  const spec = FORMAT_SPECS[state.format];
  const variant = getActiveVariant();
  els.formatBadge.textContent = `${spec.shortName} · ${variant.mmLabel}`;
  els.zoomLabel.textContent = `${Math.round(state.stageZoom * 100)}%`;

  els.controls3d.classList.toggle('hidden', state.viewMode !== '3d');
  els.spreadIndexLabel.textContent = `${state.activeSpreadIndex + 1} / ${state.spreads.length}`;
  els.btnPrevSpread.disabled = state.activeSpreadIndex <= 0;
  els.btnNextSpread.disabled = state.activeSpreadIndex >= state.spreads.length - 1;

  const active = getActiveSpread();
  const isMultiSpreadFormat = state.format === 'magazine' || state.format === 'photobook';
  els.pageManageBtns.classList.toggle('hidden', !isMultiSpreadFormat);
  if (isMultiSpreadFormat && active) {
    const canModifyPage = !active.isCover;
    els.btnDupSpread.disabled = !canModifyPage;
    els.btnDelSpread.disabled = !canModifyPage || state.spreads.length <= 2;
    els.btnMoveLeft.disabled = !canModifyPage || state.activeSpreadIndex <= 1;
    els.btnMoveRight.disabled = !canModifyPage || state.activeSpreadIndex >= state.spreads.length - 1;
  }
}

// ============================================================================
// Floating Contextual Slot Toolbar
// ============================================================================

function positionFloatingToolbar() {
  const spread = getActiveSpread();
  if (
    state.viewMode !== '2d' ||
    !spread ||
    !state.selectedSlotId ||
    !spread.slots[state.selectedSlotId]
  ) {
    els.floatingBar.classList.add('hidden');
    return;
  }

  const slotEl = els.stageWrapper.querySelector(`.photo-slot[data-slot-id="${state.selectedSlotId}"]`);
  if (!slotEl) {
    els.floatingBar.classList.add('hidden');
    return;
  }

  const slotState = spread.slots[state.selectedSlotId];
  const hasPhoto = Boolean(slotState.photoId);
  els.fltZoomOut.disabled = !hasPhoto;
  els.fltZoomIn.disabled = !hasPhoto;
  els.fltRotate.disabled = !hasPhoto;
  els.fltFlip.disabled = !hasPhoto;
  els.fltReset.disabled = !hasPhoto;
  els.fltClear.disabled = !hasPhoto;
  els.fltZoomVal.textContent = `${Math.round((slotState.zoom || 1) * 100)}%`;

  // Show ★ Главный only if there is a larger slot on the same page
  const { width: W, height: H } = getSpreadDimensions(spread);
  const layout = resolveSpreadLayout(state.format, spread, W, H, { padding: state.padding, gap: state.gap });
  const slotDef = layout.slots.find((s) => s.id === state.selectedSlotId);
  const samePanel = layout.slots.filter((s) =>
    slotDef && slotDef.panelIndex !== undefined ? s.panelIndex === slotDef.panelIndex : true
  );
  const largest = [...samePanel].sort((a, b) => b.area - a.area)[0];
  els.fltHero.classList.toggle('hidden', !hasPhoto || !largest || largest.id === state.selectedSlotId);

  els.floatingBar.classList.remove('hidden');
  els.floatingBar.style.left = '8px';
  els.floatingBar.style.top = '8px';

  const vpRect = els.stageViewport.getBoundingClientRect();
  const sRect = slotEl.getBoundingClientRect();
  const barRect = els.floatingBar.getBoundingClientRect();
  const maxBarW = Math.max(200, vpRect.width - 16);
  const barW = Math.min(barRect.width || els.floatingBar.offsetWidth || 320, maxBarW);
  const barH = barRect.height || els.floatingBar.offsetHeight || 34;

  let left = sRect.left - vpRect.left + els.stageViewport.scrollLeft + sRect.width / 2 - barW / 2;
  left = Math.max(8, Math.min(vpRect.width - barW - 8, left));

  let top = sRect.top - vpRect.top + els.stageViewport.scrollTop - barH - 8;
  if (top < 8) {
    top = sRect.bottom - vpRect.top + els.stageViewport.scrollTop + 8;
    if (top + barH > vpRect.height - 8) {
      top = 8;
    }
  }

  els.floatingBar.style.left = `${Math.round(left)}px`;
  els.floatingBar.style.top = `${Math.round(top)}px`;
}

// ============================================================================
// Stage Rendering (2D, 3D, All Pages)
// ============================================================================

function renderStage() {
  const spread = getActiveSpread();
  if (!spread) return;
  els.stageViewport.classList.toggle('is-grid-mode', state.viewMode === 'grid');
  els.stageViewport.classList.toggle('is-3d-mode', state.viewMode === '3d');
  els.swapBanner.classList.toggle('hidden', !state.swapPendingSlotId || state.viewMode !== '2d');

  const vpRect = els.stageViewport.getBoundingClientRect();
  const vpW = vpRect.width || 800;
  const vpH = vpRect.height || 560;

  els.stageWrapper.innerHTML = '';
  els.stageWrapper.style.transform = 'none';
  const oldHint = els.stageViewport.querySelector('.scene-3d-hint');
  if (oldHint) oldHint.remove();

  if (state.viewMode === 'grid') {
    els.floatingBar.classList.add('hidden');
    const grid = document.createElement('div');
    grid.className = 'overview-grid';
    state.spreads.forEach((sp, idx) => {
      const item = document.createElement('div');
      item.className = `overview-item ${idx === state.activeSpreadIndex ? 'active' : ''}`;
      const tplLabel = Array.isArray(sp.panelLayouts)
        ? 'Свой коллаж страниц'
        : TEMPLATES[sp.templateId]?.name || '';
      item.innerHTML = `<div class="overview-item-head"><strong>${sp.title}</strong><span>${tplLabel}</span></div>`;
      const thumbBox = document.createElement('div');
      thumbBox.className = 'overview-thumb-box';
      const { width: W, height: H } = getSpreadDimensions(sp);
      const thumbScale = Math.min(255 / W, 185 / H);
      thumbBox.appendChild(renderSheetDOM(sp, { interactive: false, scale: thumbScale, spreadIndex: idx }));
      item.appendChild(thumbBox);
      item.addEventListener('click', () => {
        state.activeSpreadIndex = idx;
        state.viewMode = '2d';
        state.selectedSlotId = null;
        notify('view');
      });
      grid.appendChild(item);
    });
    els.stageWrapper.appendChild(grid);
    return;
  }

  if (state.viewMode === '3d') {
    els.floatingBar.classList.add('hidden');
    const hint = document.createElement('div');
    hint.className = 'scene-3d-hint';
    hint.textContent = 'Перетаскивайте мышью, чтобы вращать в 3D · Ползунок внизу регулирует раскрытие створок';
    els.stageViewport.appendChild(hint);
    const scene = render3DStage(spread, els.stageWrapper, vpW, vpH);
    els.stageWrapper.appendChild(scene);
    return;
  }

  // 2D Mode
  const { width: W, height: H } = getSpreadDimensions(spread);
  const padX = isMobileLayout() ? 28 : 88;
  const padY = isMobileLayout() ? 36 : 86;
  const fitScale = Math.min((vpW - padX) / W, (vpH - padY) / H, 1.05);
  const finalScale = Math.max(0.24, fitScale * state.stageZoom);

  const sheet = renderSheetDOM(spread, {
    interactive: true,
    scale: finalScale,
    spreadIndex: state.activeSpreadIndex,
    onSelectSlot: (slotId) => {
      state.selectedSlotId = slotId;
      const layout = resolveSpreadLayout(state.format, spread, W, H, { padding: state.padding, gap: state.gap });
      const clickedDef = layout.slots.find((s) => s.id === slotId);
      if (clickedDef && clickedDef.panelIndex !== undefined) {
        state.activePanelIndex = clickedDef.panelIndex;
        renderInspectorLayout();
      }
      renderInspectorSlot();
      els.stageWrapper.querySelectorAll('.photo-slot').forEach((el) => {
        el.classList.toggle('selected', el.dataset.slotId === slotId);
      });
      positionFloatingToolbar();
    },
    onSlotZoomWheel: () => {
      renderInspectorSlot();
      positionFloatingToolbar();
    },
    onTextEdited: () => {
      renderInspectorTexts();
    },
  });

  els.stageWrapper.appendChild(sheet);
  requestAnimationFrame(positionFloatingToolbar);
}

// ============================================================================
// Right Inspector (4 Classic Tabs: Макет | Стиль | Фото | Текст)
// ============================================================================

function switchInspectorTab(tabName) {
  els.inspTabs.forEach((t) => t.classList.toggle('active', t.dataset.tab === tabName));
  els.inspPanes.forEach((p) => p.classList.toggle('active', p.id === `tab-${tabName}`));
}

function renderInspectorLayout() {
  const spread = getActiveSpread();
  if (!spread) return;

  // Size Variants
  const spec = FORMAT_SPECS[state.format];
  els.sizeVariantGroup.innerHTML = '';
  spec.variants.forEach((v) => {
    const btn = document.createElement('button');
    btn.className = `seg-btn ${state.variantId === v.id ? 'active' : ''}`;
    btn.textContent = v.label;
    btn.addEventListener('click', () => {
      pushHistory();
      state.variantId = v.id;
      notify('variant');
    });
    els.sizeVariantGroup.appendChild(btn);
  });

  // Cover Options
  els.coverOptionsSection.classList.toggle('hidden', !spread.isCover);
  if (spread.isCover) {
    els.checkHideCoverText.checked = Boolean(spread.hideCoverText);
  }

  // Per-page 1-6 collage constructor
  const { width: W, height: H } = getSpreadDimensions(spread);
  const panelBoxes = getPanelBoxes(state.format, spread.isCover, W, H);
  if (state.activePanelIndex >= panelBoxes.length) {
    state.activePanelIndex = 0;
  }

  els.panelSelectorTabs.innerHTML = '';
  if (panelBoxes.length > 1) {
    els.panelSelectorTabs.classList.remove('hidden');
    panelBoxes.forEach((box, idx) => {
      const btn = document.createElement('button');
      btn.className = `panel-sel-btn ${idx === state.activePanelIndex ? 'active' : ''}`;
      btn.textContent = box.label;
      btn.addEventListener('click', () => {
        state.activePanelIndex = idx;
        renderInspectorLayout();
      });
      els.panelSelectorTabs.appendChild(btn);
    });
  } else {
    els.panelSelectorTabs.classList.add('hidden');
  }

  els.pageCountPills.forEach((pill) => {
    pill.classList.toggle('active', String(state.pageCountFilter) === pill.dataset.count);
  });

  const activePageLayoutId = Array.isArray(spread.panelLayouts)
    ? spread.panelLayouts[state.activePanelIndex]
    : null;

  els.pageCollageGrid.innerHTML = '';
  Object.values(PAGE_LAYOUTS)
    .filter((p) => state.pageCountFilter === 'all' || p.count === Number(state.pageCountFilter))
    .forEach((pTpl) => {
      const card = document.createElement('button');
      card.className = `template-card ${activePageLayoutId === pTpl.id ? 'active' : ''}`;
      const thumbCells = (pTpl.thumb || [])
        .map(
          (c) =>
            `<div class="template-thumb-cell" style="left:${c.x}%;top:${c.y}%;width:${c.w}%;height:${c.h}%;"></div>`
        )
        .join('');
      card.innerHTML = `<div class="template-thumb">${thumbCells}</div><span class="template-name">${pTpl.name}</span>`;
      card.addEventListener('click', () => {
        setPanelLayout(state.activeSpreadIndex, state.activePanelIndex, pTpl.id);
      });
      els.pageCollageGrid.appendChild(card);
    });

  // Whole-spread presets
  const templates = getTemplatesForSpread(state.format, spread.isCover);
  els.templateGrid.innerHTML = '';
  templates.forEach((tpl) => {
    const isActive = !Array.isArray(spread.panelLayouts) && spread.templateId === tpl.id;
    const card = document.createElement('button');
    card.className = `template-card ${isActive ? 'active' : ''}`;
    const thumbCells = (tpl.thumb || [])
      .map(
        (c) =>
          `<div class="template-thumb-cell" style="left:${c.x}%;top:${c.y}%;width:${c.w}%;height:${c.h}%;"></div>`
      )
      .join('');
    card.innerHTML = `<div class="template-thumb">${thumbCells}</div><span class="template-name">${tpl.name}</span>`;
    card.addEventListener('click', () => changeSpreadTemplate(state.activeSpreadIndex, tpl.id));
    els.templateGrid.appendChild(card);
  });
}

function renderInspectorStyle() {
  els.themeGrid.innerHTML = '';
  THEMES.forEach((theme) => {
    const card = document.createElement('button');
    card.className = `theme-card ${state.themeId === theme.id ? 'active' : ''}`;
    card.innerHTML = `
      <div class="theme-swatch" style="background:${theme.bg};">
        <span class="theme-swatch-dot" style="background:${theme.accent};"></span>
      </div>
      <span class="theme-name">${theme.name}</span>
    `;
    card.addEventListener('click', () => {
      pushHistory();
      state.themeId = theme.id;
      notify('theme');
    });
    els.themeGrid.appendChild(card);
  });

  if (els.selectFontPair.options.length === 0) {
    FONT_PAIRS.forEach((fp) => {
      const opt = document.createElement('option');
      opt.value = fp.id;
      opt.textContent = fp.name;
      els.selectFontPair.appendChild(opt);
    });
  }
  els.selectFontPair.value = state.fontPairId;

  els.rangePadding.value = state.padding;
  els.valPadding.textContent = `${state.padding} px`;
  els.rangeGap.value = state.gap;
  els.valGap.textContent = `${state.gap} px`;
  els.rangeRadius.value = state.radius;
  els.valRadius.textContent = `${state.radius} px`;
  els.checkHairline.checked = state.hairline;
  els.checkMat.checked = state.matBorder;
  els.checkGloss.checked = state.glossEffect;
}

function renderInspectorTexts() {
  const spread = getActiveSpread();
  if (!spread) return;
  const { width: W, height: H } = getSpreadDimensions(spread);
  const layout = resolveSpreadLayout(state.format, spread, W, H, { padding: state.padding, gap: state.gap });

  if (els.textFieldsContainer.contains(document.activeElement)) return;
  els.textFieldsContainer.innerHTML = '';

  if (Array.isArray(spread.panelLayouts) || spread.hideCoverText) {
    const info = document.createElement('div');
    info.className = 'empty-notice';
    info.innerHTML = spread.hideCoverText
      ? '<p>На обложке включён режим «Только фото». Выключите его во вкладке «Макет», чтобы вернуть заголовки.</p>'
      : '<p>Выбран режим чистого фотоколлажа по страницам (без текстовых блоков). Выберите готовый шаблон во вкладке «Макет», чтобы редактировать заголовки.</p>';
    els.textFieldsContainer.appendChild(info);
    return;
  }

  if (state.format === 'magazine' && spread.isCover) {
    const presetRow = document.createElement('div');
    presetRow.className = 'insp-section';
    presetRow.innerHTML = `<div class="insp-label-row"><span class="insp-label">Заголовки глянца</span></div>`;
    const btnBox = document.createElement('div');
    btnBox.style.cssText = 'display:flex;flex-wrap:wrap;gap:5px;';
    ['ATELIER', 'VOGUE', 'LUMIÈRE', 'BAZAAR', 'KINFOLK', 'NOIR'].forEach((title) => {
      const b = document.createElement('button');
      b.className = 'chip-btn';
      b.textContent = title;
      b.addEventListener('click', () => {
        pushHistory();
        spread.texts.masthead = title;
        notify('text');
      });
      btnBox.appendChild(b);
    });
    presetRow.appendChild(btnBox);
    els.textFieldsContainer.appendChild(presetRow);
  }

  (layout.texts || []).forEach((tDef) => {
    const group = document.createElement('div');
    group.className = 'text-field-group';
    const label = document.createElement('label');
    label.textContent = tDef.label || tDef.id;
    group.appendChild(label);

    const isLong = tDef.kind === 'body' || tDef.kind === 'deck';
    const input = document.createElement(isLong ? 'textarea' : 'input');
    input.className = isLong ? 'studio-textarea' : 'studio-input';
    if (!isLong) input.type = 'text';
    input.value = (spread.texts && spread.texts[tDef.id]) || '';
    input.addEventListener('input', () => {
      if (!spread.texts) spread.texts = {};
      spread.texts[tDef.id] = input.value;
      renderStage();
    });
    group.appendChild(input);
    els.textFieldsContainer.appendChild(group);
  });
}

function renderInspectorSlot() {
  const spread = getActiveSpread();
  const slotId = state.selectedSlotId;
  const slotState = spread && slotId ? spread.slots[slotId] : null;

  if (!slotState) {
    els.slotEmptyNotice.classList.remove('hidden');
    els.slotEditorControls.classList.add('hidden');
    return;
  }

  els.slotEmptyNotice.classList.add('hidden');
  els.slotEditorControls.classList.remove('hidden');

  const { width: W, height: H } = getSpreadDimensions(spread);
  const layout = resolveSpreadLayout(state.format, spread, W, H, { padding: state.padding, gap: state.gap });
  const slotDef = layout.slots.find((s) => s.id === slotId);
  els.slotBadge.textContent = slotDef ? slotDef.label : slotId;

  const samePanelSlots = layout.slots.filter((s) =>
    slotDef && slotDef.panelIndex !== undefined ? s.panelIndex === slotDef.panelIndex : true
  );
  const largest = [...samePanelSlots].sort((a, b) => b.area - a.area)[0];
  els.btnSlotHero.classList.toggle('hidden', !slotState.photoId || !largest || largest.id === slotId);

  els.rangeSlotZoom.value = slotState.zoom || 1;
  els.valSlotZoom.textContent = `${Math.round((slotState.zoom || 1) * 100)}%`;
  els.rangeSlotPanX.value = slotState.panX || 0;
  els.valSlotPanX.textContent = `${Math.round((slotState.panX || 0) * 100)}%`;
  els.rangeSlotPanY.value = slotState.panY || 0;
  els.valSlotPanY.textContent = `${Math.round((slotState.panY || 0) * 100)}%`;

  const br = slotState.brightness ?? 100;
  const ct = slotState.contrast ?? 100;
  els.rangeSlotBright.value = br;
  els.valSlotBright.textContent = `${br}%`;
  els.rangeSlotContrast.value = ct;
  els.valSlotContrast.textContent = `${ct}%`;

  els.slotFilterBtns.forEach((b) => {
    b.classList.toggle('active', b.dataset.filter === (slotState.filter || 'none'));
  });

  if (document.activeElement !== els.inputSlotCaption) {
    els.inputSlotCaption.value = slotState.caption || '';
  }
}

// ============================================================================
// Slot Update Helper
// ============================================================================

function updateSelectedSlot(updater, recordUndo = false) {
  const spread = getActiveSpread();
  if (!spread || !state.selectedSlotId || !spread.slots[state.selectedSlotId]) return;
  if (recordUndo) pushHistory();
  updater(spread.slots[state.selectedSlotId]);
  notify('slot-edit');
}

// ============================================================================
// Event Wiring
// ============================================================================

els.formatPills.forEach((btn) => {
  btn.addEventListener('click', () => setFormat(btn.dataset.format));
});

els.viewBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    state.viewMode = btn.dataset.view;
    state.swapPendingSlotId = null;
    notify('view');
  });
});

els.btnUndo.addEventListener('click', () => {
  if (undo()) showToast('Действие отменено');
});
els.btnRedo.addEventListener('click', () => {
  if (redo()) showToast('Действие возвращено');
});

els.btnAutoArrange.addEventListener('click', () => {
  rebuildAutoLayout();
  showToast('Макет автоматически пересобран');
});

// Left gallery controls
els.btnTrayGrid.addEventListener('click', () => {
  state.trayLayout = 'grid';
  renderPhotoTray();
});
els.btnTrayLarge.addEventListener('click', () => {
  state.trayLayout = 'large';
  renderPhotoTray();
});
els.trayFilterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    state.trayFilter = btn.dataset.trayFilter;
    renderPhotoTray();
  });
});
els.btnUploadInline.addEventListener('click', () => els.fileInput.click());

els.btnLoadDemo.addEventListener('click', () => {
  loadDemoPhotos();
  showToast('Загружена демо-съёмка (6 кадров)');
});

els.btnClearPhotos.addEventListener('click', () => {
  clearPhotos();
  showToast('Галерея очищена');
});

els.dropzone.addEventListener('click', () => els.fileInput.click());
els.dropzone.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    els.fileInput.click();
  }
});
els.fileInput.addEventListener('change', (e) => {
  handleFiles(e.target.files);
  e.target.value = '';
});

['dragenter', 'dragover'].forEach((evt) => {
  els.dropzone.addEventListener(evt, (e) => {
    e.preventDefault();
    els.dropzone.classList.add('dragover');
  });
});
['dragleave', 'drop'].forEach((evt) => {
  els.dropzone.addEventListener(evt, (e) => {
    e.preventDefault();
    els.dropzone.classList.remove('dragover');
  });
});
els.dropzone.addEventListener('drop', (e) => {
  if (e.dataTransfer.files && e.dataTransfer.files.length) {
    handleFiles(e.dataTransfer.files);
  }
});

// Stage controls & page management
els.toggleGuides.addEventListener('change', () => {
  state.showGuides = els.toggleGuides.checked;
  notify('guides');
});
els.btnZoomIn.addEventListener('click', () => {
  state.stageZoom = Math.min(1.8, Number((state.stageZoom + 0.1).toFixed(2)));
  notify('zoom');
});
els.btnZoomOut.addEventListener('click', () => {
  state.stageZoom = Math.max(0.5, Number((state.stageZoom - 0.1).toFixed(2)));
  notify('zoom');
});

els.sliderFoldAngle.addEventListener('input', () => {
  state.foldAngle = Number(els.sliderFoldAngle.value);
  els.foldAngleVal.textContent = `${state.foldAngle}°`;
  update3DFoldAngleLive(els.stageWrapper, state.foldAngle);
});

els.anglePresetBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    state.foldAngle = Number(btn.dataset.angle);
    els.sliderFoldAngle.value = state.foldAngle;
    els.foldAngleVal.textContent = `${state.foldAngle}°`;
    update3DFoldAngleLive(els.stageWrapper, state.foldAngle);
  });
});

els.btnPrevSpread.addEventListener('click', () => {
  if (state.activeSpreadIndex > 0) {
    state.activeSpreadIndex -= 1;
    state.selectedSlotId = null;
    state.swapPendingSlotId = null;
    notify('spread-nav');
  }
});
els.btnNextSpread.addEventListener('click', () => {
  if (state.activeSpreadIndex < state.spreads.length - 1) {
    state.activeSpreadIndex += 1;
    state.selectedSlotId = null;
    state.swapPendingSlotId = null;
    notify('spread-nav');
  }
});
els.btnAddSpread.addEventListener('click', () => addNewSpread());
els.btnDupSpread.addEventListener('click', () => duplicateSpread(state.activeSpreadIndex));
els.btnDelSpread.addEventListener('click', () => deleteSpread(state.activeSpreadIndex));
els.btnMoveLeft.addEventListener('click', () => moveSpread(state.activeSpreadIndex, -1));
els.btnMoveRight.addEventListener('click', () => moveSpread(state.activeSpreadIndex, 1));

els.btnCancelSwap.addEventListener('click', () => {
  state.swapPendingSlotId = null;
  notify('swap-cancel');
});

// Floating contextual slot toolbar buttons
els.fltZoomOut.addEventListener('click', () => {
  updateSelectedSlot((s) => {
    s.zoom = Math.max(1, Number(((s.zoom || 1) - 0.12).toFixed(2)));
  }, true);
});
els.fltZoomIn.addEventListener('click', () => {
  updateSelectedSlot((s) => {
    s.zoom = Math.min(2.6, Number(((s.zoom || 1) + 0.12).toFixed(2)));
  }, true);
});
els.fltRotate.addEventListener('click', () => {
  updateSelectedSlot((s) => {
    s.rotation = ((s.rotation || 0) + 90) % 360;
  }, true);
});
els.fltFlip.addEventListener('click', () => {
  updateSelectedSlot((s) => {
    s.flipH = !s.flipH;
  }, true);
});
els.fltSwap.addEventListener('click', () => {
  if (!state.selectedSlotId) return;
  state.swapPendingSlotId = state.selectedSlotId;
  notify('swap-start');
});
els.fltHero.addEventListener('click', () => {
  if (!state.selectedSlotId) return;
  makeSlotHero(state.activeSpreadIndex, state.selectedSlotId);
  showToast('Фото перемещено в главный крупный слот');
});
els.fltReset.addEventListener('click', () => {
  updateSelectedSlot((s) => {
    s.zoom = 1;
    s.panX = 0;
    s.panY = 0;
    s.rotation = 0;
    s.flipH = false;
    s.brightness = 100;
    s.contrast = 100;
    s.filter = 'none';
  }, true);
});
els.fltClear.addEventListener('click', () => {
  updateSelectedSlot((s) => {
    s.photoId = null;
  }, true);
});

// Inspector Tabs
els.inspTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    switchInspectorTab(tab.dataset.tab);
    if (isMobileLayout() && mobilePane !== 'none' && mobilePane !== 'gallery') {
      mobilePane = tab.dataset.tab;
      els.mobileDockBtns.forEach((b) => {
        const target = b.dataset.mobilePane;
        b.classList.toggle('active', target === mobilePane || (target === 'slot' && mobilePane === 'text'));
      });
    }
  });
});

// Mobile Dock & Close Buttons
els.mobileDockBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.mobilePane;
    if (target === 'none') {
      setMobilePane('none');
    } else if (mobilePane === target) {
      setMobilePane('none');
    } else {
      setMobilePane(target);
    }
  });
});

if (els.btnMobileCloseGallery) {
  els.btnMobileCloseGallery.addEventListener('click', () => setMobilePane('none'));
}
if (els.btnMobileCloseInsp) {
  els.btnMobileCloseInsp.addEventListener('click', () => setMobilePane('none'));
}

// Layout & Style Inspector
els.checkHideCoverText.addEventListener('change', () => {
  const spread = getActiveSpread();
  if (!spread) return;
  pushHistory();
  spread.hideCoverText = els.checkHideCoverText.checked;
  notify('cover-text');
});

els.pageCountPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    const val = pill.dataset.count;
    state.pageCountFilter = val === 'all' ? 'all' : Number(val);
    renderInspectorLayout();
  });
});

els.selectFontPair.addEventListener('change', () => {
  pushHistory();
  state.fontPairId = els.selectFontPair.value;
  notify('font');
});
els.rangePadding.addEventListener('input', () => {
  state.padding = Number(els.rangePadding.value);
  notify('style');
});
els.rangeGap.addEventListener('input', () => {
  state.gap = Number(els.rangeGap.value);
  notify('style');
});
els.rangeRadius.addEventListener('input', () => {
  state.radius = Number(els.rangeRadius.value);
  notify('style');
});
els.checkHairline.addEventListener('change', () => {
  pushHistory();
  state.hairline = els.checkHairline.checked;
  notify('style');
});
els.checkMat.addEventListener('change', () => {
  pushHistory();
  state.matBorder = els.checkMat.checked;
  notify('style');
});
els.checkGloss.addEventListener('change', () => {
  pushHistory();
  state.glossEffect = els.checkGloss.checked;
  notify('style');
});

// Slot Tab Controls
els.btnSlotHero.addEventListener('click', () => {
  if (!state.selectedSlotId) return;
  makeSlotHero(state.activeSpreadIndex, state.selectedSlotId);
  showToast('Фото перемещено в главный крупный слот');
});
els.btnSlotRotLeft.addEventListener('click', () => {
  updateSelectedSlot((s) => {
    s.rotation = ((s.rotation || 0) + 270) % 360;
  }, true);
});
els.btnSlotRotRight.addEventListener('click', () => {
  updateSelectedSlot((s) => {
    s.rotation = ((s.rotation || 0) + 90) % 360;
  }, true);
});
els.btnSlotFlip.addEventListener('click', () => {
  updateSelectedSlot((s) => {
    s.flipH = !s.flipH;
  }, true);
});
els.btnSlotCenter.addEventListener('click', () => {
  updateSelectedSlot((s) => {
    s.panX = 0;
    s.panY = 0;
  }, true);
});
els.rangeSlotZoom.addEventListener('input', () => {
  updateSelectedSlot((s) => {
    s.zoom = Number(els.rangeSlotZoom.value);
  });
});
els.rangeSlotPanX.addEventListener('input', () => {
  updateSelectedSlot((s) => {
    s.panX = Number(els.rangeSlotPanX.value);
  });
});
els.rangeSlotPanY.addEventListener('input', () => {
  updateSelectedSlot((s) => {
    s.panY = Number(els.rangeSlotPanY.value);
  });
});
els.rangeSlotBright.addEventListener('input', () => {
  updateSelectedSlot((s) => {
    s.brightness = Number(els.rangeSlotBright.value);
  });
});
els.rangeSlotContrast.addEventListener('input', () => {
  updateSelectedSlot((s) => {
    s.contrast = Number(els.rangeSlotContrast.value);
  });
});
els.slotFilterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    updateSelectedSlot((s) => {
      s.filter = btn.dataset.filter;
    }, true);
  });
});
els.inputSlotCaption.addEventListener('input', () => {
  updateSelectedSlot((s) => {
    s.caption = els.inputSlotCaption.value;
  });
});
els.btnSlotReset.addEventListener('click', () => {
  updateSelectedSlot((s) => {
    s.zoom = 1;
    s.panX = 0;
    s.panY = 0;
    s.rotation = 0;
    s.flipH = false;
    s.brightness = 100;
    s.contrast = 100;
    s.filter = 'none';
  }, true);
});
els.btnSlotClear.addEventListener('click', () => {
  updateSelectedSlot((s) => {
    s.photoId = null;
  }, true);
});

// Lightbox Modal
els.btnLightboxClose.addEventListener('click', closeLightbox);
els.lightbox.addEventListener('click', (e) => {
  if (e.target === els.lightbox) closeLightbox();
});
els.btnLightboxInsert.addEventListener('click', () => {
  if (!lightboxPhotoId) return;
  const spread = getActiveSpread();
  if (!spread) return;
  const emptySlot = Object.keys(spread.slots).find((id) => !spread.slots[id]?.photoId);
  const targetSlot = state.selectedSlotId || emptySlot || Object.keys(spread.slots)[0];
  if (targetSlot) {
    assignPhotoToSlot(state.activeSpreadIndex, targetSlot, lightboxPhotoId);
    showToast('Фото вставлено в макет');
  }
  closeLightbox();
});

// Deselect slot when clicking empty studio backdrop
els.stageViewport.addEventListener('click', (e) => {
  if (e.target === els.stageViewport || e.target === els.stageWrapper) {
    state.selectedSlotId = null;
    state.swapPendingSlotId = null;
    els.swapBanner.classList.add('hidden');
    els.floatingBar.classList.add('hidden');
    renderInspectorSlot();
    els.stageWrapper.querySelectorAll('.photo-slot.selected').forEach((el) => el.classList.remove('selected'));
  }
});

els.stageViewport.addEventListener('scroll', positionFloatingToolbar);

// Keyboard shortcuts (Undo, Redo, Escape)
document.addEventListener('keydown', (e) => {
  const activeTag = document.activeElement?.tagName;
  const isEditingText =
    activeTag === 'INPUT' || activeTag === 'TEXTAREA' || document.activeElement?.isContentEditable;

  if (e.key === 'Escape') {
    if (!els.lightbox.classList.contains('hidden')) {
      closeLightbox();
      return;
    }
    if (state.swapPendingSlotId) {
      state.swapPendingSlotId = null;
      notify('swap-cancel');
      return;
    }
  }

  if (isEditingText) return;

  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
    e.preventDefault();
    if (e.shiftKey) {
      if (redo()) showToast('Действие возвращено');
    } else if (undo()) {
      showToast('Действие отменено');
    }
  } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'y') {
    e.preventDefault();
    if (redo()) showToast('Действие возвращено');
  }
});

// Exporters
els.btnExportPng.addEventListener('click', async () => {
  const spread = getActiveSpread();
  if (!spread) return;
  showToast('Рендерим HD PNG...');
  try {
    const safeName = `${state.format}-${state.activeSpreadIndex + 1}.png`;
    await exportSpreadPNG(spread, safeName);
    showToast(`Скачан файл ${safeName}`);
  } catch (err) {
    console.error(err);
    showToast('Ошибка при экспорте PNG');
  }
});

els.btnExportPdf.addEventListener('click', async () => {
  if (!state.spreads.length) return;
  showToast(`Собираем многостраничный PDF (${state.spreads.length} листов)...`, 5000);
  try {
    const safeName = `atelier-${state.format}-album.pdf`;
    await exportAlbumPDF(state.spreads, safeName);
    showToast(`PDF готов: ${safeName}`);
  } catch (err) {
    console.error(err);
    showToast('Ошибка при сборке PDF');
  }
});

window.addEventListener('resize', () => {
  renderStage();
});

// Master Render Loop
function renderAll(_, reason) {
  renderTopAndTabs();
  renderPhotoTray();
  renderInspectorLayout();
  renderInspectorStyle();
  renderInspectorTexts();
  renderInspectorSlot();
  if (reason !== 'slot-pan') {
    renderStage();
  } else {
    positionFloatingToolbar();
  }
}

subscribe(renderAll);
renderAll(state, 'init');
