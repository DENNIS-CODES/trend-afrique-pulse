"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

export interface CountryView {
  code: string;
  name: string;
  city: string;
  category: string;
  change: string;
  weekly: { label: string; value: number; display: string }[];
  photos: { src: string; alt: string }[];
}

type Labels = { picker: string; topCategory: string; thisWeek: string; week: string; topLooks: string };

export function CountryExplorer({ countries, labels }: { countries: CountryView[]; labels: Labels }) {
  const [activeCode, setActiveCode] = useState(countries[0].code);
  const active = countries.find((c) => c.code === activeCode) ?? countries[0];

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <div role="group" aria-label={labels.picker} className="flex flex-wrap gap-2">
          {countries.map((c) => (
            <button
              key={c.code}
              type="button"
              aria-pressed={c.code === active.code}
              onClick={() => setActiveCode(c.code)}
              className={cn(
                "h-10 rounded-full border px-4 text-sm transition-colors",
                c.code === active.code
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground",
              )}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="mt-8 rounded-3xl border border-border bg-card p-6 sm:p-8" aria-live="polite">
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              {active.city}, {active.name}
            </p>
            <p className="text-sm font-medium text-primary">
              {active.change} {labels.thisWeek}
            </p>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">{labels.topCategory}</p>
          <p className="mt-1 font-editorial text-5xl leading-none">{active.category}</p>

          <p id="week-label" className="mt-8 text-sm text-muted-foreground">
            {labels.week}
          </p>
          <ul aria-labelledby="week-label" className="mt-3 space-y-3">
            {active.weekly.map((day) => (
              <li key={day.label} className="grid grid-cols-[4.5rem_1fr_3rem] items-center gap-3 text-sm">
                <span className="text-muted-foreground">{day.label}</span>
                <span className="h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden>
                  <span
                    className="block h-full rounded-full bg-primary transition-[width] duration-700 ease-out motion-reduce:transition-none"
                    style={{ width: `${day.value}%` }}
                  />
                </span>
                <span className="text-end font-mono">{day.display}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="lg:col-span-7">
        <p className="mb-4 text-sm text-muted-foreground">
          {labels.topLooks} · {active.name}
        </p>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {active.photos.map((photo, i) => (
            <li
              key={photo.src}
              className={cn(
                "relative overflow-hidden rounded-2xl bg-card",
                i === 0 ? "col-span-2 aspect-[16/10] sm:row-span-2 sm:aspect-auto" : "aspect-[3/4]",
              )}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={
                  i === 0
                    ? "(min-width: 1024px) 38vw, (min-width: 640px) 66vw, 100vw"
                    : "(min-width: 1024px) 19vw, (min-width: 640px) 33vw, 50vw"
                }
                className="object-cover"
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
