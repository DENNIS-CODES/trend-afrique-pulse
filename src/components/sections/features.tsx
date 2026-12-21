import { Eyebrow } from "@/components/ui/eyebrow";
import { formatIndex } from "@/i18n/format";
import { revealDelay } from "@/lib/utils";
import type { SectionProps } from "./types";

export function Features({ locale, dict }: SectionProps) {
  const t = dict.features;

  return (
    <section className="border-t border-border py-24 lg:py-32">
      <div className="container">
        <header className="mb-14 max-w-2xl">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 className="mt-4 font-editorial text-[clamp(2.5rem,5vw,4.25rem)] leading-tight">{t.title}</h2>
        </header>

        <ul className="grid gap-4 sm:grid-cols-2">
          {t.items.map((item, i) => (
            <li
              key={item.title}
              data-reveal
              style={revealDelay(i * 80)}
              className="flex min-h-72 flex-col justify-between rounded-3xl border border-border bg-card p-8 transition-colors hover:border-primary/50 sm:p-10"
            >
              <p className="font-mono text-sm text-primary">{formatIndex(locale, i + 1)}</p>
              <div className="mt-12">
                <h3 className="font-editorial text-[clamp(2rem,3.5vw,3rem)] leading-[1.05]">{item.title}</h3>
                <p className="mt-4 max-w-sm text-lg leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
