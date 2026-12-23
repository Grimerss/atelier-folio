// ============================================================================
// High-Resolution Canvas Renderer & Multi-Page PDF Exporter
// ============================================================================

import { FONT_PAIRS, THEMES, buildSlotFilterCss, resolveSpreadLayout } from './presets.js';
import { computeCoverFrame, getEffectiveDimensions } from './renderer2d.js';
import { getPhotoById, getSpreadDimensions, state } from './state.js';

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function getFontSpec(fontPair, tDef, scale) {
  const display = fontPair.canvasDisplay || 'Georgia, serif';
  const body = fontPair.canvasBody || 'sans-serif';
  const size = Math.round(tDef.fontSize * scale);
  if (tDef.kind === 'masthead') return `800 ${size}px ${display}`;
  if (tDef.kind === 'coverTitle' || tDef.kind === 'headline') return `700 ${size}px ${display}`;
  if (tDef.kind === 'deck') return `italic 400 ${size}px "Cormorant Garamond", ${display}`;
  if (tDef.kind === 'kicker' || tDef.kind === 'folio' || tDef.kind === 'issueStrip') {
    return `500 ${size}px "JetBrains Mono", monospace`;
  }
  return `400 ${size}px ${body}`;
}

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  if (rad <= 0) {
    ctx.rect(x, y, w, h);
  } else {
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }
}

function wrapLines(ctx, text, maxWidth) {
  const paragraphs = String(text || '').split('\n');
  const lines = [];
  paragraphs.forEach((para) => {
    const words = para.trim().split(/\s+/).filter(Boolean);
    if (!words.length) {
      lines.push('');
      return;
    }
    let current = words[0];
    for (let i = 1; i < words.length; i += 1) {
      const test = `${current} ${words[i]}`;
      if (ctx.measureText(test).width <= maxWidth) {
        current = test;
      } else {
        lines.push(current);
        current = words[i];
      }
    }
    lines.push(current);
  });
  return lines;
}

function drawSpacedText(ctx, text, x, y, align, maxWidth, letterSpacingPx) {
  if (!letterSpacingPx || letterSpacingPx <= 0.2) {
    ctx.textAlign = align === 'center' ? 'center' : align === 'right' ? 'right' : 'left';
    const tx = align === 'center' ? x + maxWidth / 2 : align === 'right' ? x + maxWidth : x;
    ctx.fillText(text, tx, y);
    return;
  }
  const chars = Array.from(text);
  const widths = chars.map((c) => ctx.measureText(c).width);
  const totalW = widths.reduce((a, b) => a + b, 0) + letterSpacingPx * Math.max(0, chars.length - 1);
  let cursorX = x;
  if (align === 'center') cursorX = x + (maxWidth - totalW) / 2;
  else if (align === 'right') cursorX = x + maxWidth - totalW;
  ctx.textAlign = 'left';
  chars.forEach((c, i) => {
    ctx.fillText(c, cursorX, y);
    cursorX += widths[i] + letterSpacingPx;
  });
}

export async function renderSpreadToCanvas(spread, scale = 2.6) {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const theme = THEMES.find((t) => t.id === state.themeId) || THEMES[0];
  const fontPair = FONT_PAIRS.find((f) => f.id === state.fontPairId) || FONT_PAIRS[0];
  const { width: W, height: H } = getSpreadDimensions(spread);
  const layout = resolveSpreadLayout(state.format, spread, W, H, { padding: state.padding, gap: state.gap });

  const canvas = document.createElement('canvas');
  canvas.width = Math.round(W * scale);
  canvas.height = Math.round(H * scale);
  const ctx = canvas.getContext('2d');

  // Sheet background
  ctx.fillStyle = theme.bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Preload slot images
  const imageCache = new Map();
  await Promise.all(
    layout.slots.map(async (slotDef) => {
      const sState = spread.slots[slotDef.id];
      const photo = sState?.photoId ? getPhotoById(sState.photoId) : null;
      if (photo && !imageCache.has(photo.id)) {
        try {
          const img = await loadImage(photo.src);
          imageCache.set(photo.id, { img, photo });
        } catch {
          // ignore broken image
        }
      }
    })
  );

  // Draw Photo Slots
  for (const slotDef of layout.slots) {
    const sState = spread.slots[slotDef.id] || {};
    const entry = sState.photoId ? imageCache.get(sState.photoId) : null;

    const sx = slotDef.x * scale;
    const sy = slotDef.y * scale;
    const sw = slotDef.w * scale;
    const sh = slotDef.h * scale;
    const r = slotDef.bleed ? 0 : state.radius * scale;

    ctx.save();
    drawRoundedRectPath(ctx, sx, sy, sw, sh, r);
    ctx.fillStyle = 'rgba(128,124,116,0.14)';
    ctx.fill();

    let innerX = sx;
    let innerY = sy;
    let innerW = sw;
    let innerH = sh;

    if (state.matBorder && !slotDef.bleed) {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(sx, sy, sw, sh);
      const matPad = Math.max(4, Math.round(9 * scale));
      innerX += matPad;
      innerY += matPad;
      innerW = Math.max(10, sw - matPad * 2);
      innerH = Math.max(10, sh - matPad * 2);
    }

    drawRoundedRectPath(ctx, innerX, innerY, innerW, innerH, Math.max(0, r - 2));
    ctx.clip();

    if (entry) {
      const { img, photo } = entry;
      const { effW, effH, rot } = getEffectiveDimensions(
        {
          naturalWidth: photo.naturalWidth || img.naturalWidth || photo.width,
          naturalHeight: photo.naturalHeight || img.naturalHeight || photo.height,
        },
        sState.rotation || 0
      );
      const frame = computeCoverFrame(
        slotDef.w,
        slotDef.h,
        effW,
        effH,
        sState.zoom || 1,
        sState.panX || 0,
        sState.panY || 0
      );
      const dx = innerX + frame.leftFrac * innerW;
      const dy = innerY + frame.topFrac * innerH;
      const dw = frame.wFrac * innerW;
      const dh = frame.hFrac * innerH;

      ctx.save();
      ctx.filter = buildSlotFilterCss(sState);
      ctx.translate(dx + dw / 2, dy + dh / 2);
      if (sState.flipH) ctx.scale(-1, 1);
      if (rot) ctx.rotate((rot * Math.PI) / 180);
      if (rot === 90 || rot === 270) {
        ctx.drawImage(img, -dh / 2, -dw / 2, dh, dw);
      } else {
        ctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
      }
      ctx.restore();
      ctx.filter = 'none';

      if (slotDef.showCaption && sState.caption) {
        const capH = 28 * scale;
        const grad = ctx.createLinearGradient(0, innerY + innerH - capH, 0, innerY + innerH);
        grad.addColorStop(0, 'transparent');
        grad.addColorStop(1, 'rgba(0,0,0,0.68)');
        ctx.fillStyle = grad;
        ctx.fillRect(innerX, innerY + innerH - capH, innerW, capH);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = `500 ${Math.round(9.5 * scale)}px ${fontPair.canvasBody}`;
        ctx.textBaseline = 'bottom';
        ctx.textAlign = 'left';
        ctx.fillText(String(sState.caption).toUpperCase(), innerX + 10 * scale, innerY + innerH - 7 * scale);
      }
    }
    ctx.restore();

    if (state.hairline && !slotDef.bleed) {
      ctx.save();
      drawRoundedRectPath(ctx, sx, sy, sw, sh, r);
      ctx.strokeStyle = theme.hairline;
      ctx.lineWidth = Math.max(1, scale);
      ctx.stroke();
      ctx.restore();
    }
  }

  // Scrims
  if (layout.scrimTop) {
    const gT = ctx.createLinearGradient(0, 0, 0, canvas.height * 0.36);
    gT.addColorStop(0, 'rgba(12,11,10,0.62)');
    gT.addColorStop(0.65, 'rgba(12,11,10,0.12)');
    gT.addColorStop(1, 'transparent');
    ctx.fillStyle = gT;
    ctx.fillRect(0, 0, canvas.width, canvas.height * 0.36);
  }
  if (layout.scrimBottom) {
    const gB = ctx.createLinearGradient(0, canvas.height * 0.54, 0, canvas.height);
    gB.addColorStop(0, 'transparent');
    gB.addColorStop(0.4, 'rgba(12,11,10,0.28)');
    gB.addColorStop(1, 'rgba(12,11,10,0.78)');
    ctx.fillStyle = gB;
    ctx.fillRect(0, canvas.height * 0.54, canvas.width, canvas.height * 0.46);
  }
  if (layout.scrimTop && layout.scrimBottom) {
    const gR = ctx.createRadialGradient(
      canvas.width,
      canvas.height * 0.5,
      canvas.width * 0.04,
      canvas.width,
      canvas.height * 0.5,
      canvas.width * 0.48
    );
    gR.addColorStop(0, 'rgba(12,11,10,0.42)');
    gR.addColorStop(1, 'transparent');
    ctx.fillStyle = gR;
    ctx.fillRect(canvas.width * 0.48, canvas.height * 0.25, canvas.width * 0.52, canvas.height * 0.5);
  }

  // Rules
  (layout.rules || []).forEach((rDef) => {
    ctx.fillStyle = theme.hairline;
    ctx.fillRect(rDef.x * scale, rDef.y * scale, rDef.w * scale, Math.max(1, rDef.h * scale));
  });

  // Texts
  (layout.texts || []).forEach((tDef) => {
    const raw = (spread.texts && spread.texts[tDef.id]) || '';
    if (!raw) return;

    ctx.save();
    const tx = tDef.x * scale;
    const ty = tDef.y * scale;
    const tw = tDef.w * scale;
    const fontSize = tDef.fontSize * scale;
    const upperKinds = new Set(['masthead', 'issueStrip', 'coverSub', 'kicker', 'folio']);
    const text = upperKinds.has(tDef.kind) ? raw.toUpperCase() : raw;

    ctx.font = getFontSpec(fontPair, tDef, scale);
    ctx.textBaseline = 'top';

    if (tDef.onPhoto) {
      ctx.fillStyle = tDef.kind === 'kicker' ? theme.coverAccent || '#E7C88B' : theme.coverInk || '#FFFFFF';
      ctx.shadowColor = 'rgba(0,0,0,0.45)';
      ctx.shadowBlur = 12 * scale;
      ctx.shadowOffsetY = 2 * scale;
    } else {
      ctx.fillStyle = tDef.kind === 'kicker' ? theme.accent : theme.ink;
      if (tDef.kind === 'folio') ctx.globalAlpha = 0.68;
      if (tDef.kind === 'body') ctx.globalAlpha = 0.88;
    }

    if (tDef.kind === 'issueStrip') {
      ctx.strokeStyle = ctx.fillStyle;
      ctx.lineWidth = Math.max(1, 0.9 * scale);
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(tx + tw, ty);
      ctx.moveTo(tx, ty + 20 * scale);
      ctx.lineTo(tx + tw, ty + 20 * scale);
      ctx.stroke();
      drawSpacedText(ctx, text, tx, ty + 5 * scale, 'center', tw, 1.4 * scale);
      ctx.restore();
      return;
    }

    const lineHeight =
      tDef.kind === 'masthead'
        ? fontSize * 0.92
        : tDef.kind === 'headline' || tDef.kind === 'coverTitle'
          ? fontSize * 1.04
          : fontSize * 1.45;

    const lines = wrapLines(ctx, text, tw);
    const letterSpace =
      tDef.kind === 'masthead'
        ? fontSize * 0.06
        : tDef.kind === 'kicker' || tDef.kind === 'folio'
          ? fontSize * 0.16
          : 0;

    lines.forEach((line, idx) => {
      drawSpacedText(ctx, line, tx, ty + idx * lineHeight, tDef.align || 'left', tw, letterSpace);
    });
    ctx.restore();
  });

  // Barcode
  if (layout.barcode) {
    const bx = layout.barcode.x * scale;
    const by = layout.barcode.y * scale;
    const bw = 88 * scale;
    const bh = 40 * scale;
    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.fillRect(bx, by, bw, bh);

    const barWidths = [2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 1, 2, 1, 2, 3, 1, 2];
    let cx = bx + 7 * scale;
    barWidths.forEach((w, idx) => {
      if (idx % 2 === 0) {
        ctx.fillStyle = '#141412';
        ctx.fillRect(cx, by + 5 * scale, w * 1.4 * scale, 22 * scale);
      }
      cx += (w * 1.4 + 1.5) * scale;
    });
    ctx.fillStyle = '#141412';
    ctx.font = `500 ${Math.round(7.5 * scale)}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(layout.barcode.code || '9 772619 042008', bx + bw / 2, by + bh - 3 * scale);
    ctx.restore();
  }

  return canvas;
}

export async function exportSpreadPNG(spread, filename) {
  const canvas = await renderSpreadToCanvas(spread, 2.8);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  downloadBlob(blob, filename);
}

// ============================================================================
// Pure-JS Multi-Page PDF 1.4 Generator (No External Libraries Needed)
// ============================================================================

export async function exportAlbumPDF(spreads, filename) {
  const pages = [];
  for (const sp of spreads) {
    const canvas = await renderSpreadToCanvas(sp, 2.2);
    const jpegBlob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.92));
    const jpegBytes = new Uint8Array(await jpegBlob.arrayBuffer());
    pages.push({
      pxW: canvas.width,
      pxH: canvas.height,
      ptW: Number(((canvas.width * 72) / 210).toFixed(2)),
      ptH: Number(((canvas.height * 72) / 210).toFixed(2)),
      jpegBytes,
    });
  }

  const enc = new TextEncoder();
  const chunks = [];
  let offset = 0;
  const objOffsets = [0]; // 1-based object index

  function pushBytes(u8) {
    chunks.push(u8);
    offset += u8.length;
  }

  function pushStr(str) {
    pushBytes(enc.encode(str));
  }

  function startObj(id) {
    objOffsets[id] = offset;
    pushStr(`${id} 0 obj\n`);
  }

  function endObj() {
    pushStr('\nendobj\n');
  }

  pushStr('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n');

  // Object 1: Catalog, Object 2: Pages
  startObj(1);
  pushStr('<< /Type /Catalog /Pages 2 0 R >>');
  endObj();

  const pageIds = pages.map((_, idx) => 3 + idx * 3);
  startObj(2);
  pushStr(`<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pages.length} >>`);
  endObj();

  pages.forEach((pg, idx) => {
    const pageObjId = 3 + idx * 3;
    const contentObjId = pageObjId + 1;
    const imgObjId = pageObjId + 2;

    startObj(pageObjId);
    pushStr(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pg.ptW} ${pg.ptH}] /Resources << /XObject << /Im0 ${imgObjId} 0 R >> >> /Contents ${contentObjId} 0 R >>`
    );
    endObj();

    const contentStream = `q\n${pg.ptW} 0 0 ${pg.ptH} 0 0 cm\n/Im0 Do\nQ\n`;
    startObj(contentObjId);
    pushStr(`<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream`);
    endObj();

    startObj(imgObjId);
    pushStr(
      `<< /Type /XObject /Subtype /Image /Width ${pg.pxW} /Height ${pg.pxH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${pg.jpegBytes.length} >>\nstream\n`
    );
    pushBytes(pg.jpegBytes);
    pushStr('\nendstream');
    endObj();
  });

  const xrefOffset = offset;
  const totalObjs = 3 + pages.length * 3;
  pushStr(`xref\n0 ${totalObjs}\n`);
  pushStr('0000000000 65535 f \n');
  for (let id = 1; id < totalObjs; id += 1) {
    const offStr = String(objOffsets[id]).padStart(10, '0');
    pushStr(`${offStr} 00000 n \n`);
  }

  pushStr(`trailer\n<< /Size ${totalObjs} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);

  const pdfBlob = new Blob(chunks, { type: 'application/pdf' });
  downloadBlob(pdfBlob, filename);
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
