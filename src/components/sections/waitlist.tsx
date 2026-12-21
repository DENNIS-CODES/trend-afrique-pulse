import { Eyebrow } from "@/components/ui/eyebrow";
import type { SectionProps } from "./types";
import { WaitlistForm } from "./waitlist-form";

export function Waitlist({ dict }: SectionProps) {
  const t = dict.waitlist;

  return (
    <section id="waitlist" className="relative scroll-mt-20 overflow-hidden border-t border-border py-28 lg:py-36">
      <div className="pointer-events-none absolute inset-0 bg-spotlight-bottom" aria-hidden />
      <div className="container relative max-w-2xl text-center">
        <Eyebrow>{t.eyebrow}</Eyebrow>
        <h2 className="mt-4 font-editorial text-[clamp(2.75rem,6vw,4.75rem)] leading-none">{t.title}</h2>
        <p className="mx-auto mb-10 mt-5 max-w-md text-lg text-muted-foreground">{t.body}</p>
        <WaitlistForm t={t} />
        <p className="mt-4 text-sm text-muted-foreground">{t.note}</p>
      </div>
    </section>
  );
}
