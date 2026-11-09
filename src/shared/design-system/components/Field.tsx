import { useId, type InputHTMLAttributes, type Ref } from 'react';

import { cn } from '../cn';

export function ErrorIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={cn('size-4 shrink-0', className)} fill="none" stroke="currentColor">
      <path d="M10 2.5 18.5 17h-17Z" strokeWidth="1.75" strokeLinejoin="round" />
      <path d="M10 8v4.5M10 14.5v1" strokeWidth="1.75" />
    </svg>
  );
}

/*
 * Field (07): rótulo sempre visível acima, borda 2 px, foco 3 px + anel. Erro: ícone + texto + borda,
 * ligado ao campo por aria-describedby.
 */
export function Field({
  label,
  hint,
  error,
  className,
  inputRef,
  ...input
}: {
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  inputRef?: Ref<HTMLInputElement>;
} & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  const describedBy = error ? `${id}-err` : hint ? `${id}-hint` : undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="block label">
        {label}
      </label>
      <input
        id={id}
        ref={inputRef}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          'mt-2 block min-h-14 w-full border-2 bg-bg px-4 text-body-m text-ink transition-colors duration-(--motion-duration-fast) placeholder:font-normal placeholder:text-ink-soft read-only:bg-surface focus:border-primary disabled:border-disabled disabled:bg-surface',
          error ? 'border-error' : 'border-ink',
        )}
        {...input}
      />
      {error ? (
        <p id={`${id}-err`} className="mt-2 flex items-center gap-2 text-body-s text-error">
          <ErrorIcon />
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-2 text-body-s font-normal text-ink-soft">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
