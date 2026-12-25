export type PendingLinkListener = (url: string) => void;

let pendingUrl: string | null = null;
const listeners = new Set<PendingLinkListener>();

export function setPendingLink(url: string | null): void {
  pendingUrl = url;
  if (url) {
    for (const listener of listeners) {
      listener(url);
    }
  }
}

export function getPendingLink(): string | null {
  return pendingUrl;
}

export function consumePendingLink(): string | null {
  const next = pendingUrl;
  pendingUrl = null;
  return next;
}

export function subscribePendingLink(listener: PendingLinkListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
