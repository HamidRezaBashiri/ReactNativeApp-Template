export function restartApp(): void {
  const win = (globalThis as { location?: { reload?: () => void } }).location;
  win?.reload?.();
}
