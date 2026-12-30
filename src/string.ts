export function slugify(value: string, separator = "-"): string {
  if (typeof value !== "string") throw new TypeError("value must be a string.");
  if (!separator) throw new TypeError("separator cannot be empty.");
  let output = value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, separator);
  while (output.startsWith(separator)) output = output.slice(separator.length);
  while (output.endsWith(separator)) output = output.slice(0, -separator.length);
  return output;
}

export function camelCase(value: string): string {
  const words = wordsFrom(value);
  return words.map((word, index) => index === 0 ? word : capitalize(word)).join("");
}

export function kebabCase(value: string): string {
  return wordsFrom(value).join("-");
}

export function truncate(value: string, length: number, suffix = "…"): string {
  if (!Number.isInteger(length) || length < 0) throw new RangeError("length must be a non-negative integer.");
  if (value.length <= length) return value;
  if (length <= suffix.length) return suffix.slice(0, length);
  return value.slice(0, length - suffix.length).trimEnd() + suffix;
}

export function stripHtml(value: string): string {
  return value
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, " ")
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function wordsFrom(value: string): string[] {
  return value
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .match(/[a-z0-9]+/g) ?? [];
}

function capitalize(value: string): string {
  return value.length === 0 ? value : value[0]!.toUpperCase() + value.slice(1);
}
