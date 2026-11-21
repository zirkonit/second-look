export interface IdempotencyStore {
  read<T>(scope: string, key: string): Promise<T | null>;
  write<T>(scope: string, key: string, value: T): Promise<void>;
}

export async function withIdempotency<T>(
  store: IdempotencyStore,
  scope: string,
  key: string,
  handler: () => Promise<T>
): Promise<T> {
  const existing = await store.read<T>(scope, key);
  if (existing !== null) {
    return existing;
  }

  const value = await handler();
  await store.write(scope, key, value);
  return value;
}
