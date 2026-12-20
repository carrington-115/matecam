import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/home/section";
import { services } from "@/components/home/content";
import { serviceDetails } from "@/components/services/data";
import { T } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { ServiceCta } from "@/components/services/sections";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Web design, web and mobile apps, desktop software, machine learning, data and cloud services from Matecam.",
  path: "/services",
  og: "services",
});

export default function ServicesPage() {
  return (
    <>
      <Section
        eyebrow="Our services"
        title="Everything you need to design, build and scale"
        description="Choose a service to see how we work, what you get and what customers say."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group overflow-hidden rounded-xl bg-white ring-1 ring-slate-200 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={serviceDetails[s.slug].heroImage}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h2 className="text-lg font-semibold">
                  <T>{s.title}</T>
                </h2>
                <p className="mt-2 text-muted-foreground">
                  <T>{s.pitch}</T>
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-700">
                  <T>Learn more</T> <ArrowRight className="size-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>
      <ServiceCta />
    </>
  );
}
