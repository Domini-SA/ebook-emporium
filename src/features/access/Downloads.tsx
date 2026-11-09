import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

import { deptOf, getTitle } from '@/shared/catalog';
import { access } from '@/shared/content';
import { Arrow, Button, Check, cn, Cover, ErrorIcon, Spinner } from '@/shared/design-system';
import { duration, easing, gridItem, gridList } from '@/shared/motion/tokens';
import { Link } from '@/shared/router';

type Status = 'idle' | 'starting' | 'done' | 'failed';

/**
 * Botão de download (simulado). Na versão real o link é assinado e baixa direto; aqui mostra o estado.
 * `fail` simula o download sem conexão (?download=fail).
 */
function DownloadButton({
  label,
  a11y,
  fail,
  disabled,
}: {
  label: string;
  a11y: string;
  fail: boolean;
  disabled: boolean;
}) {
  const [status, setStatus] = useState<Status>('idle');
  const text = {
    idle: label,
    starting: access.library.starting,
    done: access.library.done,
    failed: access.library.failed,
  }[status];
  const run = () => {
    if (status === 'starting') return;
    setStatus('starting');
    window.setTimeout(() => setStatus(fail ? 'failed' : 'done'), 1000);
  };
  return (
    <div>
      <Button
        variant="outline"
        size="sm"
        onClick={run}
        disabled={disabled}
        aria-label={a11y}
        className={cn(
          'w-full min-w-[12.5rem] justify-between sm:w-auto',
          status === 'failed' && 'border-error text-error',
        )}
      >
        <span className="sr-only" aria-live="polite">
          {status !== 'idle' ? text : ''}
        </span>
        <span aria-hidden className="flex items-center gap-2">
          {status === 'starting' && <Spinner />}
          {status === 'done' && <Check />}
          {status === 'failed' && <ErrorIcon />}
          {text}
        </span>
        {status === 'idle' && <Arrow />}
      </Button>
      <AnimatePresence initial={false}>
        {status === 'failed' && (
          <motion.p
            role="alert"
            className="mt-2 max-w-[26rem] text-body-s text-error"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: duration.fast, ease: easing.standard }}
          >
            {access.library.failNote}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Lista de títulos com download de PDF e EPUB (06: /thanks e biblioteca). */
export function Downloads({
  slugs,
  preparing = false,
  fail = false,
}: {
  slugs: string[];
  preparing?: boolean;
  fail?: boolean;
}) {
  return (
    <motion.ul variants={gridList} initial="hidden" animate="shown" className="border-t-2 border-ink">
      {slugs.map((slug) => {
        const t = getTitle(slug);
        if (!t) return null;
        return (
          <motion.li
            key={slug}
            variants={gridItem}
            className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-x-4 gap-y-3 border-b-2 border-ink py-4 lg:grid-cols-[3.5rem_minmax(0,1fr)_auto]"
          >
            <Link href={`/title/${t.slug}`} tabIndex={-1} aria-hidden>
              <Cover title={t} decorative />
            </Link>
            <div className="min-w-0">
              <p className="label text-[0.75rem] text-primary">{deptOf(t).name}</p>
              <h3 className="text-h4 font-bold">{t.title}</h3>
              {preparing ? (
                <p className="mt-0.5 flex items-center gap-2 text-body-s font-normal text-ink-soft">
                  <Spinner className="size-3" />
                  {access.library.preparing}
                </p>
              ) : (
                <p className="mt-0.5 text-body-s font-normal text-ink-soft">{access.library.ready}</p>
              )}
            </div>
            <div className="col-span-2 flex flex-col gap-2 sm:flex-row lg:col-span-1">
              <DownloadButton
                label={access.library.downloadPdf(t.pdfMb)}
                a11y={access.library.downloadPdfA11y(t.title)}
                fail={fail}
                disabled={preparing}
              />
              <DownloadButton
                label={access.library.downloadEpub(t.epubMb)}
                a11y={access.library.downloadEpubA11y(t.title)}
                fail={fail}
                disabled={preparing}
              />
            </div>
          </motion.li>
        );
      })}
    </motion.ul>
  );
}
