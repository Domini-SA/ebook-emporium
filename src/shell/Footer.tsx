import { liveDepartments } from '@/shared/catalog';
import { BRAND, CONTACT, footer } from '@/shared/content';
import { cn, container } from '@/shared/design-system';
import { Link } from '@/shared/router';

const linkCls =
  'inline-flex min-h-11 items-center text-body-m text-on-dark underline-offset-4 hover:underline md:min-h-9';

function Column({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="label text-block-yellow">{title}</h2>
      <ul className="mt-3">
        {links.map((l) => (
          <li key={l.href}>
            {l.href.startsWith('mailto:') || l.href.startsWith('/#') ? (
              <a href={l.href} className={linkCls}>
                {l.label}
              </a>
            ) : (
              <Link href={l.href} className={linkCls}>
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Rodapé (07): bloco preto. Departamentos, ajuda (reembolso, biblioteca, suporte) e a linha legal com o processador.
export function Footer() {
  const depts = liveDepartments().map((d) => ({ href: `/departments/${d.slug}`, label: d.name }));
  return (
    <footer className="on-color bg-block-black text-on-dark">
      <div className={cn(container, 'pt-14 pb-10 md:pt-16')}>
        <div className="grid gap-x-10 gap-y-10 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)]">
          <div>
            <Link href="/" className="inline-flex min-h-11 items-center display text-h2 text-block-yellow">
              {BRAND}
            </Link>
            <p className="mt-2 max-w-[24rem] text-body-m">{footer.tagline}</p>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:max-w-[36rem]">
            <Column title={footer.departments} links={depts} />
            <Column title={footer.help.title} links={footer.help.links} />
            <Column title={footer.shop.title} links={footer.shop.links} />
          </div>
        </div>
        <p className="mt-12 flex flex-wrap items-center gap-x-2 text-body-s font-normal">
          {footer.legal.map((part, i) => (
            <span key={part}>
              {part}
              {i < footer.legal.length - 1 && <span aria-hidden> · </span>}
            </span>
          ))}
          <span aria-hidden>·</span>
          <Link href="/terms" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
            {footer.terms}
          </Link>
          <span aria-hidden>·</span>
          <Link href="/privacy" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
            {footer.privacy}
          </Link>
          <span aria-hidden>·</span>
          <a
            href={`mailto:${CONTACT}`}
            className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
          >
            {CONTACT}
          </a>
        </p>
      </div>
    </footer>
  );
}
