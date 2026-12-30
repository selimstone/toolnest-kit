export type QueryValue = string | number | boolean | null | undefined;

export function buildUrl(
  base: string,
  query: Record<string, QueryValue | readonly QueryValue[]> = {},
): string {
  const url = new URL(base);
  for (const [key, rawValue] of Object.entries(query)) {
    url.searchParams.delete(key);
    const values: readonly QueryValue[] = Array.isArray(rawValue)
      ? rawValue as readonly QueryValue[]
      : [rawValue as QueryValue];
    for (const value of values) {
      if (value !== null && value !== undefined) url.searchParams.append(key, String(value));
    }
  }
  return url.toString();
}

export function isExternalUrl(value: string, base: string): boolean {
  try {
    return new URL(value, base).origin !== new URL(base).origin;
  } catch {
    return false;
  }
}
