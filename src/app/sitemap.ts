import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (locale: string) => new URL(`/${locale}`, siteUrl).toString();
  const languages = Object.fromEntries(locales.map((l) => [l, url(l)]));

  return locales.map((locale) => ({
    url: url(locale),
    changeFrequency: "weekly",
    alternates: { languages },
  }));
}
