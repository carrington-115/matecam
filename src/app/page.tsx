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
