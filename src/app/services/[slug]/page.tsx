import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { T } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { Hero } from "@/components/home/hero";
import { services } from "@/components/home/content";
import { serviceDetails } from "@/components/services/data";
import {
  Benefits,
  CustomerLogos,
  Offerings,
  ServiceCta,
  ServiceFaq,
} from "@/components/services/sections";
import { UseCases } from "@/components/services/use-cases";
import { CustomerStories } from "@/components/services/stories";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return pageMetadata({
    title: service.title,
    description: service.pitch,
    path: `/services/${slug}`,
    og: slug,
  });
}

export default async function ServicePage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  const detail = serviceDetails[slug];
  if (!service || !detail) notFound();

  return (
    <>
      <Hero
        eyebrow={service.title}
        title={
          <>
            <T>{detail.heroTitle}</T>{" "}
            <span className="text-brand-600">
              <T>{detail.heroHighlight}</T>
            </span>
            .
          </>
        }
        text={detail.heroText}
        image={detail.heroImage}
        alt={detail.heroAlt}
      />
      <CustomerLogos sub={detail.logosSub} />
      <UseCases items={detail.uses} />
      <Benefits items={detail.benefits} />
      <Offerings items={detail.tools} />
      <CustomerStories items={detail.stories} />
      <ServiceFaq items={detail.faqs} />
      <ServiceCta />
    </>
  );
}
