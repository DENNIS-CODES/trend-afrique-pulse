import type { Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";

// Loaded on demand so each locale's copy stays in its own chunk.
const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./dictionaries/en").then((m) => m.en),
};

export function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale]();
}
