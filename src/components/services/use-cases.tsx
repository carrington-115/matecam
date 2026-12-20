"use client";

import { useState } from "react";
import Image from "next/image";
import { Section } from "@/components/home/section";
import { cn } from "@/lib/utils";
import { T } from "@/lib/i18n";
import type { ServiceDetail } from "./data";

/**
 * "How teams use this service": a list on the left whose active item shows a
 * progress bar filling up. When it completes, the next item loads and its
 * image fades in on the right. Hover pauses it; clicking jumps to an item.
 * With reduced motion the bar is static and users step through by clicking.
 */
export function UseCases({ items }: { items: ServiceDetail["uses"] }) {
  const [active, setActive] = useState(0);

  return (
    <Section
      eyebrow="How teams use it"
      title="From first conversation to lasting results"
      description="Four ways our customers put this service to work."
    >
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <ol className="space-y-3">
          {items.map((it, i) => {
            const isActive = i === active;
            return (
              <li key={it.title}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "group relative w-full overflow-hidden rounded-xl border p-5 text-left transition-colors",
                    isActive
                      ? "border-brand-200 bg-brand-50"
                      : "border-slate-200 bg-white hover:bg-slate-50",
                  )}
                >
                  <span className="flex items-center gap-4">
                    <span
                      className={cn(
                        "flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors",
                        isActive
                          ? "bg-brand-700 text-white"
                          : "bg-slate-100 text-slate-600",
                      )}
                    >
                      {i + 1}
                    </span>
                    <span className="text-lg font-semibold">
                      <T>{it.title}</T>
                    </span>
                  </span>
                  <span
                    className={cn(
                      "grid transition-all duration-500",
                      isActive
                        ? "mt-3 grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <span className="overflow-hidden pl-12 text-muted-foreground">
                      <T>{it.text}</T>
                    </span>
                  </span>
                  {isActive && (
                    <span
                      aria-hidden
                      className="absolute inset-x-0 bottom-0 h-1 bg-brand-100"
                    >
                      <span
                        key={`bar-${i}`}
                        onAnimationEnd={() =>
                          setActive((a) => (a + 1) % items.length)
                        }
                        className="block h-full w-full bg-brand-600 motion-safe:w-0 motion-safe:animate-[usecase-progress_6s_linear_forwards] motion-safe:group-hover:[animation-play-state:paused]"
                      />
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ol>

        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100 shadow-xl ring-1 shadow-slate-900/10 ring-slate-200">
          {items.map((it, i) => (
            <Image
              key={it.image}
              src={it.image}
              alt={i === active ? it.title : ""}
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className={cn(
                "object-cover transition-all duration-700 ease-out",
                i === active ? "scale-100 opacity-100" : "scale-105 opacity-0",
              )}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
