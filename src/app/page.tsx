import { Hero } from "@/components/home/hero";
import {
  Audiences,
  CaseStudies,
  Faq,
  FinalCta,
  Process,
  Services,
  Stats,
  Testimonials,
  WhyUs,
} from "@/components/home/sections";

import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  description:
    "Technology consulting that turns ambitious ideas into working software: web, mobile, desktop, AI and cloud.",
  path: "/",
  og: "home",
});

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Audiences />
      <WhyUs />
      <Process />
      <Stats />
      <CaseStudies />
      <Testimonials />
      <Faq />
      <FinalCta />
    </>
  );
}
