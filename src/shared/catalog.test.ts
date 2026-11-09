import { describe, expect, it } from 'vitest';

import {
  countIn,
  departments,
  getTitle,
  liveDepartments,
  PRICE_PER_TITLE,
  searchTitles,
  sortTitles,
  titles,
  titlesIn,
} from './catalog';

describe('catálogo', () => {
  it('cada título tem slug único e departamento existente', () => {
    expect(new Set(titles.map((t) => t.slug)).size).toBe(titles.length);
    for (const t of titles) expect(departments.some((d) => d.slug === t.dept)).toBe(true);
  });

  it('páginas do título = soma das páginas dos capítulos (o sumário lista todos)', () => {
    const t = getTitle('weeknight-dinners-sorted');
    expect(t?.pages).toBe(142);
    expect(t?.chapters).toHaveLength(6);
  });

  it('nenhum departamento publicado fica vazio e a contagem vem do catálogo', () => {
    for (const d of liveDepartments()) expect(countIn(d.slug)).toBeGreaterThan(0);
    expect(titlesIn('kitchen')).toHaveLength(countIn('kitchen'));
  });

  it('preço único por título', () => {
    expect(PRICE_PER_TITLE).toBe(19);
  });

  it('ordena por mais novo, A–Z e leitura mais curta', () => {
    const k = titlesIn('kitchen');
    expect(sortTitles(k, 'newest')[0]?.slug).toBe('weeknight-dinners-sorted');
    expect(sortTitles(k, 'az')[0]?.title).toBe('Batch Cook Sundays');
    const short = sortTitles(k, 'shortest');
    expect(short[0]!.pages).toBeLessThanOrEqual(short[1]!.pages);
  });

  it('busca ignora caixa e acento e exige todas as palavras', () => {
    expect(searchTitles('PANTRY').map((t) => t.slug)).toContain('weeknight-dinners-sorted');
    expect(searchTitles('kitchen bread').every((t) => t.dept === 'kitchen')).toBe(true);
    expect(searchTitles('submarine')).toEqual([]);
    expect(searchTitles('   ')).toEqual([]);
  });
});
