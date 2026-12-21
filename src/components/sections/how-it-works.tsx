import { Heart } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { StatusBadge } from "@/components/ui/status-badge";
import { categoryByCity, citySnapshot, signalStages } from "@/content/trends";
import { formatCompact, formatIndex, formatPercent } from "@/i18n/format";
import { cn } from "@/lib/utils";
import type { SectionProps } from "./types";

export function HowItWorks({ locale, dict }: SectionProps) {
  const t = dict.how;
  const visuals = [
    <SignalVisual key="signal" locale={locale} dict={dict} />,
    <CityVisual key="city" dict={dict} />,
    <ShareVisual key="share" locale={locale} dict={dict} />,
  ];

  return (
    <section id="how" className="scroll-mt-20 border-t border-border py-24 lg:py-32">
      <div className="container">
        <Eyebrow>{t.eyebrow}</Eyebrow>
        <ol className="mt-6 divide-y divide-border">
          {t.beats.map((beat, i) => (
            <li key={beat.title} className="grid items-center gap-10 py-14 lg:grid-cols-2 lg:gap-20">
              <div data-reveal className={cn(i % 2 === 1 && "lg:order-last")}>
                <p className="font-mono text-sm text-primary">{formatIndex(locale, i + 1)}</p>
                <h3 className="mt-4 font-editorial text-[clamp(2rem,4vw,3.25rem)] leading-tight">{beat.title}</h3>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">{beat.body}</p>
              </div>
              <div data-reveal className="rounded-3xl border border-border bg-card p-6 sm:p-8">
                {visuals[i]}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** One look's likes at three stages, largest last. */
function SignalVisual({ locale, dict }: SectionProps) {
  const max = Math.max(...signalStages.map((s) => s.likes));
  return (
    <div>
      <p className="font-editorial text-2xl">{dict.categories.ankara}</p>
      <ul className="mt-6 space-y-5">
        {signalStages.map((stage) => (
          <li key={stage.status}>
            <div className="flex items-center justify-between">
              <StatusBadge status={stage.status} label={dict.status[stage.status]} />
              <span className="flex items-center gap-1.5 font-mono text-lg">
                <Heart size={14} aria-hidden className="fill-current text-accent" />
                {formatCompact(locale, stage.likes)}
                <span className="sr-only">{dict.wall.likes}</span>
              </span>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-muted" aria-hidden>
              <div className="h-full rounded-full bg-foreground" style={{ width: `${(stage.likes / max) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CityVisual({ dict }: { dict: SectionProps["dict"] }) {
  return (
    <table className="w-full text-start">
      <caption className="mb-4 text-start text-sm text-muted-foreground">{dict.how.snapshotCaption}</caption>
      <tbody className="divide-y divide-border">
        {citySnapshot.map((row) => (
          <tr key={row.city}>
            <th scope="row" className="py-4 text-start font-normal text-muted-foreground">
              {dict.cities[row.city]}
            </th>
            <td className="py-4 font-editorial text-2xl">{dict.categories[row.category]}</td>
            <td className="py-4 text-end">
              <StatusBadge status={row.status} label={dict.status[row.status]} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function ShareVisual({ locale, dict }: SectionProps) {
  return (
    <figure>
      <figcaption className="text-sm text-muted-foreground">{dict.how.byCityCaption}</figcaption>
      <ul className="mt-6 space-y-6">
        {categoryByCity.map((row) => (
          <li key={row.city}>
            <div className="flex items-baseline justify-between">
              <span className="font-editorial text-2xl">{dict.cities[row.city]}</span>
              <span className="font-mono text-lg">{formatPercent(locale, row.share)}</span>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-muted" aria-hidden>
              <div className="h-full rounded-full bg-primary" style={{ width: `${row.share}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}
