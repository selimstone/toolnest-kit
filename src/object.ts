const BLOCKED_KEYS = new Set(["__proto__", "prototype", "constructor"]);

export function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (value === null || typeof value !== "object") return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

export function pick<T extends Record<string, unknown>, K extends keyof T>(
  object: T,
  keys: readonly K[],
): Pick<T, K> {
  const output = {} as Pick<T, K>;
  for (const key of keys) {
    if (Object.prototype.hasOwnProperty.call(object, key)) output[key] = object[key];
  }
  return output;
}

export function omit<T extends Record<string, unknown>, K extends keyof T>(
  object: T,
  keys: readonly K[],
): Omit<T, K> {
  const excluded = new Set<PropertyKey>(keys);
  const output = {} as Omit<T, K>;
  for (const key of Object.keys(object) as Array<keyof T>) {
    if (!excluded.has(key)) (output as Record<string, unknown>)[key as string] = object[key];
  }
  return output;
}

export function get<T = unknown>(
  object: unknown,
  path: string | readonly (string | number)[],
  fallback?: T,
): unknown | T {
  const segments: readonly (string | number)[] = Array.isArray(path)
    ? path as readonly (string | number)[]
    : (path as string).replace(/\[(\d+)\]/g, ".$1").split(".");
  let current: unknown = object;
  for (const segment of segments) {
    const key = String(segment);
    if (BLOCKED_KEYS.has(key) || current === null || typeof current !== "object") return fallback;
    if (!Object.prototype.hasOwnProperty.call(current, key)) return fallback;
    current = (current as Record<string, unknown>)[key];
  }
  return current === undefined ? fallback : current;
}

export function deepMerge<T extends Record<string, unknown>>(
  target: T,
  ...sources: Array<Record<string, unknown>>
): T {
  const output: Record<string, unknown> = { ...target };
  for (const source of sources) {
    for (const [key, value] of Object.entries(source)) {
      if (BLOCKED_KEYS.has(key)) continue;
      const existing = output[key];
      if (isPlainObject(existing) && isPlainObject(value)) {
        output[key] = deepMerge(existing, value);
      } else if (Array.isArray(value)) {
        output[key] = value.slice();
      } else if (isPlainObject(value)) {
        output[key] = deepMerge({}, value);
      } else {
        output[key] = value;
      }
    }
  }
  return output as T;
}
