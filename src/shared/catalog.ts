/*
 * Catálogo da loja. Os dados ficam em src/content/catalog.json (arquivo de conteúdo, como pede o 08):
 * o site lê daqui, o servidor de checkout lê o mesmo arquivo para cobrar o preço certo, e
 * scripts/make-samples.py gera os PDFs de amostra a partir dele.
 * FICTÍCIO: todos os títulos, capítulos, páginas e datas são exemplos inventados (09: não existe catálogo real).
 */
import data from '@/content/catalog.json';

export type Tone = 'blue' | 'yellow' | 'red' | 'black' | 'pink';
export type CoverStyle = 'money' | 'kitchen' | 'home' | 'work' | 'travel' | 'hobbies';

export type Department = {
  slug: string;
  name: string;
  blurb: string;
  /** Cor do bloco no mosaico (e do cabeçalho do departamento). */
  tile: Tone;
  /** Cor do bloco atrás da capa na página do título. */
  stage: Tone;
  cover: CoverStyle;
};

export type Chapter = { n: number; title: string; summary: string; pages: number };

export type Title = {
  slug: string;
  dept: string;
  title: string;
  topic: string;
  promise: string;
  added: string;
  updated: string;
  extras: string;
  counter: boolean;
  chapters: Chapter[];
  pages: number;
  fit: string[];
  skip: string[];
  faq?: { q: string; a: string };
  /** Tamanhos estimados dos arquivos, em MB. */
  pdfMb: string;
  epubMb: string;
};

type RawTitle = Omit<Title, 'chapters' | 'pages' | 'counter' | 'pdfMb' | 'epubMb'> & {
  chapters: [string, string, number][];
  counter?: boolean;
};

/** FICTÍCIO: preço único por título (09, item 4). O servidor lê o mesmo valor do JSON. */
export const PRICE_PER_TITLE = data.pricePerTitle;

export const departments = data.departments as Department[];

export const titles: Title[] = (data.titles as RawTitle[]).map((t) => {
  const chapters = t.chapters.map(([title, summary, pages], i) => ({ n: i + 1, title, summary, pages }));
  const pages = chapters.reduce((sum, c) => sum + c.pages, 0);
  return {
    ...t,
    counter: Boolean(t.counter),
    chapters,
    pages,
    pdfMb: (pages * 0.0296).toFixed(1),
    epubMb: (pages * 0.0197).toFixed(1),
  };
});

const bySlug = new Map(titles.map((t) => [t.slug, t]));
const deptBySlug = new Map(departments.map((d) => [d.slug, d]));

export const getTitle = (slug: string) => bySlug.get(slug);
export const getDepartment = (slug: string) => deptBySlug.get(slug);
export const deptOf = (t: Title) => deptBySlug.get(t.dept) as Department;
export const titlesIn = (dept: string) => titles.filter((t) => t.dept === dept);
export const countIn = (dept: string) => titlesIn(dept).length;
/** Só departamentos com títulos publicados aparecem (04). */
export const liveDepartments = () => departments.filter((d) => countIn(d.slug) > 0);
export const topicsIn = (dept: string) => [...new Set(titlesIn(dept).map((t) => t.topic))];
export const counterPicks = () => titles.filter((t) => t.counter);

export type Sort = 'newest' | 'az' | 'shortest';
export function sortTitles(list: Title[], sort: Sort) {
  const copy = [...list];
  if (sort === 'az') return copy.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === 'shortest') return copy.sort((a, b) => a.pages - b.pages || a.title.localeCompare(b.title));
  return copy.sort((a, b) => b.added.localeCompare(a.added));
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

/** Busca simples no catálogo: todas as palavras precisam aparecer no título, departamento, assunto ou sumário. */
export function searchTitles(query: string) {
  const words = norm(query).split(' ').filter(Boolean);
  if (!words.length) return [];
  return titles.filter((t) => {
    const hay = norm(
      [t.title, deptOf(t).name, t.topic, t.promise, ...t.chapters.map((c) => `${c.title} ${c.summary}`)].join(' '),
    );
    return words.every((w) => hay.includes(w));
  });
}

/** Horas de leitura estimadas (cerca de 45 páginas por hora). */
export const readingHours = (pages: number) => Math.max(1, Math.round(pages / 45));

export const money = (n: number) => `$${n.toFixed(2)}`;
