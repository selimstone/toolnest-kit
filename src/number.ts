export function clamp(value: number, min: number, max: number): number {
  if (![value, min, max].every(Number.isFinite)) {
    throw new RangeError("value, min, and max must be finite numbers.");
  }
  if (min > max) throw new RangeError("min cannot be greater than max.");
  return Math.min(max, Math.max(min, value));
}

export function round(value: number, decimalPlaces = 0): number {
  if (!Number.isFinite(value)) throw new RangeError("value must be finite.");
  if (!Number.isInteger(decimalPlaces) || decimalPlaces < 0 || decimalPlaces > 100) {
    throw new RangeError("decimalPlaces must be an integer between 0 and 100.");
  }
  const factor = 10 ** decimalPlaces;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function formatNumber(
  value: number,
  options: Intl.NumberFormatOptions = {},
  locale = "en",
): string {
  return new Intl.NumberFormat(locale, options).format(value);
}

export function formatBytes(bytes: number, decimals = 1): string {
  if (!Number.isFinite(bytes)) throw new RangeError("bytes must be finite.");
  if (!Number.isInteger(decimals) || decimals < 0 || decimals > 20) {
    throw new RangeError("decimals must be an integer between 0 and 20.");
  }
  if (bytes === 0) return "0 Bytes";
  const units = ["Bytes", "KB", "MB", "GB", "TB", "PB"];
  const sign = bytes < 0 ? "-" : "";
  const absolute = Math.abs(bytes);
  const unitIndex = Math.min(Math.floor(Math.log(absolute) / Math.log(1024)), units.length - 1);
  const amount = absolute / 1024 ** unitIndex;
  return sign + amount.toFixed(decimals) + " " + units[unitIndex]!;
}
