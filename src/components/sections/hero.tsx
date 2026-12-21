import { ArrowRight, TrendingUp } from "lucide-react";
import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import { photoSrc } from "@/content/photos";
import { countryTrends } from "@/content/trends";
import { formatChange } from "@/i18n/format";
import type { SectionProps } from "./types";

export function Hero({ locale, dict }: SectionProps) {
  const t = dict.hero;
  const ghana = countryTrends.find((c) => c.code === "GH")!;

  return (
    <section className="relative overflow-hidden pb-20 pt-28 lg:pb-28 lg:pt-36">
      <div className="pointer-events-none absolute inset-0 bg-spotlight" aria-hidden />

      <div className="container relative grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <p className="mb-6 text-sm text-muted-foreground">{t.kicker}</p>
          <h1 className="font-editorial text-[clamp(2.75rem,7vw,5.75rem)] leading-[0.95] tracking-tight">
            {t.titleLead}
            <span className="mt-2 block text-primary">{t.titleAccent}</span>
          </h1>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">{t.body}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#wall" className={buttonVariants({ size: "lg" })}>
              {t.primaryCta}
              <ArrowRight size={16} aria-hidden className="rtl:-scale-x-100" />
            </a>
            <a href="#waitlist" className={buttonVariants({ size: "lg", variant: "outline" })}>
              {t.secondaryCta}
            </a>
          </div>
        </div>

        <div className="relative h-[440px] sm:h-[560px] lg:col-span-6">
          <div className="absolute end-0 top-0 h-[78%] w-[72%] overflow-hidden rounded-3xl bg-card">
            <Image
              src={photoSrc("printBlazer")}
              alt={dict.alt.printBlazer}
              fill
              preload
              sizes="(min-width: 1024px) 36vw, 72vw"
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-0 start-0 h-[52%] w-[50%] overflow-hidden rounded-3xl border-4 border-background bg-card">
            <Image
              src={photoSrc("smocks")}
              alt={dict.alt.smocks}
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute start-0 top-[10%] rounded-2xl border border-border bg-card px-5 py-4 shadow-xl">
            <p className="text-sm text-muted-foreground">{t.cardLabel}</p>
            <p className="mt-1 font-editorial text-3xl">{dict.categories[ghana.topCategory]}</p>
            <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-primary">
              <TrendingUp size={14} aria-hidden className="rtl:-scale-x-100" />
              {formatChange(locale, ghana.momentum)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
