// ============================================================================
// 2D Interactive Sheet Renderer (DOM + Direct Manipulation + Rotation/Filter)
// ============================================================================

import { FONT_PAIRS, FORMAT_SPECS, THEMES, buildSlotFilterCss, resolveSpreadLayout } from './presets.js';
import { assignPhotoToSlot, getPhotoById, getSpreadDimensions, notify, pushHistory, state, swapSlots } from './state.js';

export function computeCoverFrame(slotW, slotH, imgW, imgH, zoom = 1, panX = 0, panY = 0) {
  const safeImgW = imgW || 1000;
  const safeImgH = imgH || 1000;
  const slotRatio = slotW / Math.max(1, slotH);
  const imgRatio = safeImgW / Math.max(1, safeImgH);

  const baseWFrac = imgRatio > slotRatio ? imgRatio / slotRatio : 1;
  const baseHFrac = imgRatio > slotRatio ? 1 : slotRatio / imgRatio;

  const wFrac = baseWFrac * zoom;
  const hFrac = baseHFrac * zoom;

  const slackW = Math.max(0, wFrac - 1);
  const slackH = Math.max(0, hFrac - 1);

  const leftFrac = -slackW / 2 + panX * (slackW / 2);
  const topFrac = -slackH / 2 + panY * (slackH / 2);

  return {
    wFrac,
    hFrac,
    leftFrac,
    topFrac,
    slackW,
    slackH,
  };
}

export function getEffectiveDimensions(photo, rotation = 0) {
  const w = photo.naturalWidth || photo.width || 1000;
  const h = photo.naturalHeight || photo.height || 1000;
  const rot = ((rotation % 360) + 360) % 360;
  if (rot === 90 || rot === 270) {
    return { effW: h, effH: w, rot };
  }
  return { effW: w, effH: h, rot };
}

function getFontPair(id) {
  return FONT_PAIRS.find((f) => f.id === id) || FONT_PAIRS[0];
}

function buildBarcodeEl(code) {
  const box = document.createElement('div');
  box.className = 'mag-barcode-box';
  const bars = document.createElement('div');
  bars.className = 'mag-barcode-bars';
  const widths = [2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 1, 2, 1, 2, 3, 1, 2];
  widths.forEach((w, idx) => {
    const bar = document.createElement('span');
    bar.style.width = `${w}px`;
    if (idx % 2 === 1) bar.style.background = 'transparent';
    bars.appendChild(bar);
  });
  const num = document.createElement('div');
  num.className = 'mag-barcode-num';
  num.textContent = code || '9 772619 042008';
  box.appendChild(bars);
  box.appendChild(num);
  return box;
}

function applySlotImageTransform(wrapEl, imgEl, slotDef, photo, slotState) {
  const { effW, effH, rot } = getEffectiveDimensions(photo, slotState.rotation || 0);
  const frame = computeCoverFrame(
    slotDef.w,
    slotDef.h,
    effW,
    effH,
    slotState.zoom || 1,
    slotState.panX || 0,
    slotState.panY || 0
  );

  wrapEl.style.width = `${frame.wFrac * 100}%`;
  wrapEl.style.height = `${frame.hFrac * 100}%`;
  wrapEl.style.left = `${frame.leftFrac * 100}%`;
  wrapEl.style.top = `${frame.topFrac * 100}%`;

  const flipScale = slotState.flipH ? -1 : 1;
  if (rot === 90 || rot === 270) {
    imgEl.style.width = `${(effH / effW) * 100}%`;
    imgEl.style.height = `${(effW / effH) * 100}%`;
  } else {
    imgEl.style.width = '100%';
    imgEl.style.height = '100%';
  }
  imgEl.style.left = '50%';
  imgEl.style.top = '50%';
  imgEl.style.transform = `translate(-50%, -50%) rotate(${rot}deg) scaleX(${flipScale})`;
  imgEl.style.filter = buildSlotFilterCss(slotState);
}

export function renderSheetDOM(spread, options = {}) {
  const {
    interactive = true,
    scale = 1,
    spreadIndex = state.activeSpreadIndex,
    onSelectSlot = null,
    onTextEdited = null,
    onSlotZoomWheel = null,
  } = options;

  const theme = THEMES.find((t) => t.id === state.themeId) || THEMES[0];
  const fontPair = getFontPair(state.fontPairId);
  const { width: W, height: H } = getSpreadDimensions(spread);
  const layout = resolveSpreadLayout(state.format, spread, W, H, { padding: state.padding, gap: state.gap });

  const sheet = document.createElement('div');
  sheet.className = 'album-sheet';
  if (state.glossEffect) sheet.classList.add('has-gloss');

  sheet.style.width = `${W * scale}px`;
  sheet.style.height = `${H * scale}px`;
  sheet.style.setProperty('--sheet-bg', theme.bg);
  sheet.style.setProperty('--sheet-ink', theme.ink);
  sheet.style.setProperty('--sheet-muted', theme.muted);
  sheet.style.setProperty('--sheet-accent', theme.accent);
  sheet.style.setProperty('--sheet-hairline', theme.hairline);
  sheet.style.setProperty('--font-display', fontPair.display);
  sheet.style.setProperty('--font-body', fontPair.body);

  if (layout.scrimTop) {
    const scrimT = document.createElement('div');
    scrimT.style.cssText =
      'position:absolute;left:0;right:0;top:0;height:36%;background:linear-gradient(to bottom,rgba(12,11,10,0.62),rgba(12,11,10,0.12) 65%,transparent);pointer-events:none;z-index:10;';
    sheet.appendChild(scrimT);
  }
  if (layout.scrimBottom) {
    const scrimB = document.createElement('div');
    scrimB.style.cssText =
      'position:absolute;left:0;right:0;bottom:0;height:46%;background:linear-gradient(to top,rgba(12,11,10,0.78),rgba(12,11,10,0.28) 60%,transparent);pointer-events:none;z-index:10;';
    sheet.appendChild(scrimB);
  }
  if (layout.scrimTop && layout.scrimBottom) {
    const scrimR = document.createElement('div');
    scrimR.style.cssText =
      'position:absolute;right:0;top:25%;bottom:25%;width:52%;background:radial-gradient(ellipse at right center,rgba(12,11,10,0.42),transparent 72%);pointer-events:none;z-index:10;';
    sheet.appendChild(scrimR);
  }

  // Photo Slots
  layout.slots.forEach((slotDef) => {
    const slotState = spread.slots[slotDef.id] || {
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
    const photo = slotState.photoId ? getPhotoById(slotState.photoId) : null;

    const slotEl = document.createElement('div');
    slotEl.className = 'photo-slot';
    slotEl.dataset.slotId = slotDef.id;
    slotEl.style.left = `${(slotDef.x / W) * 100}%`;
    slotEl.style.top = `${(slotDef.y / H) * 100}%`;
    slotEl.style.width = `${(slotDef.w / W) * 100}%`;
    slotEl.style.height = `${(slotDef.h / H) * 100}%`;

    const r = slotDef.bleed ? 0 : state.radius * scale;
    slotEl.style.borderRadius = `${r}px`;

    if (state.hairline && !slotDef.bleed) slotEl.classList.add('has-hairline');
    if (state.matBorder && !slotDef.bleed) {
      slotEl.classList.add('has-mat');
      slotEl.style.padding = `${Math.max(4, Math.round(9 * scale))}px`;
    }
    if (interactive && state.selectedSlotId === slotDef.id) {
      slotEl.classList.add('selected');
    }
    if (interactive && state.swapPendingSlotId && state.swapPendingSlotId !== slotDef.id) {
      slotEl.classList.add('swap-candidate');
    }

    const innerEl = document.createElement('div');
    innerEl.className = 'photo-slot-inner';
    innerEl.style.borderRadius = `${Math.max(0, r - 2)}px`;
    slotEl.appendChild(innerEl);

    if (photo) {
      slotEl.classList.add('is-occupied');
      const wrapEl = document.createElement('div');
      wrapEl.className = 'slot-img-transform';

      const img = document.createElement('img');
      img.src = photo.src;
      img.alt = photo.name || slotDef.label;

      applySlotImageTransform(wrapEl, img, slotDef, photo, slotState);
      wrapEl.appendChild(img);
      innerEl.appendChild(wrapEl);

      if (slotDef.showCaption && slotState.caption && scale >= 0.45) {
        const cap = document.createElement('div');
        cap.className = 'slot-caption-tag';
        cap.style.fontSize = `${Math.max(7, 9.5 * scale)}px`;
        cap.textContent = slotState.caption;
        innerEl.appendChild(cap);
      }

      if (interactive) {
        let draggingPan = false;
        let moved = false;
        let startX = 0;
        let startY = 0;
        let startPanX = slotState.panX || 0;
        let startPanY = slotState.panY || 0;

        slotEl.addEventListener('pointerdown', (e) => {
          if (e.button !== 0 || e.altKey || state.swapPendingSlotId) return;
          draggingPan = true;
          moved = false;
          startX = e.clientX;
          startY = e.clientY;
          startPanX = slotState.panX || 0;
          startPanY = slotState.panY || 0;
          slotEl.setPointerCapture(e.pointerId);
        });

        slotEl.addEventListener('pointermove', (e) => {
          if (!draggingPan) return;
          const dx = e.clientX - startX;
          const dy = e.clientY - startY;
          if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;
          const rect = innerEl.getBoundingClientRect();
          const { effW, effH } = getEffectiveDimensions(photo, slotState.rotation || 0);
          const curFrame = computeCoverFrame(
            slotDef.w,
            slotDef.h,
            effW,
            effH,
            slotState.zoom || 1,
            startPanX,
            startPanY
          );
          let nextPanX = startPanX;
          let nextPanY = startPanY;
          if (curFrame.slackW > 0.001) {
            nextPanX = Math.max(-1, Math.min(1, startPanX + (dx / (rect.width * curFrame.slackW)) * 2));
          }
          if (curFrame.slackH > 0.001) {
            nextPanY = Math.max(-1, Math.min(1, startPanY + (dy / (rect.height * curFrame.slackH)) * 2));
          }
          slotState.panX = Number(nextPanX.toFixed(3));
          slotState.panY = Number(nextPanY.toFixed(3));
          applySlotImageTransform(wrapEl, img, slotDef, photo, slotState);
        });

        slotEl.addEventListener('pointerup', (e) => {
          if (!draggingPan) return;
          draggingPan = false;
          try { slotEl.releasePointerCapture(e.pointerId); } catch {}
          if (moved) {
            state.selectedSlotId = slotDef.id;
            if (onSelectSlot) onSelectSlot(slotDef.id);
            notify('slot-pan');
          }
        });

        // Mouse wheel zoom when selected
        slotEl.addEventListener(
          'wheel',
          (e) => {
            if (state.selectedSlotId !== slotDef.id) return;
            e.preventDefault();
            const step = e.deltaY < 0 ? 0.08 : -0.08;
            const nextZoom = Math.max(1, Math.min(2.6, Number(((slotState.zoom || 1) + step).toFixed(2))));
            if (nextZoom !== (slotState.zoom || 1)) {
              slotState.zoom = nextZoom;
              applySlotImageTransform(wrapEl, img, slotDef, photo, slotState);
              if (onSlotZoomWheel) onSlotZoomWheel(slotDef.id);
            }
          },
          { passive: false }
        );

        // Double click to recenter & reset zoom
        slotEl.addEventListener('dblclick', (e) => {
          e.stopPropagation();
          pushHistory();
          slotState.zoom = 1;
          slotState.panX = 0;
          slotState.panY = 0;
          notify('slot-edit');
        });
      }
    } else {
      const empty = document.createElement('div');
      empty.className = 'slot-empty-placeholder';
      empty.innerHTML = `<span style="font-weight:600">${slotDef.label}</span><span>Нажмите или перетащите фото</span>`;
      innerEl.appendChild(empty);
    }

    if (interactive) {
      slotEl.addEventListener('click', (e) => {
        e.stopPropagation();
        if (state.swapPendingSlotId && state.swapPendingSlotId !== slotDef.id) {
          swapSlots(spreadIndex, state.swapPendingSlotId, slotDef.id);
          return;
        }
        state.swapPendingSlotId = null;
        state.selectedSlotId = slotDef.id;
        if (onSelectSlot) onSelectSlot(slotDef.id);
      });

      slotEl.setAttribute('draggable', photo ? 'true' : 'false');
      slotEl.addEventListener('dragstart', (e) => {
        if (!photo) {
          e.preventDefault();
          return;
        }
        e.dataTransfer.setData('text/slot-swap', slotDef.id);
        e.dataTransfer.effectAllowed = 'move';
      });

      slotEl.addEventListener('dragover', (e) => {
        e.preventDefault();
        slotEl.classList.add('drag-target');
      });

      slotEl.addEventListener('dragleave', () => {
        slotEl.classList.remove('drag-target');
      });

      slotEl.addEventListener('drop', (e) => {
        e.preventDefault();
        slotEl.classList.remove('drag-target');
        const photoId = e.dataTransfer.getData('text/photo-id');
        const swapFrom = e.dataTransfer.getData('text/slot-swap');
        if (photoId) {
          assignPhotoToSlot(spreadIndex, slotDef.id, photoId);
        } else if (swapFrom && swapFrom !== slotDef.id) {
          swapSlots(spreadIndex, swapFrom, slotDef.id);
        }
      });
    }

    sheet.appendChild(slotEl);
  });

  // Rules
  (layout.rules || []).forEach((rDef) => {
    const rule = document.createElement('div');
    rule.className = 'ed-rule';
    rule.style.left = `${(rDef.x / W) * 100}%`;
    rule.style.top = `${(rDef.y / H) * 100}%`;
    rule.style.width = `${(rDef.w / W) * 100}%`;
    rule.style.height = `${Math.max(1, rDef.h * scale)}px`;
    sheet.appendChild(rule);
  });

  // Editorial Texts
  (layout.texts || []).forEach((tDef) => {
    const val = (spread.texts && spread.texts[tDef.id]) || '';
    const el = document.createElement('div');
    el.className = 'editorial-block';
    el.style.left = `${(tDef.x / W) * 100}%`;
    el.style.top = `${(tDef.y / H) * 100}%`;
    el.style.width = `${(tDef.w / W) * 100}%`;
    el.style.minHeight = `${(tDef.h / H) * 100}%`;
    el.style.fontSize = `${tDef.fontSize * scale}px`;

    if (tDef.align === 'between') {
      el.style.textAlign = 'center';
    } else {
      el.style.textAlign = tDef.align || 'left';
    }

    if (tDef.onPhoto) {
      el.style.color = theme.coverInk || '#FFFFFF';
      el.style.textShadow = '0 2px 12px rgba(0, 0, 0, 0.78), 0 1px 4px rgba(0, 0, 0, 0.65)';
    }

    if (tDef.kind === 'masthead') el.classList.add('mag-masthead');
    else if (tDef.kind === 'issueStrip') el.classList.add('mag-issue-strip');
    else if (tDef.kind === 'coverTitle') el.classList.add('mag-coverline-title');
    else if (tDef.kind === 'coverSub') el.classList.add('mag-coverline-sub');
    else if (tDef.kind === 'kicker') {
      el.classList.add('ed-kicker');
      if (tDef.onPhoto) el.style.color = theme.coverAccent || '#E7C88B';
    } else if (tDef.kind === 'headline') el.classList.add('ed-headline');
    else if (tDef.kind === 'deck') el.classList.add('ed-deck');
    else if (tDef.kind === 'folio') el.classList.add('ed-folio');
    else if (tDef.kind === 'body') {
      el.classList.add('ed-body');
      if (tDef.dropcap) el.classList.add('has-dropcap');
    }

    el.textContent = val;

    if (interactive) {
      el.contentEditable = 'true';
      el.spellcheck = false;
      el.title = `${tDef.label} (нажмите, чтобы изменить)`;
      el.addEventListener('click', (e) => e.stopPropagation());
      el.addEventListener('input', () => {
        if (!spread.texts) spread.texts = {};
        spread.texts[tDef.id] = el.textContent;
        if (onTextEdited) onTextEdited(tDef.id, el.textContent);
      });
    }

    sheet.appendChild(el);
  });

  if (layout.barcode && scale >= 0.4) {
    const bc = buildBarcodeEl(layout.barcode.code);
    bc.style.left = `${(layout.barcode.x / W) * 100}%`;
    bc.style.top = `${(layout.barcode.y / H) * 100}%`;
    bc.style.transform = `scale(${scale})`;
    bc.style.transformOrigin = 'top left';
    sheet.appendChild(bc);
  }

  const spec = FORMAT_SPECS[state.format];
  const hasCreases = state.format === 'triptych' || !spread.isCover;
  if (hasCreases && spec.creases) {
    spec.creases.forEach((pos) => {
      const crease = document.createElement('div');
      crease.className = 'fold-crease';
      if (state.showGuides && interactive) crease.classList.add('show-guides');
      crease.style.left = `${pos * 100}%`;
      if (state.showGuides && interactive) {
        const dash = document.createElement('div');
        dash.className = 'fold-crease-dashed';
        crease.appendChild(dash);
      }
      sheet.appendChild(crease);
    });
  }

  if (state.showGuides && interactive) {
    const bleed = document.createElement('div');
    bleed.className = 'bleed-guide';
    sheet.appendChild(bleed);
  }

  return sheet;
}
