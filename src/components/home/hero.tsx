import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { T } from "@/lib/i18n";

// Photo from Unsplash (free under the Unsplash License): photo-1522071820081-009f0129c71c
const HOME_IMAGE = "/hero-consultants.jpg";

type HeroProps = {
  eyebrow?: string;
  title?: ReactNode;
  text?: string;
  image?: string;
  alt?: string;
};

export function Hero({
  eyebrow = "Technology consulting",
  title = (
    <>
      <T>Turn ambitious ideas into</T>{" "}
      <span className="text-brand-600">
        <T>working software</T>
      </span>
      .
    </>
  ),
  text = "Our consultants sit alongside your team to design, build and scale web, mobile, AI and deep-tech products, from first sketch to launch.",
  image = HOME_IMAGE,
  alt = "Technology consultants collaborating on a project around laptops",
}: HeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-white text-slate-900">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16">
        <div className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700">
          <p className="text-sm font-semibold tracking-widest text-brand-700 uppercase">
            <T>{eyebrow}</T>
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate-600">
            <T>{text}</T>
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-11 bg-brand-700 px-5 text-base text-white hover:bg-brand-800",
              )}
            >
              <T>Book an appointment</T> <ArrowRight data-icon="inline-end" />
            </Link>
            <Link
              href="/services"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 border-slate-300 bg-white px-5 text-base text-slate-900 hover:bg-slate-100 hover:text-slate-900",
              )}
            >
              <T>More services</T>
            </Link>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-slate-200 shadow-xl shadow-slate-900/10">
          <Image
            src={image}
            alt={alt}
            fill
            priority
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
