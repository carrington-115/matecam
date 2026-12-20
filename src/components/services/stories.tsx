"use client";

import { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Section } from "@/components/home/section";
import { Button } from "@/components/ui/button";
import { T, useT } from "@/lib/i18n";
import type { ServiceDetail } from "./data";

/** Horizontal, scroll-snapping story cards; each is ~70% of the row on desktop. */
export function CustomerStories({ items }: { items: ServiceDetail["stories"] }) {
  const track = useRef<HTMLDivElement>(null);
  const t = useT();

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: "smooth" });
  };

  return (
    <Section
      tone="tint"
      eyebrow="Customer stories"
      title="In their own words"
      description="How organisations like yours put our work to use."
    >
      <div className="mb-4 flex justify-end gap-2">
        <Button
          variant="outline"
          size="icon"
          aria-label={t("Previous story")}
          onClick={() => scroll(-1)}
        >
          <ChevronLeft />
        </Button>
        <Button
          variant="outline"
          size="icon"
          aria-label={t("Next story")}
          onClick={() => scroll(1)}
        >
          <ChevronRight />
        </Button>
      </div>
      <div
        ref={track}
        tabIndex={0}
        aria-label={t("Customer stories")}
        className="-mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-6 pb-4 [scrollbar-width:thin]"
      >
        {items.map((s) => (
          <article
            key={s.company}
            className="grid shrink-0 basis-[88%] snap-start overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200 md:grid-cols-[2fr_3fr] lg:basis-[70%]"
          >
            <div className="relative min-h-64">
              <Image
                src={s.image}
                alt={`${s.name}, ${s.role} at ${s.company}`}
                fill
                sizes="(min-width: 1024px) 340px, (min-width: 768px) 35vw, 88vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-8">
              <Quote className="size-8 text-brand-300" />
              <p className="mt-4 text-sm font-semibold tracking-widest text-brand-700 uppercase">
                {s.company}
              </p>
              <p className="mt-3 text-lg leading-relaxed text-slate-800">
                <T>{s.story}</T>
              </p>
              <p className="mt-6 font-semibold">{s.name}</p>
              <p className="text-sm text-muted-foreground">
                <T>{s.role}</T>
              </p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
