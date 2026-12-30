export type DateInput = Date | string | number;

function toValidDate(value: DateInput): Date {
  const date = value instanceof Date ? new Date(value.getTime()) : new Date(value);
  if (Number.isNaN(date.getTime())) throw new RangeError("Invalid date value.");
  return date;
}

export function formatDate(
  value: DateInput,
  options: Intl.DateTimeFormatOptions = { year: "numeric", month: "short", day: "numeric" },
  locale = "en",
): string {
  return new Intl.DateTimeFormat(locale, options).format(toValidDate(value));
}

export function relativeTime(value: DateInput, now: DateInput = Date.now(), locale = "en"): string {
  const difference = toValidDate(value).getTime() - toValidDate(now).getTime();
  const seconds = Math.round(difference / 1000);
  const units: Array<[Intl.RelativeTimeFormatUnit, number]> = [
    ["year", 31_536_000], ["month", 2_592_000], ["week", 604_800],
    ["day", 86_400], ["hour", 3_600], ["minute", 60], ["second", 1],
  ];
  const formatter = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  for (const [unit, unitSeconds] of units) {
    if (Math.abs(seconds) >= unitSeconds || unit === "second") {
      return formatter.format(Math.round(seconds / unitSeconds), unit);
    }
  }
  return formatter.format(0, "second");
}

export function addDays(value: DateInput, days: number): Date {
  if (!Number.isFinite(days)) throw new RangeError("days must be finite.");
  const date = toValidDate(value);
  date.setDate(date.getDate() + days);
  return date;
}

export function startOfDay(value: DateInput): Date {
  const date = toValidDate(value);
  date.setHours(0, 0, 0, 0);
  return date;
}

export function endOfDay(value: DateInput): Date {
  const date = toValidDate(value);
  date.setHours(23, 59, 59, 999);
  return date;
}
