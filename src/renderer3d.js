// ============================================================================
// Interactive 3D Stage Renderer (Tri-Fold Hinges, Open Spreads, Cover Showcase)
// ============================================================================

import { renderSheetDOM } from './renderer2d.js';
import { getSpreadDimensions, state } from './state.js';

function createWingBack(text, subtitle) {
  const back = document.createElement('div');
  back.className = 'wing-3d-back';
  back.innerHTML = `
    <div style="font-size:10px;opacity:0.65;margin-bottom:8px;">ATELIER FOLIO</div>
    <div style="font-size:16px;font-weight:600;">${text || 'ALBUM'}</div>
    <div style="font-size:10px;opacity:0.7;margin-top:6px;">${subtitle || 'ARCHIVAL PRINT'}</div>
  `;
  return back;
}

function createClippedSlice(spread, sheetW, sheetH, sliceIndex, totalSlices, scale) {
  const face = document.createElement('div');
  face.className = 'wing-3d-face';
  const fullSheet = renderSheetDOM(spread, { interactive: false, scale });
  fullSheet.style.position = 'absolute';
  fullSheet.style.top = '0';
  fullSheet.style.left = `-${sliceIndex * 100}%`;
  fullSheet.style.boxShadow = 'none';
  face.appendChild(fullSheet);
  return face;
}

export function render3DStage(spread, containerEl, viewportW, viewportH) {
  const { width: W, height: H } = getSpreadDimensions(spread);
  const isCompact = viewportW < 640;
  const availW = Math.max(200, viewportW - (isCompact ? 96 : 120));
  const availH = Math.max(190, viewportH - (isCompact ? 90 : 130));
  const baseScale = Math.min(availW / W, availH / H, 0.92) * state.stageZoom;

  const sceneWrap = document.createElement('div');
  sceneWrap.className = 'scene-3d-wrap';

  const orbit = document.createElement('div');
  orbit.className = 'scene-3d-orbit';
  orbit.style.transform = `rotateX(${state.orbitX}deg) rotateY(${state.orbitY}deg)`;

  const foldDiff = Math.max(0, 180 - state.foldAngle); // 0 when flat, up to 180 when folded shut

  if (state.format === 'triptych') {
    const panelW = (W / 3) * baseScale;
    const panelH = H * baseScale;
    const assembly = document.createElement('div');
    assembly.className = 'trifold-3d-assembly';
    assembly.style.width = `${W * baseScale}px`;
    assembly.style.height = `${panelH}px`;

    // Left Wing (hinged on its right edge)
    const leftWing = document.createElement('div');
    leftWing.className = 'wing-3d wing-left';
    leftWing.style.left = '0';
    leftWing.style.width = `${panelW}px`;
    leftWing.style.transformOrigin = 'right center';
    leftWing.style.transform = `rotateY(${foldDiff}deg)`;
    leftWing.appendChild(createClippedSlice(spread, W, H, 0, 3, baseScale));
    leftWing.appendChild(createWingBack(spread.texts?.headline, spread.texts?.kicker));
    const leftCreaseShadow = document.createElement('div');
    leftCreaseShadow.className = 'book-3d-spine-shadow left';
    leftWing.appendChild(leftCreaseShadow);

    // Center Wing (fixed base)
    const centerWing = document.createElement('div');
    centerWing.className = 'wing-3d wing-center';
    centerWing.style.left = `${panelW}px`;
    centerWing.style.width = `${panelW}px`;
    centerWing.appendChild(createClippedSlice(spread, W, H, 1, 3, baseScale));
    centerWing.appendChild(createWingBack('ATELIER FOLIO', 'ARCHIVAL EDITION'));

    // Right Wing (hinged on its left edge)
    const rightWing = document.createElement('div');
    rightWing.className = 'wing-3d wing-right';
    rightWing.style.left = `${panelW * 2}px`;
    rightWing.style.width = `${panelW}px`;
    rightWing.style.transformOrigin = 'left center';
    rightWing.style.transform = `rotateY(-${foldDiff}deg)`;
    rightWing.appendChild(createClippedSlice(spread, W, H, 2, 3, baseScale));
    rightWing.appendChild(createWingBack(spread.texts?.headline, spread.texts?.subtitle));
    const rightCreaseShadow = document.createElement('div');
    rightCreaseShadow.className = 'book-3d-spine-shadow right';
    rightWing.appendChild(rightCreaseShadow);

    assembly.appendChild(leftWing);
    assembly.appendChild(centerWing);
    assembly.appendChild(rightWing);
    orbit.appendChild(assembly);
  } else if (!spread.isCover) {
    // Open 2-Page Spread (Diptych / Magazine / Photobook)
    const halfW = (W / 2) * baseScale;
    const pageH = H * baseScale;
    const bookAngle = foldDiff * 0.48;

    const assembly = document.createElement('div');
    assembly.className = 'book-3d-assembly';
    assembly.style.width = `${W * baseScale}px`;
    assembly.style.height = `${pageH}px`;

    const leftHalf = document.createElement('div');
    leftHalf.className = 'book-3d-half wing-left';
    leftHalf.style.left = '0';
    leftHalf.style.width = `${halfW}px`;
    leftHalf.style.transformOrigin = 'right center';
    leftHalf.style.transform = `rotateY(${bookAngle}deg)`;
    leftHalf.appendChild(createClippedSlice(spread, W, H, 0, 2, baseScale));
    leftHalf.appendChild(createWingBack(spread.texts?.headline || 'ATELIER', 'FOLIO'));
    const spineL = document.createElement('div');
    spineL.className = 'book-3d-spine-shadow left';
    leftHalf.appendChild(spineL);

    const rightHalf = document.createElement('div');
    rightHalf.className = 'book-3d-half wing-right';
    rightHalf.style.left = `${halfW}px`;
    rightHalf.style.width = `${halfW}px`;
    rightHalf.style.transformOrigin = 'left center';
    rightHalf.style.transform = `rotateY(-${bookAngle}deg)`;
    rightHalf.appendChild(createClippedSlice(spread, W, H, 1, 2, baseScale));
    rightHalf.appendChild(createWingBack(spread.texts?.headline || 'ATELIER', 'BACK COVER'));
    const spineR = document.createElement('div');
    spineR.className = 'book-3d-spine-shadow right';
    rightHalf.appendChild(spineR);

    assembly.appendChild(leftHalf);
    assembly.appendChild(rightHalf);
    orbit.appendChild(assembly);
  } else {
    // 3D Standing Cover (Magazine / Diptych Cover / Photobook Cover)
    const coverW = W * baseScale;
    const coverH = H * baseScale;
    const bookBox = document.createElement('div');
    bookBox.style.cssText = `position:relative;width:${coverW}px;height:${coverH}px;transform-style:preserve-3d;`;

    const frontFace = renderSheetDOM(spread, { interactive: false, scale: baseScale });
    frontFace.style.position = 'absolute';
    frontFace.style.inset = '0';
    frontFace.style.transform = 'translateZ(8px)';

    // Spine edge on left
    const spineEdge = document.createElement('div');
    spineEdge.style.cssText = `position:absolute;left:-8px;top:0;width:16px;height:${coverH}px;background:linear-gradient(90deg,#1a1917,#3a3630,#1a1917);transform:rotateY(-90deg);transform-origin:center center;`;

    // Paper pages thickness edge on right
    const pagesEdge = document.createElement('div');
    pagesEdge.style.cssText = `position:absolute;right:-8px;top:2px;width:16px;height:${coverH - 4}px;background:repeating-linear-gradient(90deg,#e7e1d6 0px,#e7e1d6 1px,#ccc5b8 2px,#e7e1d6 3px);transform:rotateY(90deg);transform-origin:center center;`;

    bookBox.appendChild(frontFace);
    bookBox.appendChild(spineEdge);
    bookBox.appendChild(pagesEdge);
    orbit.appendChild(bookBox);
  }

  const shadow = document.createElement('div');
  shadow.className = 'scene-3d-shadow';
  orbit.appendChild(shadow);

  sceneWrap.appendChild(orbit);

  // Orbit pointer drag
  let orbiting = false;
  let sx = 0;
  let sy = 0;
  let baseOX = state.orbitX;
  let baseOY = state.orbitY;

  sceneWrap.addEventListener('pointerdown', (e) => {
    orbiting = true;
    sx = e.clientX;
    sy = e.clientY;
    baseOX = state.orbitX;
    baseOY = state.orbitY;
    sceneWrap.setPointerCapture(e.pointerId);
  });

  sceneWrap.addEventListener('pointermove', (e) => {
    if (!orbiting) return;
    const dx = e.clientX - sx;
    const dy = e.clientY - sy;
    state.orbitY = Math.max(-65, Math.min(65, baseOY + dx * 0.25));
    state.orbitX = Math.max(-35, Math.min(35, baseOX - dy * 0.2));
    orbit.style.transform = `rotateX(${state.orbitX}deg) rotateY(${state.orbitY}deg)`;
  });

  sceneWrap.addEventListener('pointerup', (e) => {
    orbiting = false;
    try { sceneWrap.releasePointerCapture(e.pointerId); } catch {}
  });

  return sceneWrap;
}

export function update3DFoldAngleLive(containerEl, angleDeg) {
  const diff = Math.max(0, 180 - angleDeg);
  const left = containerEl.querySelector('.wing-left');
  const right = containerEl.querySelector('.wing-right');
  if (state.format === 'triptych') {
    if (left) left.style.transform = `rotateY(${diff}deg)`;
    if (right) right.style.transform = `rotateY(-${diff}deg)`;
  } else {
    const bookAngle = diff * 0.48;
    if (left) left.style.transform = `rotateY(${bookAngle}deg)`;
    if (right) right.style.transform = `rotateY(-${bookAngle}deg)`;
  }
}
