import { Eyebrow } from "@/components/ui/eyebrow";
import { photoSrc } from "@/content/photos";
import { creators } from "@/content/trends";
import { formatCompact } from "@/i18n/format";
import { CreatorTabs, type CreatorTab } from "./creator-tabs";
import type { SectionProps } from "./types";

export function Creators({ locale, dict }: SectionProps) {
  const t = dict.creators;

  const tabs: CreatorTab[] = (["new", "featured"] as const).map((id) => ({
    id,
    label: t.tabs[id],
    creators: creators[id].map((c) => ({
      name: c.name,
      detail: `${dict.cities[c.city]} · ${dict.categories[c.category]}`,
      likes: formatCompact(locale, c.likes),
      photo: photoSrc(c.photo),
    })),
  }));

  return (
    <section className="border-t border-border py-24 lg:py-32">
      <div className="container grid items-start gap-14 lg:grid-cols-2">
        <div>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 className="mt-4 font-editorial text-[clamp(2.5rem,5vw,4.25rem)] leading-tight">{t.title}</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">{t.body}</p>
        </div>
        <div data-reveal className="rounded-3xl border border-border bg-card p-6 sm:p-8">
          <CreatorTabs tabs={tabs} label={t.tabsLabel} likesLabel={dict.wall.likes} />
          <p className="mt-6 border-t border-border pt-5 text-center text-sm text-muted-foreground">{t.curatedBy}</p>
        </div>
      </div>
    </section>
  );
}
