import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { FaqSection } from "@/components/home/faq";
import { Section } from "@/components/home/section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { T } from "@/lib/i18n";
import type { ServiceDetail } from "./data";

// Placeholder customer logos (brand marks from Simple Icons). Replace with
// the logos of real customers, with their permission, before launch.
const logos = [
  { name: "Spotify", src: "/logos/spotify.svg" },
  { name: "Airbnb", src: "/logos/airbnb.svg" },
  { name: "Shopify", src: "/logos/shopify.svg" },
  { name: "Stripe", src: "/logos/stripe.svg" },
  { name: "Notion", src: "/logos/notion.svg" },
  { name: "Dropbox", src: "/logos/dropbox.svg" },
];

export function CustomerLogos({ sub }: { sub: string }) {
  return (
    <section className="border-y border-slate-200 bg-white py-14">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          <T>Trusted by teams that ship</T>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          <T>{sub}</T>
        </p>
        <ul className="mt-10 grid grid-cols-2 items-center justify-items-center gap-x-8 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {logos.map((l) => (
            <li key={l.name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={l.src}
                alt={l.name}
                width={120}
                height={32}
                className="h-8 w-28 object-contain opacity-80"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Benefits({ items }: { items: ServiceDetail["benefits"] }) {
  return (
    <Section
      eyebrow="Benefits"
      title="What you gain"
      description="Real, measurable outcomes, not just deliverables."
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {items.map((b) => (
          <div
            key={b.title}
            className="flex gap-4 rounded-xl border border-slate-200 bg-white p-6"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
              <Check className="size-5" />
            </span>
            <div>
              <h3 className="text-lg font-semibold">
                <T>{b.title}</T>
              </h3>
              <p className="mt-1 text-muted-foreground">
                <T>{b.text}</T>
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Offerings({ items }: { items: ServiceDetail["tools"] }) {
  return (
    <Section
      tone="tint"
      eyebrow="Tools you get"
      title="What you take away from working with us"
      description="Practical tools and sessions that make progress visible from the very first week."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((t) => (
          <article
            key={t.title}
            className="overflow-hidden rounded-xl bg-white ring-1 ring-slate-200 transition-all hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={t.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 272px, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <h3 className="font-semibold">
                <T>{t.title}</T>
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                <T>{t.text}</T>
              </p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function ServiceFaq({ items }: { items: ServiceDetail["faqs"] }) {
  return <FaqSection items={items} title="Questions about this service" />;
}

export function ServiceCta({ title }: { title?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-900 py-24 text-center text-white">
      {/* Background design: soft grid, glow and concentric rings */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(255_255_255/0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.07)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
      />
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 -z-10 size-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/30 blur-3xl"
      />
      <svg
        aria-hidden
        viewBox="0 0 800 800"
        className="absolute top-1/2 left-1/2 -z-10 size-[56rem] max-w-none -translate-x-1/2 -translate-y-1/2 text-white/15"
        fill="none"
        stroke="currentColor"
      >
        <circle cx="400" cy="400" r="160" />
        <circle cx="400" cy="400" r="260" />
        <circle cx="400" cy="400" r="360" />
        <circle cx="400" cy="400" r="390" strokeDasharray="4 10" />
      </svg>
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-5xl">
          <T>{title ?? "Ready to talk about your project?"}</T>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-brand-100/85">
          <T>
            Book a free conversation with one of our consultants. You will leave with honest advice and a clear next step, with no obligation.
          </T>
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 bg-white px-5 text-base text-brand-900 hover:bg-brand-100",
            )}
          >
            <T>Book an appointment</T> <ArrowRight data-icon="inline-end" />
          </Link>
          <Link
            href="/services"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 border-white/40 bg-transparent px-5 text-base text-white hover:bg-white/10 hover:text-white",
            )}
          >
            <T>See other services</T>
          </Link>
        </div>
      </div>
    </section>
  );
}
