import Link from "next/link";
import { ArrowRight, ArrowUpRight, Quote } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { T } from "@/lib/i18n";
import { FaqSection } from "./faq";
import { IconBox, Section } from "./section";
import {
  audiences,
  caseStudies,
  faqs,
  reasons,
  services,
  stats,
  steps,
  testimonials,
} from "./content";

const hoverCard =
  "transition-all hover:-translate-y-1 hover:shadow-lg hover:ring-brand-300";

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="What we build"
      title="Software, design and AI for every screen and scale"
      description="Seven core services, one team. Pick one or combine them into a single end-to-end engagement."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <Card key={s.title} className={hoverCard}>
            <CardHeader>
              <IconBox icon={s.icon} />
              <CardTitle className="mt-4 text-lg">
                <T>{s.title}</T>
              </CardTitle>
              <CardDescription>
                <T>{s.pitch}</T>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-500" />
                    <T>{p}</T>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Link
                href={`/services/${s.slug}`}
                className="inline-flex items-center gap-1 text-sm font-medium text-brand-700 hover:underline"
              >
                <T>Learn more</T> <ArrowRight className="size-4" />
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </Section>
  );
}

export function Audiences() {
  return (
    <Section
      tone="tint"
      eyebrow="Who we work with"
      title="Trusted by teams with serious problems to solve"
      description="Whether you're a growing company, a public agency or a research-driven venture, we meet you where you are."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {audiences.map((a) => (
          <Card key={a.title} className={hoverCard}>
            <CardHeader>
              <IconBox icon={a.icon} />
              <CardTitle className="mt-4 text-lg">
                <T>{a.title}</T>
              </CardTitle>
              <CardDescription>
                <T>{a.text}</T>
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </Section>
  );
}

export function WhyUs() {
  return (
    <Section
      eyebrow="Why Matecam"
      title="A consulting partner you can rely on"
    >
      <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map((r) => (
          <div key={r.title} className="flex flex-col items-start">
            <IconBox icon={r.icon} />
            <h3 className="mt-4 text-lg font-semibold">
              <T>{r.title}</T>
            </h3>
            <p className="mt-2 text-muted-foreground">
              <T>{r.text}</T>
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Process() {
  return (
    <Section
      tone="tint"
      eyebrow="How we work"
      title="A clear path from idea to launch"
    >
      <ol className="grid gap-6 md:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.title}>
            <Card className="h-full">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <IconBox icon={s.icon} />
                  <span className="text-4xl font-bold text-brand-200">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <CardTitle className="mt-4 text-lg">
                  <T>{s.title}</T>
                </CardTitle>
                <CardDescription>
                  <T>{s.text}</T>
                </CardDescription>
              </CardHeader>
            </Card>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Stats() {
  return (
    <section className="bg-brand-900 py-16 text-white">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 text-center md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label}>
            <dt className="order-2 mt-1 text-sm text-brand-200">
              <T>{s.label}</T>
            </dt>
            <dd className="text-4xl font-bold tracking-tight sm:text-5xl">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function CaseStudies() {
  return (
    <Section
      eyebrow="Featured work"
      title="Results that speak for themselves"
      description="A selection of the kinds of problems we solve."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {caseStudies.map((c) => (
          <Card key={c.title} className={hoverCard}>
            <div
              aria-hidden
              className="mx-4 h-32 rounded-lg bg-gradient-to-br from-brand-900 to-brand-500"
            />
            <CardHeader>
              <Badge variant="secondary" className="w-fit">
                <T>{c.tag}</T>
              </Badge>
              <CardTitle className="mt-2 text-lg">
                <T>{c.title}</T>
              </CardTitle>
              <CardDescription>
                <T>{c.text}</T>
              </CardDescription>
            </CardHeader>
            <CardFooter className="mt-auto">
              <Link
                href="/customers"
                className="inline-flex items-center gap-1 text-sm font-medium text-brand-700 hover:underline"
              >
                <T>{c.result}</T> <ArrowUpRight className="size-4" />
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </Section>
  );
}

export function Testimonials() {
  return (
    <Section eyebrow="Testimonials" title="What clients say about working with us">
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Card key={i}>
            <CardContent className="flex h-full flex-col gap-6">
              <Quote className="size-7 text-brand-300" />
              <blockquote className="flex-1 text-base">
                <T>{t.quote}</T>
              </blockquote>
              <figcaption className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback className="bg-brand-100 text-brand-800">
                    {t.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold">
                    <T>{t.name}</T>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <T>{t.role}</T>
                  </p>
                </div>
              </figcaption>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}

export function Faq() {
  return <FaqSection items={faqs} />;
}

export function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-900 py-20 text-center text-white">
      <div
        aria-hidden
        className="absolute -bottom-40 left-1/2 -z-10 size-[36rem] -translate-x-1/2 rounded-full bg-brand-500/40 blur-3xl"
      />
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          <T>{"Have a project in mind? Let's talk."}</T>
        </h2>
        <p className="mt-4 text-lg text-brand-100/80">
          <T>
            {
              "Tell us what you're building. We'll come back with honest advice and a clear next step."
            }
          </T>
        </p>
        <Link
          href="/contact"
          className={cn(
            buttonVariants({ size: "lg" }),
            "mt-8 h-11 bg-white px-5 text-base text-brand-900 hover:bg-brand-100",
          )}
        >
          <T>Contact us</T> <ArrowRight data-icon="inline-end" />
        </Link>
      </div>
    </section>
  );
}
