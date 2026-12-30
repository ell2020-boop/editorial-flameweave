import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GUARANTEES,
  PACKAGE_TIERS,
  PROJECTS,
  filterProjects,
  getCategoryCounts,
  validateInquiry,
  hasValidationErrors,
  formatInquiryBrief,
  buildWhatsAppInquiryUrl,
  formatProjectCounter,
  wrapIndex,
  getRelativeCarouselOffset,
  getScrollChapter,
  type InquiryFormValues,
} from './portfolio';
import { LANGUAGE_OPTIONS, TRANSLATIONS } from '../i18n/translations';

const baseForm: InquiryFormValues = {
  name: 'Elena Vance',
  phone: '+1 305 555 0192',
  email: 'elena@vancestudio.com',
  service: 'Architecture & Brand Showcase',
  timeline: 'Within 2 weeks',
  message: 'Looking to redesign our architecture firm portfolio.',
  honey: '',
};

test('filterProjects returns all 7 projects for "all" and accurate subsets by category', () => {
  const all = filterProjects(PROJECTS, 'all');
  const business = filterProjects(PROJECTS, 'business');
  const wellness = filterProjects(PROJECTS, 'wellness');

  assert.equal(all.length, 7);
  assert.equal(business.length, 5);
  assert.equal(wellness.length, 2);
  assert.equal(
    wellness.every((p) => p.category === 'wellness'),
    true,
  );
  assert.equal(
    business.every((p) => p.category === 'business'),
    true,
  );
});

test('getCategoryCounts matches filtered totals', () => {
  const counts = getCategoryCounts(PROJECTS);
  assert.deepEqual(counts, { all: 7, business: 5, wellness: 2 });
});

test('validateInquiry accepts valid inputs with or without optional email', () => {
  assert.equal(hasValidationErrors(validateInquiry(baseForm)), false);
  assert.equal(hasValidationErrors(validateInquiry({ ...baseForm, email: '' })), false);
});

test('validateInquiry rejects empty name, invalid phone, and malformed email', () => {
  const errors = validateInquiry({
    ...baseForm,
    name: ' ',
    phone: '123',
    email: 'not-an-email',
  });
  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.name);
  assert.ok(errors.phone);
  assert.ok(errors.email);
});

test('formatInquiryBrief and buildWhatsAppInquiryUrl include key fields safely', () => {
  const brief = formatInquiryBrief(baseForm);
  assert.ok(brief.includes('Elena Vance'));
  assert.ok(brief.includes('Architecture & Brand Showcase'));
  assert.ok(brief.includes('Within 2 weeks'));

  const waUrl = buildWhatsAppInquiryUrl(baseForm);
  assert.ok(waUrl.startsWith('https://wa.me/2349059529299?text='));
  assert.ok(waUrl.includes(encodeURIComponent('Elena Vance')));
});

test('formatProjectCounter pads single digits properly', () => {
  assert.equal(formatProjectCounter(0, 7), '01 / 07');
  assert.equal(formatProjectCounter(6, 7), '07 / 07');
});

test('wrapIndex wraps negative and overflowing indices safely', () => {
  assert.equal(wrapIndex(-1, 7), 6);
  assert.equal(wrapIndex(7, 7), 0);
  assert.equal(wrapIndex(9, 7), 2);
  assert.equal(wrapIndex(3, 0), 0);
});

test('getRelativeCarouselOffset returns shortest signed circular distance', () => {
  assert.equal(getRelativeCarouselOffset(0, 0, 7), 0);
  assert.equal(getRelativeCarouselOffset(1, 0, 7), 1);
  assert.equal(getRelativeCarouselOffset(6, 0, 7), -1);
  assert.equal(getRelativeCarouselOffset(0, 6, 7), 1);
  assert.equal(getRelativeCarouselOffset(5, 0, 7), -2);
});

test('getScrollChapter clamps progress cleanly to valid chapter indices', () => {
  assert.equal(getScrollChapter(-0.2, 3), 0);
  assert.equal(getScrollChapter(0.15, 3), 0);
  assert.equal(getScrollChapter(0.5, 3), 1);
  assert.equal(getScrollChapter(0.9, 3), 2);
  assert.equal(getScrollChapter(1.4, 3), 2);
});

test('formatInquiryBrief includes selectedTier when provided and packages/guarantees stay populated', () => {
  const withTier = formatInquiryBrief({
    ...baseForm,
    selectedTier: 'Multi-Page Brand Site (From $800+)',
  });
  assert.ok(withTier.includes('Package Tier: Multi-Page Brand Site (From $800+)'));
  assert.equal(PACKAGE_TIERS.length, 3);
  assert.ok(PACKAGE_TIERS.every((tier) => tier.startingPrice.startsWith('From $')));
  assert.ok(GUARANTEES.some((g) => g.description.includes('$20')));
});

test('TRANSLATIONS and LANGUAGE_OPTIONS cover all 6 major languages with Arabic RTL', () => {
  assert.equal(LANGUAGE_OPTIONS.length, 6);
  const codes = LANGUAGE_OPTIONS.map((opt) => opt.code);
  assert.deepEqual(codes, ['en', 'es', 'fr', 'ar', 'zh', 'pt']);

  const arOption = LANGUAGE_OPTIONS.find((opt) => opt.code === 'ar');
  assert.equal(arOption?.dir, 'rtl');

  for (const opt of LANGUAGE_OPTIONS) {
    const dict = TRANSLATIONS[opt.code];
    assert.ok(dict, `Missing translation dict for ${opt.code}`);
    assert.ok(dict.nav.work.length > 0);
    assert.ok(dict.hero.headlineStart.length > 0);
    assert.equal(dict.hero.metrics.length, 4);
    assert.equal(dict.story.chapters.length, 3);
    assert.equal(dict.capabilities.services.length, 3);
    assert.equal(dict.capabilities.steps.length, 3);
    assert.equal(dict.capabilities.guarantees.length, 4);
    assert.equal(dict.packages.tiers.length, 3);
    assert.equal(dict.packages.essentials.length, 4);
    assert.equal(dict.about.ownership.length, 4);
    assert.equal(dict.faq.items.length, 5);
    assert.equal(dict.contact.timelines.length, 4);
  }
});

