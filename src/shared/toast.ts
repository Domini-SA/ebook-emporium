import { useSyncExternalStore } from 'react';

// Aviso "Added. View cart (n)" no topo, sem tirar a pessoa da página (06, produto). Some sozinho em 5 s.
type Toast = { id: number; title: string } | null;

let current: Toast = null;
let timer: number | undefined;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export const toast = {
  show(title: string) {
    current = { id: Date.now(), title };
    window.clearTimeout(timer);
    timer = window.setTimeout(toast.hide, 5_000);
    emit();
  },
  hide() {
    window.clearTimeout(timer);
    current = null;
    emit();
  },
};

export function useToast() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => current,
    () => null,
  );
}
