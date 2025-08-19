type CacheEntry<T> = { value: T; ts: number };

export class SimpleTTLCache<T = unknown> {
  private store = new Map<string, CacheEntry<T>>();
  constructor(private ttlMs = 60_000) {}

  get(key: string): T | undefined {
    const entry = this.store.get(key);
    if (!entry) return undefined;
    if (Date.now() - entry.ts > this.ttlMs) {
      this.store.delete(key);
      return undefined;
    }
    return entry.value;
    }

  set(key: string, value: T) {
    this.store.set(key, { value, ts: Date.now() });
  }
}
