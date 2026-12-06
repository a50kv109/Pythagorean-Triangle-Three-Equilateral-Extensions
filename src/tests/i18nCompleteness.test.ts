/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import assert from 'node:assert/strict';
import {
  CANONICAL_NOTATION_CORRESPONDENCE_TABLE,
  calculateCanonicalEquilateralPythagoras,
  calculateInscribedCirclesModel,
  validateCanonicalEquilateralInvariants,
  validateInscribedCirclesInvariants,
} from '../canonical/index.ts';
import {
  DEFAULT_LANGUAGE,
  getTranslations,
  LANGUAGE_STORAGE_KEY,
  loadSavedLanguage,
  resolveLanguageCode,
  saveLanguage,
  SUPPORTED_LANGUAGES,
  translateKey,
  TRANSLATIONS,
} from '../i18n/translations.ts';
import {
  EQUILATERAL_PRESETS,
  getPresetDescription,
  getPresetTitle,
} from '../math/presets.ts';

function collectLeafPaths(obj: unknown, prefix: string[] = []): string[][] {
  if (obj === null || typeof obj !== 'object' || Array.isArray(obj)) {
    return [prefix];
  }
  const paths: string[][] = [];
  for (const key of Object.keys(obj as Record<string, unknown>).sort()) {
    paths.push(...collectLeafPaths((obj as Record<string, unknown>)[key], [...prefix, key]));
  }
  return paths;
}

function getByPath(obj: unknown, path: string[]): unknown {
  let cursor = obj;
  for (const part of path) {
    cursor = (cursor as Record<string, unknown>)[part];
  }
  return cursor;
}

function formatPath(path: string[]): string {
  return path.join(' -> ');
}

// 1. Supported languages match Pythagoras — Four Circles exact order: ru, uk, en
assert.deepEqual([...SUPPORTED_LANGUAGES], ['ru', 'uk', 'en']);
assert.equal(DEFAULT_LANGUAGE, 'ru');

// 2. Exact key parity and zero empty translations across RU, UK, EN
const ruPaths = collectLeafPaths(TRANSLATIONS.ru);
const ukPaths = collectLeafPaths(TRANSLATIONS.uk);
const enPaths = collectLeafPaths(TRANSLATIONS.en);

assert.deepEqual(
  ukPaths.map(formatPath),
  ruPaths.map(formatPath),
  'UK translation keys must match RU keys 1:1'
);
assert.deepEqual(
  enPaths.map(formatPath),
  ruPaths.map(formatPath),
  'EN translation keys must match RU keys 1:1'
);
assert.ok(ruPaths.length >= 130, `Expected comprehensive key set, found ${ruPaths.length}`);

for (const lang of SUPPORTED_LANGUAGES) {
  for (const path of ruPaths) {
    const val = getByPath(TRANSLATIONS[lang], path);
    assert.equal(typeof val, 'string', `${lang}: ${formatPath(path)} must be a string`);
    assert.ok(
      (val as string).trim().length > 0,
      `${lang}: ${formatPath(path)} must not be empty or whitespace-only`
    );
  }
}

// 3. Ukrainian dictionary must contain zero Russian-only characters (ы, ъ, ё, э)
const RUSSIAN_ONLY_CHARS = /[ыъёэЫЪЁЭ]/;
for (const path of ukPaths) {
  const val = getByPath(TRANSLATIONS.uk, path) as string;
  assert.ok(
    !RUSSIAN_ONLY_CHARS.test(val),
    `UK string at "${formatPath(path)}" contains Russian-only character: "${val}"`
  );
}

// 4. Every runtime invariant ID (base 9 + inscribed IC-01..IC-10) has localized name + description in RU, UK, EN
const sampleModel = calculateCanonicalEquilateralPythagoras(4, 3);
const sampleChecks = validateCanonicalEquilateralInvariants(sampleModel);
const sampleInscribedChecks = validateInscribedCirclesInvariants(
  calculateInscribedCirclesModel(sampleModel),
  sampleModel
);
for (const lang of SUPPORTED_LANGUAGES) {
  for (const check of sampleChecks) {
    const entry = TRANSLATIONS[lang].invariants[check.id];
    assert.ok(entry, `Missing invariant localization ${lang}.invariants.${check.id}`);
    assert.ok(entry.name.trim().length > 0);
    assert.ok(entry.description.trim().length > 0);
  }
  for (const check of sampleInscribedChecks) {
    const entry = TRANSLATIONS[lang].inscribedInvariants[check.id];
    assert.ok(entry, `Missing inscribed invariant localization ${lang}.inscribedInvariants.${check.id}`);
    assert.ok(entry.name.trim().length > 0);
    assert.ok(entry.description.trim().length > 0);
  }
}

// 5. Every correspondence table entry has localized texts in RU, UK, EN
for (const lang of SUPPORTED_LANGUAGES) {
  for (const row of CANONICAL_NOTATION_CORRESPONDENCE_TABLE) {
    const entry = (TRANSLATIONS[lang].notationModal.entries as Record<string, { fourCirclesEquiv: string; shadowMapping: string; definition: string }>)[
      row.canonicalId
    ];
    assert.ok(entry, `Missing notation entry localization ${lang}.${row.canonicalId}`);
    assert.ok(entry.fourCirclesEquiv.trim().length > 0);
    assert.ok(entry.shadowMapping.trim().length > 0);
    assert.ok(entry.definition.trim().length > 0);
  }
}

// 6. All presets contain complete RU, UK, EN titles & descriptions without Russian-only chars in UK
for (const preset of EQUILATERAL_PRESETS) {
  assert.ok(preset.titleRu.trim().length > 0);
  assert.ok(preset.titleUk.trim().length > 0);
  assert.ok(preset.titleEn.trim().length > 0);
  assert.ok(preset.descriptionRu.trim().length > 0);
  assert.ok(preset.descriptionUk.trim().length > 0);
  assert.ok(preset.descriptionEn.trim().length > 0);
  assert.ok(!RUSSIAN_ONLY_CHARS.test(preset.titleUk), `Preset ${preset.id} titleUk has RU char`);
  assert.ok(
    !RUSSIAN_ONLY_CHARS.test(preset.descriptionUk),
    `Preset ${preset.id} descriptionUk has RU char`
  );
  assert.equal(getPresetTitle(preset, 'uk'), preset.titleUk);
  assert.equal(getPresetDescription(preset, 'uk'), preset.descriptionUk);
}

// 7. Mathematical symbols O, A, B, a, b, c, T_a, T_b, T_c, S_a, S_b, S_c, E_a, E_b, E_c, △OAB
//    are preserved verbatim across all three languages
for (const lang of SUPPORTED_LANGUAGES) {
  const dict = TRANSLATIONS[lang];
  assert.equal(dict.board.rightTri, '△OAB');
  assert.ok(dict.controls.sideALabel.includes('a = |OA|'));
  assert.ok(dict.controls.sideBLabel.includes('b = |OB|'));
  assert.ok(dict.controls.hypotenuseLabel.includes('c = |AB|'));
  assert.ok(dict.controls.shapeRatioLabel.includes('t = b / a'));
  assert.ok(dict.theorem.subtitle.includes('S_c = S_a + S_b'));
  assert.ok(dict.theorem.areaTa.includes('T_a'));
  assert.ok(dict.theorem.areaTb.includes('T_b'));
  assert.ok(dict.theorem.areaTc.includes('T_c'));
  assert.ok(dict.hover.vertexODetails.includes('O = (0, 0)'));
  assert.ok(dict.hover.eqTa.includes('T_a (△OAE_a)'));
  assert.ok(dict.hover.eqTb.includes('T_b (△OBE_b)'));
  assert.ok(dict.hover.eqTc.includes('T_c (△ABE_c)'));
  assert.equal(dict.board.inscribedCircles, 'K_a,b,c');
  assert.ok(dict.hover.circleKa.includes('K_a'));
  assert.ok(dict.hover.circleKb.includes('K_b'));
  assert.ok(dict.hover.circleKc.includes('K_c'));
  assert.ok(dict.inscribedCircles.rowRadiusKa.includes('K_a') && dict.inscribedCircles.rowRadiusKa.includes('T_a'));
  assert.ok(dict.inscribedCircles.rowRadiusKb.includes('K_b') && dict.inscribedCircles.rowRadiusKb.includes('T_b'));
  assert.ok(dict.inscribedCircles.rowRadiusKc.includes('K_c') && dict.inscribedCircles.rowRadiusKc.includes('T_c'));
  assert.ok(dict.inscribedInvariants['IC-01'].name.includes('r_a, r_b, r_c'));
  assert.ok(dict.inscribedCircles.rowLengthKa.includes('L_a'));
  assert.ok(dict.inscribedCircles.rowLengthKb.includes('L_b'));
  assert.ok(dict.inscribedCircles.rowLengthKc.includes('L_c'));
  assert.ok(dict.inscribedCircles.rowAreaKa.includes('C_a'));
  assert.ok(dict.inscribedCircles.rowAreaKb.includes('C_b'));
  assert.ok(dict.inscribedCircles.rowAreaKc.includes('C_c'));
}

// 8. Language code resolution, fallback handling, and localStorage persistence
assert.equal(resolveLanguageCode('uk'), 'uk');
assert.equal(resolveLanguageCode('uk-UA'), 'uk');
assert.equal(resolveLanguageCode('ua'), 'uk');
assert.equal(resolveLanguageCode('en-US'), 'en');
assert.equal(resolveLanguageCode('ru-RU'), 'ru');
assert.equal(resolveLanguageCode('de'), 'ru');
assert.equal(resolveLanguageCode(null), 'ru');

assert.equal(translateKey('uk', 'brandTitle'), 'Піфагор · Рівносторонні трикутники');
assert.equal(translateKey('unknown', 'brandTitle'), TRANSLATIONS.ru.brandTitle);
assert.equal(translateKey('uk', 'nonexistent.key'), 'nonexistent.key');
assert.equal(getTranslations('uk').verifyButton, 'Перевірка інваріантів');
assert.equal(getTranslations('invalid').verifyButton, TRANSLATIONS.ru.verifyButton);

// Mock localStorage to verify saveLanguage / loadSavedLanguage round-trip
const originalLocalStorage = globalThis.localStorage;
const store = new Map<string, string>();
Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => store.set(k, v),
    removeItem: (k: string) => store.delete(k),
    clear: () => store.clear(),
  },
});
try {
  assert.equal(loadSavedLanguage(), 'ru');
  saveLanguage('uk');
  assert.equal(store.get(LANGUAGE_STORAGE_KEY), 'uk');
  assert.equal(loadSavedLanguage(), 'uk');
  saveLanguage('en');
  assert.equal(loadSavedLanguage(), 'en');
  store.set(LANGUAGE_STORAGE_KEY, 'corrupt-value');
  assert.equal(loadSavedLanguage(), 'ru');
} finally {
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: originalLocalStorage,
  });
}

console.log(
  `[PASS] Trilingual i18n completeness verified: ${ruPaths.length} keys × 3 languages (RU/UK/EN), 0 missing, 0 empty, 0 Russian-only chars in UK, persistence & fallback verified.`
);
