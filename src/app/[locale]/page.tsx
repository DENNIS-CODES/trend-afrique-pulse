import { notFound } from "next/navigation";
import { Countries } from "@/components/sections/countries";
import { Creators } from "@/components/sections/creators";
import { Features } from "@/components/sections/features";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Statement } from "@/components/sections/statement";
import { TrendWall } from "@/components/sections/trend-wall";
import { Waitlist } from "@/components/sections/waitlist";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const props = { locale, dict };

  return (
    <>
      <Hero {...props} />
      <Statement {...props} />
      <TrendWall {...props} />
      <Countries {...props} />
      <HowItWorks {...props} />
      <Features {...props} />
      <Creators {...props} />
      <Waitlist {...props} />
    </>
  );
}
