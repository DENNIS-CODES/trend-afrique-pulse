import { revealDelay } from "@/lib/utils";
import type { SectionProps } from "./types";

export function Statement({ dict }: SectionProps) {
  const t = dict.statement;

  return (
    <section className="border-y border-border py-28 lg:py-36">
      <div className="container max-w-4xl text-center">
        <p
          data-reveal
          className="font-editorial text-[clamp(2.2rem,5.5vw,4.5rem)] leading-[1.05] text-muted-foreground"
        >
          {t.lead}
        </p>
        <p
          data-reveal
          style={revealDelay(150)}
          className="mt-2 font-editorial text-[clamp(2.2rem,5.5vw,4.5rem)] leading-[1.05] text-primary"
        >
          {t.accent}
        </p>
        <p data-reveal style={revealDelay(300)} className="mx-auto mt-10 max-w-md text-lg text-muted-foreground">
          {t.note}
        </p>
      </div>
    </section>
  );
}
