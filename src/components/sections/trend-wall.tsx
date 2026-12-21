import { Heart } from "lucide-react";
import Image from "next/image";
import { Eyebrow } from "@/components/ui/eyebrow";
import { StatusBadge } from "@/components/ui/status-badge";
import { photoSrc } from "@/content/photos";
import { cityCountry, wallItems, type TileSize } from "@/content/trends";
import { countryName, formatCompact } from "@/i18n/format";
import { cn } from "@/lib/utils";
import type { SectionProps } from "./types";

const tileClass: Record<TileSize, string> = {
  base: "",
  tall: "row-span-2",
  wide: "col-span-2",
  feature: "col-span-2 row-span-2",
};

const tileSizes: Record<TileSize, string> = {
  base: "(min-width: 1024px) 17vw, (min-width: 768px) 25vw, 50vw",
  tall: "(min-width: 1024px) 17vw, (min-width: 768px) 25vw, 50vw",
  wide: "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw",
  feature: "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw",
};

export function TrendWall({ locale, dict }: SectionProps) {
  const t = dict.wall;
  // "The higher a look sits, the stronger the response": rank by likes.
  const ranked = [...wallItems].sort((a, b) => b.likes - a.likes);

  return (
    <section id="wall" className="scroll-mt-20 py-24 lg:py-32">
      <div className="container">
        <header className="mb-14 max-w-2xl">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 className="mt-4 font-editorial text-[clamp(2.5rem,5vw,4.25rem)] leading-tight">{t.title}</h2>
          <p className="mt-4 text-lg text-muted-foreground">{t.body}</p>
        </header>

        <ol className="grid grid-flow-row-dense auto-rows-[170px] grid-cols-2 gap-3 md:auto-rows-[200px] md:grid-cols-4 lg:grid-cols-6">
          {ranked.map((item) => (
            <li
              key={item.photo}
              data-reveal
              className={cn("group relative overflow-hidden rounded-2xl bg-card", tileClass[item.size])}
            >
              <Image
                src={photoSrc(item.photo)}
                alt={dict.alt[item.photo]}
                fill
                sizes={tileSizes[item.size]}
                className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"
                aria-hidden
              />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <StatusBadge status={item.status} label={dict.status[item.status]} />
                <p
                  className={cn(
                    "mt-3 font-editorial leading-none text-white",
                    item.size === "feature" ? "text-4xl sm:text-5xl" : "text-2xl sm:text-3xl",
                  )}
                >
                  {dict.categories[item.category]}
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 text-sm text-white/90">
                  <span>
                    {dict.cities[item.city]}, {countryName(locale, cityCountry[item.city])}
                  </span>
                  <span className="flex items-center gap-1 font-mono">
                    <Heart size={12} aria-hidden className="fill-current text-accent" />
                    {formatCompact(locale, item.likes)}
                    <span className="sr-only">{t.likes}</span>
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
