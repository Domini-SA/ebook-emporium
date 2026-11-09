import { useEffect, useRef, useState, type FormEvent } from 'react';

import { searchTitles } from '@/shared/catalog';
import { search as copy } from '@/shared/content';
import { AisleMosaic, Button, cn, container } from '@/shared/design-system';
import { navigate, useLocation } from '@/shared/router';
import { SearchIcon } from '@/shell/Nav';

import { TitleGrid } from './parts';

/*
 * Busca no catálogo (04). Sem resultado: "Nothing on the shelf for that yet." + departamentos.
 * Vindo do menu mobile sem termo, o campo já recebe o foco.
 */
export function SearchPage() {
  const { search } = useLocation();
  const q = (search.get('q') ?? '').trim();
  const [draft, setDraft] = useState(q);
  const input = useRef<HTMLInputElement>(null);
  const results = q ? searchTitles(q) : [];

  useEffect(() => {
    if (!q) input.current?.focus();
  }, [q]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    navigate(`/search?q=${encodeURIComponent(draft.trim())}`, { replace: true });
  };

  return (
    <main id="content" className={cn(container, 'min-h-[60svh] pt-8 pb-16 md:pt-12 md:pb-24')}>
      <p className="label">{copy.eyebrow}</p>
      <h1 className="mt-3 display text-display-m text-primary">{q ? copy.results(results.length, q) : copy.title}</h1>

      <form role="search" onSubmit={submit} className="mt-8 flex max-w-[40rem] flex-col gap-3 sm:flex-row">
        <label htmlFor="search-page-q" className="sr-only">
          {copy.label}
        </label>
        <div className="flex min-h-14 flex-1 items-center gap-3 border-2 border-ink px-4 focus-within:border-primary">
          <SearchIcon className="size-5" />
          <input
            ref={input}
            id="search-page-q"
            type="search"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            className="min-w-0 flex-1 bg-transparent text-body-l focus:outline-none"
          />
        </div>
        <Button type="submit" variant="dark">
          {copy.submit}
        </Button>
      </form>

      {q && results.length > 0 && (
        <section aria-label={copy.results(results.length, q)} className="mt-10">
          <TitleGrid list={results} resetKey={q} />
        </section>
      )}

      {(!q || results.length === 0) && (
        <section aria-labelledby="search-empty" className="mt-12">
          <h2 id="search-empty" role={q ? 'status' : undefined} className="text-h3 font-bold">
            {q ? copy.emptyTitle : copy.prompt}
          </h2>
          {q && <p className="mt-2 text-body-m">{copy.emptyBody}</p>}
          <AisleMosaic className="mt-6 grid-cols-2 md:grid-cols-3" />
        </section>
      )}
    </main>
  );
}
