"use client";

import { useParams } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { defaultLocale, isLocale, type Locale } from "@/i18n/config";

// not-found.tsx never receives route params, so it can't load a
// dictionary on the server. It reads the locale on the client instead,
// and keeps its own three strings to avoid shipping whole dictionaries.
const copy: Record<Locale, { title: string; body: string; back: string }> = {
  en: { title: "Page not found", body: "This page doesn't exist or has moved.", back: "Back to TrendWall" },
  fr: { title: "Page introuvable", body: "Cette page n'existe pas ou a été déplacée.", back: "Retour à TrendWall" },
  ar: { title: "الصفحة غير موجودة", body: "هذه الصفحة غير موجودة أو تم نقلها.", back: "العودة إلى TrendWall" },
};

export default function NotFound() {
  const params = useParams<{ locale?: string }>();
  const locale = isLocale(params?.locale) ? params.locale : defaultLocale;
  const t = copy[locale];

  return (
    <section className="container flex min-h-[70vh] flex-col items-center justify-center py-32 text-center">
      <p className="font-mono text-sm text-primary">404</p>
      <h1 className="mt-4 font-editorial text-5xl">{t.title}</h1>
      <p className="mt-4 text-lg text-muted-foreground">{t.body}</p>
      <a href={`/${locale}`} className={buttonVariants({ className: "mt-10" })}>
        {t.back}
      </a>
    </section>
  );
}
