import { Eyebrow } from "@/components/ui/eyebrow";
import { photoSrc } from "@/content/photos";
import { countryTrends } from "@/content/trends";
import { countryName, formatChange, formatPercent } from "@/i18n/format";
import { CountryExplorer, type CountryView } from "./country-explorer";
import type { SectionProps } from "./types";

export function Countries({ locale, dict }: SectionProps) {
  const t = dict.countries;

  // Resolve every label and number here on the server; the client
  // component only switches between ready-made views.
  const countries: CountryView[] = countryTrends.map((c) => ({
    code: c.code,
    name: countryName(locale, c.code),
    city: dict.cities[c.city],
    category: dict.categories[c.topCategory],
    change: formatChange(locale, c.momentum),
    weekly: c.weekly.map((value, i) => ({ label: t.days[i], value, display: formatPercent(locale, value) })),
    photos: c.photos.map((key) => ({ src: photoSrc(key), alt: dict.alt[key] })),
  }));

  return (
    <section id="countries" className="scroll-mt-20 border-t border-border py-24 lg:py-32">
      <div className="container">
        <header className="mb-12 max-w-2xl">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 className="mt-4 font-editorial text-[clamp(2.5rem,5vw,4.25rem)] leading-tight">{t.title}</h2>
          <p className="mt-4 text-lg text-muted-foreground">{t.body}</p>
        </header>
        <CountryExplorer
          countries={countries}
          labels={{
            picker: t.pickerLabel,
            topCategory: t.topCategory,
            thisWeek: t.thisWeek,
            week: t.weekLabel,
            topLooks: t.topLooks,
          }}
        />
      </div>
    </section>
  );
}
