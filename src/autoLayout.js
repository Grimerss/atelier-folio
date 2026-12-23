// ============================================================================
// Smart Auto-Layout Engine: Analyzes photos and builds tailored spreads
// ============================================================================

import { FORMAT_SPECS, TEMPLATES, resolveSpreadLayout } from './presets.js';

export function getPhotoOrient(photo) {
  if (!photo || !photo.width || !photo.height) return 'portrait';
  const ratio = photo.width / photo.height;
  if (ratio > 1.08) return 'landscape';
  if (ratio < 0.92) return 'portrait';
  return 'square';
}

function takeBestPhoto(pool, usedIds, preferredOrient, fallbackPool) {
  const available = pool.filter((p) => !usedIds.has(p.id));
  const source = available.length > 0 ? available : fallbackPool;
  if (!source.length) return null;

  let chosen = null;
  if (preferredOrient && preferredOrient !== 'any') {
    chosen = source.find((p) => getPhotoOrient(p) === preferredOrient);
  }
  if (!chosen && preferredOrient === 'portrait') {
    chosen = source.find((p) => getPhotoOrient(p) === 'square');
  }
  if (!chosen && preferredOrient === 'landscape') {
    chosen = source.find((p) => getPhotoOrient(p) === 'square');
  }
  if (!chosen) {
    chosen = source[0];
  }
  if (chosen) {
    usedIds.add(chosen.id);
  }
  return chosen;
}

export function createSlotState(photo, index, fallbackCaption = '') {
  return {
    photoId: photo ? photo.id : null,
    zoom: 1,
    panX: 0,
    panY: 0,
    filter: 'none',
    caption: photo?.caption || fallbackCaption || `КАДР 0${index + 1}`,
  };
}

function assignSlotsForTemplate(templateId, pool, usedIds, seedOffset = 0) {
  const tpl = TEMPLATES[templateId];
  if (!tpl) return {};
  const spec = FORMAT_SPECS[tpl.format];
  const variant = spec.variants[0];
  const W = tpl.isCover ? variant.coverW : variant.sheetW;
  const H = tpl.isCover ? variant.coverH : variant.sheetH;
  const layout = resolveSpreadLayout(tpl.format, { templateId, isCover: tpl.isCover }, W, H, {
    padding: 24,
    gap: 14,
  });

  const rotatedPool =
    seedOffset > 0 && pool.length > 1
      ? [...pool.slice(seedOffset % pool.length), ...pool.slice(0, seedOffset % pool.length)]
      : pool;

  const slotData = {};
  layout.slots.forEach((slotDef, idx) => {
    const photo = takeBestPhoto(rotatedPool, usedIds, slotDef.preferredOrient, rotatedPool);
    slotData[slotDef.id] = createSlotState(photo, idx, slotDef.label);
  });
  return slotData;
}

export function buildDefaultTexts(format, isCover, spreadNum = 1) {
  if (format === 'magazine') {
    if (isCover) {
      return {
        masthead: 'ATELIER',
        issueLine: 'ВЫПУСК № 04  •  ЗИМА 2026  •  COLLECTOR’S EDITION',
        coverHeroTitle: 'СИЛУЭТ ВРЕМЕНИ',
        coverHeroSub: 'ГЛАВНАЯ ФОТОИСТОРИЯ: СВЕТ, ПРОПОРЦИИ И НАСТРОЕНИЕ СЕЗОНА',
        coverSide1: 'МОНОХРОМ',
        coverSide2: 'СТУДИЙНЫЕ ПОРТРЕТЫ И УЛИЧНАЯ ЭСТЕТИКА',
      };
    }
    const stories = [
      {
        folioLeft: 'ATELIER MAGAZINE  //  COVER STORY',
        kicker: 'ГЛАВНАЯ ИСТОРИЯ',
        headline: 'Тишина в кадре',
        deck: 'Когда естественный свет становится главным стилистом съёмки.',
        body: 'В этом выпуске мы собрали серию портретов, где на первом плане остаётся характер, пластика линии и живой взгляд. Без лишнего шума — только точная композиция, мягкие тени и вневременные силуэты.',
        folioRight: 'СТР. 02 — 03',
        quote: '«Настоящий стиль рождается в спокойствии деталей и честном свете.»',
      },
      {
        folioLeft: 'ATELIER  //  EDITORIAL PORTFOLIO',
        kicker: 'ФОТОЭССЕ',
        headline: 'Архитектура кадра',
        deck: 'Диалог человека и пространства в золотом часе.',
        body: 'Контраст мягкой ткани и холодного камня создаёт напряжение, благодаря которому каждый снимок звучит как законченная кинематографическая сцена.',
        folioRight: 'СТР. 04 — 05',
        quote: '«Каждая пауза между движениями хранит свой ритм.»',
      },
      {
        folioLeft: 'ATELIER  //  BACKSTAGE INDEX',
        kicker: 'ИЗБРАННОЕ',
        headline: 'Кадры вне времени',
        deck: 'Итоговая серия и контакт-лист съёмочного дня.',
        body: 'Завершающие кадры коллекции, собранные в единый визуальный дневник. Напечатано на плотной матовой бумаге с сохранением глубины теней.',
        folioRight: 'СТР. 06 — 07',
        quote: '«Память — лучший архив, когда она обретает форму книги.»',
      },
    ];
    return stories[(spreadNum - 1) % stories.length];
  }

  if (format === 'triptych') {
    if (isCover) {
      return {
        kicker: 'ПАМЯТНОЕ ИЗДАНИЕ · 2026',
        headline: 'АЛЬБОМ',
        subtitle: 'Авторская фотосессия',
        backMark: 'ATELIER FOLIO · HANDCRAFTED PRINT',
      };
    }
    return {
      kicker: 'КОЛЛЕКЦИЯ · 2026',
      headline: 'ЛИЧНАЯ ИСТОРИЯ',
      subtitle: 'Портретная серия',
      centerFolio: 'СТУДИЙНАЯ СЪЁМКА  ·  2026',
      centerTitle: 'НАШИ МОМЕНТЫ',
      quote: '«Моменты уходят, но искренний кадр оставляет тепло этого дня на долгие годы.»',
      rightHeader: 'ГАЛЕРЕЯ КАДРОВ',
    };
  }

  if (format === 'diptych') {
    if (isCover) {
      return {
        kicker: 'EDITION · 2026',
        headline: 'ФОТОПАПКА',
        subtitle: 'Избранные портреты',
      };
    }
    return {
      kicker: 'СЕРИЯ · 01',
      headline: 'В КАДРЕ',
      subtitle: 'Атмосфера и детали',
    };
  }

  // photobook
  if (isCover) {
    return {
      kicker: 'ARCHIVE · 2026',
      headline: 'ФОТОКНИГА',
      subtitle: 'Авторский фотоальбом',
    };
  }
  return {
    folioLeft: 'CHAPTER 01',
    folioRight: '2026',
    headline: 'ГЛАВА ПЕРВАЯ',
  };
}

export function generateSpreadsForFormat(format, photos, seedOffset = 0) {
  const pool = [...photos];
  const usedIds = new Set();

  if (format === 'triptych') {
    const count = pool.length;
    let mainTpl = 'tri-classic-studio';
    if (count > 0 && count <= 3) mainTpl = 'tri-editorial-trio';
    else if (count === 4) mainTpl = 'tri-panorama-collage';
    else if (count >= 7) mainTpl = 'tri-graduation-vignette';

    const innerSlots = assignSlotsForTemplate(mainTpl, pool, usedIds, seedOffset);
    const coverUsed = new Set();
    const coverSlots = assignSlotsForTemplate('tri-cover-full', pool, coverUsed, seedOffset);

    return [
      {
        id: 'spread-tri-1',
        title: 'Разворот (3 створки)',
        isCover: false,
        templateId: mainTpl,
        panelLayouts: null,
        hideCoverText: false,
        slots: innerSlots,
        texts: buildDefaultTexts('triptych', false, 1),
      },
      {
        id: 'spread-tri-cover',
        title: 'Титульная (Обложка)',
        isCover: true,
        templateId: 'tri-cover-full',
        panelLayouts: null,
        hideCoverText: false,
        slots: coverSlots,
        texts: buildDefaultTexts('triptych', true, 1),
      },
    ];
  }

  if (format === 'diptych') {
    const coverUsed = new Set();
    const coverSlots = assignSlotsForTemplate('dip-cover-full', pool, coverUsed, seedOffset);
    const innerTpl = pool.length <= 2 ? 'dip-spread-duet' : 'dip-spread-hero-grid';
    const innerSlots = assignSlotsForTemplate(innerTpl, pool, usedIds, seedOffset);

    return [
      {
        id: 'spread-dip-cover',
        title: 'Титульная (Обложка)',
        isCover: true,
        templateId: 'dip-cover-full',
        panelLayouts: null,
        hideCoverText: false,
        slots: coverSlots,
        texts: buildDefaultTexts('diptych', true, 1),
      },
      {
        id: 'spread-dip-1',
        title: 'Внутренний разворот',
        isCover: false,
        templateId: innerTpl,
        panelLayouts: null,
        hideCoverText: false,
        slots: innerSlots,
        texts: buildDefaultTexts('diptych', false, 1),
      },
    ];
  }

  if (format === 'magazine') {
    const spreads = [];
    const coverSlots = assignSlotsForTemplate('mag-cover-vogue', pool, usedIds, seedOffset);
    spreads.push({
      id: 'spread-mag-cover',
      title: 'Титульная (Обложка)',
      isCover: true,
      templateId: 'mag-cover-vogue',
      panelLayouts: null,
      hideCoverText: false,
      slots: coverSlots,
      texts: buildDefaultTexts('magazine', true, 1),
    });

    if (pool.length === 0) {
      spreads.push({
        id: 'spread-mag-1',
        title: 'Разворот 1 · Статья',
        isCover: false,
        templateId: 'mag-spread-feature',
        panelLayouts: null,
        hideCoverText: false,
        slots: assignSlotsForTemplate('mag-spread-feature', [], new Set(), 0),
        texts: buildDefaultTexts('magazine', false, 1),
      });
      return spreads;
    }

    let spreadIdx = 1;
    const firstHero = assignSlotsForTemplate('mag-spread-feature', pool, usedIds, seedOffset);
    spreads.push({
      id: `spread-mag-${spreadIdx}`,
      title: `Разворот ${spreadIdx} · Статья`,
      isCover: false,
      templateId: 'mag-spread-feature',
      panelLayouts: null,
      hideCoverText: false,
      slots: firstHero,
      texts: buildDefaultTexts('magazine', false, spreadIdx),
    });

    const cycleTemplates = ['mag-spread-trio', 'mag-spread-lookbook4', 'mag-spread-duet', 'mag-spread-panorama'];
    let safety = 0;
    while (usedIds.size < pool.length && safety < 14) {
      safety += 1;
      spreadIdx += 1;
      const remaining = pool.length - usedIds.size;
      const remainingPhotos = pool.filter((p) => !usedIds.has(p.id));
      let tplId;

      if (remaining >= 6) tplId = 'mag-spread-contact';
      else if (remaining >= 4) tplId = 'mag-spread-lookbook4';
      else if (remaining === 3) tplId = 'mag-spread-trio';
      else if (remaining === 2) tplId = 'mag-spread-duet';
      else {
        const last = remainingPhotos[0];
        tplId = getPhotoOrient(last) === 'landscape' ? 'mag-spread-panorama' : 'mag-spread-duet';
      }

      if (safety > 1 && remaining >= 2 && remaining < 4) {
        tplId = cycleTemplates[(spreadIdx + seedOffset) % 2 === 0 ? 2 : 0];
      }

      const slots = assignSlotsForTemplate(tplId, pool, usedIds, seedOffset);
      spreads.push({
        id: `spread-mag-${spreadIdx}`,
        title: `Разворот ${spreadIdx}`,
        isCover: false,
        templateId: tplId,
        panelLayouts: null,
        hideCoverText: false,
        slots,
        texts: buildDefaultTexts('magazine', false, spreadIdx),
      });
    }

    return spreads;
  }

  // photobook
  const spreads = [];
  const bookCoverSlots = assignSlotsForTemplate('book-cover-full', pool, usedIds, seedOffset);
  spreads.push({
    id: 'spread-book-cover',
    title: 'Титульная (Обложка)',
    isCover: true,
    templateId: 'book-cover-full',
    panelLayouts: null,
    hideCoverText: false,
    slots: bookCoverSlots,
    texts: buildDefaultTexts('photobook', true, 1),
  });

  if (pool.length === 0) {
    spreads.push({
      id: 'spread-book-1',
      title: 'Разворот 1',
      isCover: false,
      templateId: 'book-spread-duet',
      panelLayouts: null,
      hideCoverText: false,
      slots: assignSlotsForTemplate('book-spread-duet', [], new Set(), 0),
      texts: buildDefaultTexts('photobook', false, 1),
    });
    return spreads;
  }

  let bookIdx = 0;
  while (usedIds.size < pool.length && bookIdx < 12) {
    bookIdx += 1;
    const rem = pool.length - usedIds.size;
    const remList = pool.filter((p) => !usedIds.has(p.id));
    let tplId = 'book-spread-duet';
    if (rem === 1 && getPhotoOrient(remList[0]) === 'landscape') {
      tplId = 'book-spread-panorama';
    } else if (rem >= 3) {
      tplId = 'book-spread-trio';
    }
    spreads.push({
      id: `spread-book-${bookIdx}`,
      title: `Разворот ${bookIdx}`,
      isCover: false,
      templateId: tplId,
      panelLayouts: null,
      hideCoverText: false,
      slots: assignSlotsForTemplate(tplId, pool, usedIds, seedOffset),
      texts: buildDefaultTexts('photobook', false, bookIdx),
    });
  }

  return spreads;
}
