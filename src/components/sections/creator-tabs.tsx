"use client";

import { Heart } from "lucide-react";
import Image from "next/image";
import { useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface CreatorTab {
  id: string;
  label: string;
  creators: { name: string; detail: string; likes: string; photo: string }[];
}

type Props = { tabs: CreatorTab[]; label: string; likesLabel: string };

/** WAI-ARIA tabs: arrow keys move between tabs, mirrored in right-to-left pages. */
export function CreatorTabs({ tabs, label, likesLabel }: Props) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  function onKeyDown(e: React.KeyboardEvent) {
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
    const step = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key];
    let next: number | undefined;
    if (step) next = (active + step + tabs.length) % tabs.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = tabs.length - 1;
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="inline-flex rounded-full bg-muted p-1">
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${baseId}-tab-${tab.id}`}
            aria-selected={i === active}
            aria-controls={`${baseId}-panel-${tab.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={cn(
              "h-9 rounded-full px-5 text-sm transition-colors",
              i === active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {tabs.map((tab, i) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${baseId}-panel-${tab.id}`}
          aria-labelledby={`${baseId}-tab-${tab.id}`}
          hidden={i !== active}
          className="mt-6"
        >
          <ul className="space-y-2">
            {tab.creators.map((creator) => (
              <li
                key={creator.name}
                className="flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-muted"
              >
                <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-muted">
                  {/* Decorative: the name next to it already identifies the creator. */}
                  <Image src={creator.photo} alt="" fill sizes="56px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-lg font-medium">{creator.name}</p>
                  <p className="text-sm text-muted-foreground">{creator.detail}</p>
                </div>
                <p className="flex shrink-0 items-center gap-1.5 font-mono">
                  <Heart size={13} aria-hidden className="fill-current text-accent" />
                  {creator.likes}
                  <span className="sr-only">{likesLabel}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
