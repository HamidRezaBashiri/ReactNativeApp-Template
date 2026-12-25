type ResetFn = () => void;

const resetters = new Set<ResetFn>();

export function registerResettableStore(reset: ResetFn): () => void {
  resetters.add(reset);
  return () => {
    resetters.delete(reset);
  };
}

export function resetAllRegisteredStores(): void {
  for (const reset of resetters) {
    reset();
  }
}
