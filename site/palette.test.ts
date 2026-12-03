import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const charcoal = '#141210';
const cream = '#ede6da';
const muted = '#a39b8f';
const tag = '#cfc7ba';
const amber = '#ffb340';
const hoverInk = '#3a2a20';

const channel = (value: number): number => {
  const s = value / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};

const luminance = (hex: string): number => {
  const n = Number.parseInt(hex.slice(1), 16);
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
};

const contrast = (a: string, b: string): number => {
  const [first, second] = [luminance(a), luminance(b)];
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
};

// Every text/background pair the stylesheet uses.
const textPairs: [string, string, string][] = [
  ['cream text on charcoal page', cream, charcoal],
  ['muted text on charcoal page', muted, charcoal],
  ['tag text on charcoal page', tag, charcoal],
  ['amber numbers and hover links on charcoal page', amber, charcoal],
  ['charcoal text on amber (button, judo band, intro, row fill)', charcoal, amber],
  ['hover-ink text on amber row fill', hoverInk, amber],
  ['charcoal text on cream button hover', charcoal, cream],
];

// Display text of 24 px or more only needs 3:1; the outline year is the one use.
const displayPairs: [string, string, string][] = [['outline year stroke on amber', charcoal, amber]];

describe('palette contrast', () => {
  test.each(textPairs)('%s is at least 4.5:1', (_name, foreground, background) => {
    expect(contrast(foreground, background)).toBeGreaterThanOrEqual(4.5);
  });

  test.each(displayPairs)('%s is at least 3:1', (_name, foreground, background) => {
    expect(contrast(foreground, background)).toBeGreaterThanOrEqual(3);
  });

  test('contrast formula matches the known black on white ratio of 21:1', () => {
    expect(contrast('#000000', '#ffffff')).toBeCloseTo(21, 5);
  });

  test('stylesheet only uses colours from the checked palette', () => {
    const css = readFileSync(join(import.meta.dir, 'styles.css'), 'utf8');
    const used = new Set((css.match(/#[0-9a-fA-F]{6}\b/g) ?? []).map((hex) => hex.toLowerCase()));
    // Borders and rules are not text; they are listed so any new colour must be added on purpose.
    const decorative = ['#2b2723', '#4a443d'];
    const allowed = new Set([charcoal, cream, muted, tag, amber, hoverInk, ...decorative]);
    expect([...used].filter((hex) => !allowed.has(hex))).toEqual([]);
  });

  test('no red or green hues are used', () => {
    const css = readFileSync(join(import.meta.dir, 'styles.css'), 'utf8');
    const hexes = (css.match(/#[0-9a-fA-F]{6}\b/g) ?? []).map((hex) => Number.parseInt(hex.slice(1), 16));
    const strongRedOrGreen = hexes.filter((n) => {
      const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      return (r > 150 && g < 90 && b < 90) || (g > 150 && r < 90 && b < 90);
    });
    expect(strongRedOrGreen).toEqual([]);
  });
});
