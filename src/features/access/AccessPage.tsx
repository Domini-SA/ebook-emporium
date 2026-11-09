import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';

import { access, DEMO_EMAIL } from '@/shared/content';
import { Button, ButtonLink, cn, container, Field, Spinner } from '@/shared/design-system';
import { cascade, cascadeItem, duration, easing } from '@/shared/motion/tokens';
import { navigate, useLocation } from '@/shared/router';

import { Downloads } from './Downloads';
import { clearSession, libraryTitles, readSession, writeSession, type Session } from './session';

type View = 'signIn' | 'sent' | 'expired' | 'pending' | 'library';

/**
 * Entrada (link mágico, sem conta nem senha) e biblioteca. Estados de demonstração por URL:
 * ?token=demo (link válido) · ?token=expired · ?order=pending · ?files=preparing · ?download=fail.
 */
export function AccessPage() {
  const { search } = useLocation();
  const [, setSignedOut] = useState(0);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const token = search.get('token');
  const pending = search.get('order') === 'pending';

  // Link mágico válido: abre a sessão e tira o token da URL (não fica no histórico).
  useEffect(() => {
    if (token !== 'demo') return;
    writeSession(sentTo ?? readSession()?.email ?? DEMO_EMAIL);
    navigate('/access', { replace: true });
  }, [token, sentTo]);

  // A sessão é relida a cada render: o link mágico pode tê-la acabado de gravar.
  const current = readSession();
  let view: View = 'signIn';
  if (token === 'expired') view = 'expired';
  else if (pending) view = 'pending';
  else if (current) view = 'library';
  else if (sentTo) view = 'sent';

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={view}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: duration.fast } }}
      >
        {view === 'signIn' && <SignIn onSent={setSentTo} />}
        {view === 'sent' && (
          <Split title={access.sent.title} body={access.sent.body}>
            <ButtonLink href="/access?token=demo" variant="dark" arrow>
              {access.sent.demo}
            </ButtonLink>
            <Button variant="outline" onClick={() => setSentTo(null)}>
              {access.sent.other}
            </Button>
          </Split>
        )}
        {view === 'expired' && (
          <Split title={access.expired.title} body={access.expired.body}>
            <ButtonLink href="/access" variant="dark" arrow>
              {access.expired.cta}
            </ButtonLink>
          </Split>
        )}
        {view === 'pending' && <Pending />}
        {view === 'library' && current && (
          <Library
            session={current}
            preparing={search.get('files') === 'preparing'}
            fail={search.get('download') === 'fail'}
            onSignOut={() => {
              clearSession();
              setSentTo(null);
              setSignedOut((n) => n + 1);
            }}
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
}

/** Duas colunas (06): bloco azul "Your books are one email away." | conteúdo. 390: bloco curto em cima. */
function Split({ title, body, children }: { title: string; body: ReactNode; children?: ReactNode }) {
  return (
    <main id="content" className="grid md:min-h-[34rem] md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <div className="on-color flex items-end bg-block-blue px-4 py-8 text-on-dark md:items-center md:px-8 md:py-16 lg:pl-[max(3rem,calc(50vw-42.75rem))]">
        <div>
          <p className="label text-block-yellow">{access.eyebrow}</p>
          <p className="mt-3 max-w-[30rem] display text-display-m">{access.signIn.lead}</p>
        </div>
      </div>
      <motion.div
        className="px-4 py-10 md:px-10 md:py-16 lg:pr-[max(3rem,calc(50vw-42.75rem))]"
        variants={cascade}
        initial="hidden"
        animate="shown"
      >
        <div className="max-w-[28rem]">
          <motion.h1 variants={cascadeItem} className="display text-h1">
            {title}
          </motion.h1>
          <motion.div variants={cascadeItem} className="mt-4 text-body-m">
            {body}
          </motion.div>
          {children && (
            <motion.div variants={cascadeItem} className="mt-7 flex flex-col gap-3 sm:flex-row">
              {children}
            </motion.div>
          )}
        </div>
      </motion.div>
    </main>
  );
}

function SignIn({ onSent }: { onSent: (email: string) => void }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError(access.signIn.error);
      input.current?.focus();
      return;
    }
    setSending(true);
    // Resposta neutra, igual para e-mail com ou sem compra (06): não revela quem comprou.
    window.setTimeout(() => onSent(email.trim()), 900);
  }

  return (
    <Split title={access.signIn.title} body={access.signIn.body}>
      <form noValidate onSubmit={submit} className="w-full">
        <Field
          inputRef={input}
          label={access.signIn.label}
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder={access.signIn.placeholder}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError('');
          }}
          readOnly={sending}
          hint={access.signIn.hint}
          error={error}
        />
        <Button type="submit" variant="dark" arrow loading={sending} className="mt-5 w-full">
          {sending ? access.signIn.sending : access.signIn.submit}
        </Button>
        <p className="mt-4 text-body-s font-normal text-ink-soft">{access.signIn.help}</p>
      </form>
    </Split>
  );
}

// Demonstração: depois de 8 s o pagamento "confirma" e a biblioteca abre.
function Pending() {
  useEffect(() => {
    const t = window.setTimeout(() => {
      writeSession(readSession()?.email ?? DEMO_EMAIL);
      navigate('/access', { replace: true });
    }, 8_000);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <Split
      title={access.pending.title}
      body={
        <>
          <p role="status">{access.pending.body}</p>
          <p className="mt-5 flex items-center gap-3 text-body-s">
            <Spinner className="text-primary" />
            {access.pending.checking}
          </p>
        </>
      }
    />
  );
}

function Library({
  session,
  onSignOut,
  preparing: preparingAtStart,
  fail,
}: {
  session: Session;
  onSignOut: () => void;
  preparing: boolean;
  fail: boolean;
}) {
  // "Arquivos sendo preparados": a página se atualiza sozinha quando ficam prontos.
  const [preparing, setPreparing] = useState(preparingAtStart);
  useEffect(() => {
    if (!preparing) return;
    const t = window.setTimeout(() => setPreparing(false), 6_000);
    return () => window.clearTimeout(t);
  }, [preparing]);
  const slugs = libraryTitles();

  return (
    <main id="content" className={cn(container, 'pt-10 pb-16 md:pt-14 md:pb-20')}>
      <motion.div variants={cascade} initial="hidden" animate="shown">
        <motion.h1 variants={cascadeItem} className="display text-display-m text-primary">
          {access.library.title}
        </motion.h1>
        <motion.p variants={cascadeItem} className="mt-2 flex flex-wrap items-center gap-x-2 text-body-s font-normal">
          {access.library.signedIn(session.email)}
          <span aria-hidden>·</span>
          <button
            type="button"
            onClick={onSignOut}
            className="min-h-11 underline underline-offset-4 hover:text-primary"
          >
            {access.library.signOut}
          </button>
        </motion.p>
      </motion.div>

      <AnimatePresence initial={false}>
        {preparing && (
          <motion.div
            className="overflow-hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: duration.base, ease: easing.standard }}
          >
            <p
              role="status"
              className="on-color mt-6 flex gap-3 border-2 border-ink bg-block-yellow px-4 py-3 text-body-m"
            >
              <Spinner className="mt-1" />
              {access.library.preparingNote}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-8">
        {slugs.length ? (
          <Downloads slugs={slugs} preparing={preparing} fail={fail} />
        ) : (
          <div>
            <h2 className="text-h3 font-bold">{access.library.empty}</h2>
            <p className="mt-2 text-body-m">{access.library.emptyBody}</p>
          </div>
        )}
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
        <p className="text-h4 font-bold">{access.library.next}</p>
        <ButtonLink href="/departments" variant="outline" size="sm" arrow>
          {access.library.nextCta}
        </ButtonLink>
      </div>
    </main>
  );
}
