import { expect, test } from 'vitest';
import { extractMessageIdFromUrl } from './utils/route.utils.js';
import { flowerPreset } from './presets/flores-amarillas.js';
import { formatDate } from './components/message-card.js';
test('recipient links', () => {
  const id = '01a0c62b-8b9d-70b3-bd46-67c148009047';
  for (const path of ['/m/' + id, '/?id=' + id, '/?m=' + id])
    expect(extractMessageIdFromUrl('https://example.org' + path)).toBe(id);
  expect(extractMessageIdFromUrl('https://example.org/m/' + id.replace('-70', '-40'))).toBeNull();
});
test('Spanish presentation', () => {
  expect(flowerPreset(new URLSearchParams('n=Ana')).message).toBe('¡Feliz día, Ana!');
  expect(formatDate('2026-09-21T12:00:00', ' Fiesta ')).toBe('21 de septiembre · Fiesta');
});
