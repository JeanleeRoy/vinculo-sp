import { BadRequestException } from '@nestjs/common';

export interface Page {
  skip: number;
  take: number;
}

function isPositiveInteger(value: string): boolean {
  return typeof value === 'string' && /^[1-9]\d*$/.test(value);
}

export function parsePagination(page?: string, limit?: string): Page | undefined {
  if (page === undefined && limit === undefined) return undefined;

  const pageNumber = page ?? '1';
  const pageSize = limit ?? '20';
  if (!isPositiveInteger(pageNumber) || !isPositiveInteger(pageSize)) {
    throw new BadRequestException('Invalid page or limit');
  }

  const take = Number(pageSize);
  const skip = (Number(pageNumber) - 1) * take;
  if (take > 100 || !Number.isSafeInteger(skip)) {
    throw new BadRequestException('Invalid page or limit');
  }
  return { take, skip };
}
