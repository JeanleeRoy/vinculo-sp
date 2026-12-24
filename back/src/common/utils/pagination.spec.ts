import { BadRequestException } from '@nestjs/common';
import { parsePagination } from './pagination';

test('omitting both parameters keeps lists unpaginated', () => {
  expect(parsePagination()).toBeUndefined();
});

test('defaults only the missing parameter', () => {
  expect(parsePagination('3')).toEqual({ skip: 40, take: 20 });
  expect(parsePagination(undefined, '100')).toEqual({ skip: 0, take: 100 });
});

test.each([
  ['0', '10'],
  ['1', '101'],
  ['1.5', '20'],
  ['9007199254740991', '2'],
])('rejects invalid page %s or limit %s', (page, limit) => {
  expect(() => parsePagination(page, limit)).toThrow(BadRequestException);
});
