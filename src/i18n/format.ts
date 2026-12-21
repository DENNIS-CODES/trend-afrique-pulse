import type { Locale } from "./config";

/*
 * Numbers and country names come from Intl rather than the dictionaries,
 * so each locale gets its own digits, separators and spelling for free
 * ("12K" in English, "12 k" in French, "١٢ ألف" in Arabic).
 *
 * These run on the server only. Client components receive the formatted
 * strings, which avoids hydration mismatches between ICU versions.
 */

export function formatCompact(locale: Locale, value: number): string {
  return new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 }).format(value);
}

export function formatChange(locale: Locale, ratio: number): string {
  return new Intl.NumberFormat(locale, { style: "percent", signDisplay: "exceptZero" }).format(ratio);
}

export function formatPercent(locale: Locale, value: number): string {
  return new Intl.NumberFormat(locale, { style: "percent" }).format(value / 100);
}

/** Two-digit step number: "01" in English, "٠١" in Arabic. */
export function formatIndex(locale: Locale, n: number): string {
  return new Intl.NumberFormat(locale, { minimumIntegerDigits: 2 }).format(n);
}

export function countryName(locale: Locale, code: string): string {
  return new Intl.DisplayNames([locale], { type: "region" }).of(code) ?? code;
}
