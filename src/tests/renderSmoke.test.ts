/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import App from '../App.tsx';
import {
  calculateCanonicalEquilateralPythagoras,
  calculateInscribedCirclesModel,
} from '../canonical/index.ts';
import { InscribedCirclesView } from '../components/geometry/InscribedCirclesView.tsx';
import { AreaExplorationPanel } from '../components/panels/AreaExplorationPanel.tsx';
import { ExperimentsPanel } from '../components/panels/ExperimentsPanel.tsx';
import { InscribedCirclesPanel } from '../components/panels/InscribedCirclesPanel.tsx';
import { NotationModal } from '../components/panels/NotationModal.tsx';
import { VerificationModal } from '../components/panels/VerificationModal.tsx';
import { getTranslations } from '../i18n/translations.ts';

const model = calculateCanonicalEquilateralPythagoras(4, 3);
const inscribed = calculateInscribedCirclesModel(model);

// 1. Russian (default) SSR render check
const htmlRu = renderToStaticMarkup(React.createElement(App, { initialLang: 'ru' }));
assert.ok(htmlRu.includes('Пифагор · Равносторонние треугольники'));
assert.ok(htmlRu.includes('01. Модель'));
assert.ok(htmlRu.includes('02. Теорема Пифагора'));
assert.ok(htmlRu.includes('03. Площади'));
assert.ok(htmlRu.includes('04. Окружности'));
assert.ok(htmlRu.includes('05. Эксперименты'));
assert.ok(htmlRu.includes('K_a,b,c'));
assert.ok(htmlRu.includes('Проверка инвариантов'));
assert.ok(htmlRu.includes('svg'));
assert.ok(htmlRu.includes('O (0,0)'));
assert.ok(htmlRu.includes('△OAB'));
assert.ok(htmlRu.includes('A (0, 4)'));
assert.ok(htmlRu.includes('B (3, 0)'));
assert.ok(htmlRu.includes('a = 4'));
assert.ok(htmlRu.includes('b = 3'));
assert.ok(!htmlRu.includes('C (0,0)'), 'Old origin label C (0,0) must not appear');

// Switcher shows all 3 languages RU / UK / EN
assert.ok(htmlRu.includes('>ru<') && htmlRu.includes('>uk<') && htmlRu.includes('>en<'));

// 2. Ukrainian (UK) SSR render check across main app, panels, and both modals
const htmlUk = renderToStaticMarkup(React.createElement(App, { initialLang: 'uk' }));
assert.ok(htmlUk.includes('Піфагор · Рівносторонні трикутники'));
assert.ok(htmlUk.includes('01. Модель'));
assert.ok(htmlUk.includes('02. Теорема Піфагора'));
assert.ok(htmlUk.includes('03. Площі'));
assert.ok(htmlUk.includes('04. Кола'));
assert.ok(htmlUk.includes('05. Експерименти'));
assert.ok(htmlUk.includes('K_a,b,c'));
assert.ok(htmlUk.includes('Перевірка інваріантів'));
assert.ok(htmlUk.includes('Шари'));
assert.ok(htmlUk.includes('Сітка'));
assert.ok(htmlUk.includes('Підписи'));
assert.ok(htmlUk.includes('Кути'));
assert.ok(htmlUk.includes('Скасувати'));
assert.ok(htmlUk.includes('Повернути'));
assert.ok(htmlUk.includes('Скидання'));
assert.ok(htmlUk.includes('Зберегти'));
assert.ok(htmlUk.includes('Покроково'));
assert.ok(htmlUk.includes('Канон і позначення'));
assert.ok(htmlUk.includes('Інваріант виконано'));
// Preserve mathematical symbols unchanged in UK
assert.ok(htmlUk.includes('O (0,0)'));
assert.ok(htmlUk.includes('△OAB'));
assert.ok(htmlUk.includes('A (0, 4)'));
assert.ok(htmlUk.includes('B (3, 0)'));
assert.ok(htmlUk.includes('a = 4'));
assert.ok(htmlUk.includes('b = 3'));
assert.ok(htmlUk.includes('T_a') && htmlUk.includes('T_b') && htmlUk.includes('T_c'));
assert.ok(htmlUk.includes('S_a') && htmlUk.includes('S_b') && htmlUk.includes('S_c'));
// No leftover Russian UI strings in UK render
assert.ok(!htmlUk.includes('Теорема Пифагора'));
assert.ok(!htmlUk.includes('Проверка инвариантов'));
assert.ok(!htmlUk.includes('Площади'));
assert.ok(!htmlUk.includes('Эксперименты'));
assert.ok(!htmlUk.includes('Уровень 1'));

// Check UK rendering of secondary tabs & dialogs
const tUk = getTranslations('uk');
const areaUk = renderToStaticMarkup(
  React.createElement(AreaExplorationPanel, {
    model,
    onChangeSideB: () => {},
    onSwapLegs: () => {},
    t: tUk,
  })
);
assert.ok(areaUk.includes('03. Дослідження часток і симетрії'));
assert.ok(areaUk.includes('Натисніть на графік для вибору кута α'));

const expUk = renderToStaticMarkup(
  React.createElement(ExperimentsPanel, {
    model,
    savedConfigs: [],
    onSaveConfig: () => {},
    onDeleteConfig: () => {},
    onLoadConfig: () => {},
    precision: 6,
    t: tUk,
  })
);
assert.ok(expUk.includes('05. Експерименти та порівняння конфігурацій'));
assert.ok(expUk.includes('Зберегти поточну'));

// Check InscribedCirclesPanel SSR across RU, UK, EN
for (const lang of ['ru', 'uk', 'en'] as const) {
  const panelHtml = renderToStaticMarkup(
    React.createElement(InscribedCirclesPanel, {
      model,
      inscribed,
      precision: 6,
      showLayer: true,
      onToggleLayer: () => {},
      t: getTranslations(lang),
    })
  );
  assert.ok(panelHtml.includes('r_a') && panelHtml.includes('r_b') && panelHtml.includes('r_c'));
  assert.ok(panelHtml.includes('C_a') && panelHtml.includes('C_b') && panelHtml.includes('C_c'));
  assert.ok(panelHtml.includes('1.154701'), `${lang}: expected r_a formatted value`);
  assert.ok(panelHtml.includes('6.544985'), `${lang}: expected C_c formatted value`);
}

// Check InscribedCirclesView SVG overlay when layer is enabled
const circlesSvg = renderToStaticMarkup(
  React.createElement(
    'svg',
    null,
    React.createElement(InscribedCirclesView, {
      inscribed,
      origin: { x: 400, y: 400 },
      scale: 50,
      layers: {
        showRightTriangle: true,
        showTa: true,
        showTb: true,
        showTc: true,
        showInscribedCircles: true,
        showLabels: true,
        showAngles: true,
        showEqualTicks: true,
        showCentroids: false,
        showAltitudes: false,
        showGrid: true,
      },
      precision: 6,
      stepStage: 0,
      activeModule: 'inscribed_circles',
      onHoverObject: () => {},
      t: tUk,
    })
  )
);
assert.ok(circlesSvg.includes('INSCRIBED_CIRCLES_PROPORTIONALITY_V1'));
assert.ok(circlesSvg.includes('inscribed-circle-Ka'));
assert.ok(circlesSvg.includes('inscribed-circle-Kb'));
assert.ok(circlesSvg.includes('inscribed-circle-Kc'));
assert.ok(circlesSvg.includes('K_a') && circlesSvg.includes('K_b') && circlesSvg.includes('K_c'));

const verifyUk = renderToStaticMarkup(
  React.createElement(VerificationModal, {
    isOpen: true,
    onClose: () => {},
    currentModel: model,
    currentInscribed: inscribed,
    onLoadConfig: () => {},
    t: tUk,
  })
);
assert.ok(verifyUk.includes('Верифікація математичних і геометричних інваріантів'));
assert.ok(verifyUk.includes('Належність граничних точок сторонам'));
assert.ok(verifyUk.includes('Суворо зовнішні півплощини'));
assert.ok(verifyUk.includes('Перевірки'));
assert.ok(verifyUk.includes('9/9'));
assert.ok(verifyUk.includes('10/10'));
assert.ok(verifyUk.includes('IC-01') && verifyUk.includes('IC-10'));
assert.ok(!verifyUk.includes('>Checks<'), 'Hardcoded English Checks header must not appear in UK');

const notationUk = renderToStaticMarkup(
  React.createElement(NotationModal, {
    isOpen: true,
    onClose: () => {},
    t: tUk,
  })
);
assert.ok(notationUk.includes('Канонічна система позначень і адаптер'));
assert.ok(notationUk.includes('Невиродженість: суворо скінченні додатні a &gt; 0, b &gt; 0.'));
assert.ok(notationUk.includes('Гіпотенуза навпроти прямого кута O'));

// 3. English (EN) SSR render check
const htmlEn = renderToStaticMarkup(React.createElement(App, { initialLang: 'en' }));
assert.ok(htmlEn.includes('Pythagoras Equilateral Geometry Lab'));
assert.ok(htmlEn.includes('04. Circles'));
assert.ok(htmlEn.includes('05. Experiments'));
assert.ok(htmlEn.includes('Verify Invariants'));
assert.ok(htmlEn.includes('01. Canonical Geometric Model'));
assert.ok(htmlEn.includes('O (0,0)'));
assert.ok(htmlEn.includes('△OAB'));

console.log(
  '[PASS] React UI SSR render smoke check passed across all 3 languages (RU, UK, EN), panels, and modals.'
);
