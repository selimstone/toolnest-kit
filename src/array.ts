export function chunk<T>(items: readonly T[], size: number): T[][] {
  if (!Number.isInteger(size) || size <= 0) {
    throw new RangeError("Chunk size must be a positive integer.");
  }
  const output: T[][] = [];
  for (let index = 0; index < items.length; index += size) {
    output.push(items.slice(index, index + size));
  }
  return output;
}

export function unique<T>(items: readonly T[]): T[] {
  return [...new Set(items)];
}

export function compact<T>(items: readonly (T | null | undefined | false | 0 | "")[]): T[] {
  return items.filter(Boolean) as T[];
}

export function groupBy<T, K extends PropertyKey>(
  items: readonly T[],
  getKey: (item: T, index: number) => K,
): Record<K, T[]> {
  const groups = Object.create(null) as Record<K, T[]>;
  items.forEach((item, index) => {
    const key = getKey(item, index);
    (groups[key] ??= []).push(item);
  });
  return groups;
}
