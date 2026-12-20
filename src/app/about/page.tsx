import type { Metadata } from "next";
import Image from "next/image";
import { Caveat } from "next/font/google";
import { Compass, Handshake, Lightbulb, ShieldCheck } from "lucide-react";
import { T } from "@/lib/i18n";
import { FaqSection } from "@/components/home/faq";
import { IconBox, Section } from "@/components/home/section";
import { pageMetadata } from "@/lib/seo";
import { ServiceCta } from "@/components/services/sections";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Matecam is a technology consulting firm helping businesses, governments and innovators build what comes next.",
  path: "/about",
  og: "about",
});

const signature = Caveat({ subsets: ["latin"], weight: "700" });

// PLACEHOLDER copy: the founder's name spelling and letter are to be replaced.
const founder = { name: "Achu Ransom Chei", role: "Founder, Matecam" };

const mission = [
  {
    title: "Make technology understandable",
    text: "We explain every decision in plain language, so you stay in control of the thing you are paying for.",
  },
  {
    title: "Build for outcomes, not output",
    text: "We measure our work by the problems it solves and the growth it unlocks, not by the lines of code we ship.",
  },
  {
    title: "Leave you stronger than we found you",
    text: "Every engagement ends with a capable system and a confident team, ready to carry on without us.",
  },
];

const values = [
  {
    icon: ShieldCheck,
    title: "Integrity",
    text: "We say what is true, even when it is inconvenient, and we stand behind every estimate we give.",
  },
  {
    icon: Handshake,
    title: "Partnership",
    text: "We sit on your side of the table. Your goals become our goals, and your wins are ours.",
  },
  {
    icon: Lightbulb,
    title: "Curiosity",
    text: "We keep learning, question the obvious answer and bring fresh ideas to old problems.",
  },
  {
    icon: Compass,
    title: "Craft",
    text: "We care about the details nobody notices, because that is where reliable software is made.",
  },
];

const aboutFaqs = [
  { q: "Who is Matecam for?", a: "Startups, established businesses, governments and deep-tech innovators. If you have a problem that better technology can solve, we can help." },
  { q: "Where is the team based?", a: "Our consultants work with clients across regions, in person where it helps and remotely where it does not. We will agree a rhythm that suits your team." },
  { q: "How does an engagement usually start?", a: "With a free conversation. We learn about your goals, share honest advice and, if it is a good fit, send a clear proposal with scope, timeline and cost." },
  { q: "Will we work with senior people or juniors?", a: "Experienced consultants lead every project and stay involved from first workshop to launch." },
  { q: "Do you only build new products?", a: "No. We also improve, modernise and rescue existing systems, and we advise teams that want to build in-house." },
  { q: "How do you handle confidentiality?", a: "We sign NDAs as standard, apply strict access controls and treat your data and ideas as yours alone." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero: text first, then a wide teamwork image (swap /public/images/about-team.jpg later) */}
      <section className="bg-white pt-16 sm:pt-24">
        <div className="mx-auto max-w-4xl px-6 text-center motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700">
          <p className="text-sm font-semibold tracking-widest text-brand-700 uppercase">
            <T>About Matecam</T>
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-balance sm:text-6xl">
            <T>Great things are built by people who</T>{" "}
            <span className="text-brand-600">
              <T>refuse to stand still</T>
            </span>
            .
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 sm:text-xl">
            <T>
              We believe every ambitious idea deserves a partner who brings courage, clarity and craft. Together, we turn what is possible into what is real.
            </T>
          </p>
        </div>
        <div className="mx-auto mt-14 max-w-6xl px-6">
          <div className="relative aspect-[16/8] overflow-hidden rounded-3xl shadow-2xl ring-1 shadow-slate-900/10 ring-slate-200">
            <Image
              src="/images/about-team.jpg"
              alt="A team collaborating around a table"
              fill
              priority
              sizes="(min-width: 1152px) 1104px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Founder's message, styled as a letter */}
      <Section
        eyebrow="From our founder"
        title="A note before we begin"
        className="bg-white"
      >
        <article className="relative mx-auto max-w-3xl rounded-sm bg-[#fffdf8] px-8 py-12 shadow-xl ring-1 shadow-slate-900/10 ring-amber-900/10 sm:px-16 sm:py-16">
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 h-1.5 bg-brand-700"
          />
          <header className="flex items-center justify-between border-b border-slate-200 pb-6 text-sm text-slate-500">
            <span className="font-semibold tracking-widest text-brand-800 uppercase">
              Matecam
            </span>
            <span>
              <T>Technology consulting</T>
            </span>
          </header>
          <div className="mt-8 space-y-5 font-serif text-lg leading-8 text-slate-800">
            <p>
              <T>Dear friend,</T>
            </p>
            <p>
              <T>
                I started Matecam with a simple frustration. Too many good ideas never become good products, not because the ideas were weak, but because the people building them did not truly listen.
              </T>
            </p>
            <p>
              <T>
                Technology should feel like a lever, not a maze. So we built a firm where senior consultants sit beside you, speak plainly and share the risk. We start with your goals, we tell you the truth about what it will take, and we do not leave until the thing works and your team can run it with confidence.
              </T>
            </p>
            <p>
              <T>
                Whether you are a founder with a sketch on a napkin or a government team modernising a public service, I promise you the same thing: our full attention, and work we are proud to put our name to.
              </T>
            </p>
            <p>
              <T>
                Thank you for considering us. I would love to hear what you are building.
              </T>
            </p>
          </div>
          <footer className="mt-10">
            <p className="font-serif text-lg text-slate-700">
              <T>With gratitude,</T>
            </p>
            <p
              className={`${signature.className} mt-2 text-5xl text-brand-800 -rotate-2`}
            >
              {founder.name}
            </p>
            <p className="mt-2 font-semibold text-slate-900">{founder.name}</p>
            <p className="text-sm text-slate-500">
              <T>{founder.role}</T>
            </p>
          </footer>
        </article>
      </Section>

      {/* Mission */}
      <section className="relative isolate overflow-hidden bg-brand-950 py-20 text-white sm:py-28">
        <div
          aria-hidden
          className="absolute -top-32 -right-32 -z-10 size-[34rem] rounded-full bg-brand-600/30 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_left,black_20%,transparent_70%)]"
        />
        <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <p className="text-sm font-semibold tracking-widest text-brand-300 uppercase">
              <T>Our mission</T>
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-balance sm:text-5xl">
              <T>To put the power of technology in the hands of</T>{" "}
              <span className="text-brand-300">
                <T>everyone with a bold idea</T>
              </span>
              .
            </h2>
            <p className="mt-6 max-w-xl text-lg text-brand-100/80">
              <T>
                The best technology is the kind people barely notice because it simply works. That is the standard we hold ourselves to, one project and one partner at a time.
              </T>
            </p>
          </div>
          <ol className="space-y-5">
            {mission.map((m, i) => (
              <li
                key={m.title}
                className="flex gap-5 rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur"
              >
                <span className="text-4xl leading-none font-bold text-brand-400">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-lg font-semibold">
                    <T>{m.title}</T>
                  </h3>
                  <p className="mt-1.5 text-brand-100/75">
                    <T>{m.text}</T>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Values */}
      <Section
        eyebrow="Our values"
        title="Four beliefs that guide every decision"
        description="They shape who we hire, how we work and what we are willing to put our name to."
        className="bg-white"
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div
              key={v.title}
              className="rounded-2xl border border-slate-200 bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <IconBox icon={v.icon} />
              <h3 className="mt-5 text-xl font-semibold">
                <T>{v.title}</T>
              </h3>
              <p className="mt-2 text-muted-foreground">
                <T>{v.text}</T>
              </p>
            </div>
          ))}
        </div>
      </Section>

      <FaqSection
        items={aboutFaqs}
        title="Getting to know us"
        description="A few things people ask before we first speak."
      />
      <ServiceCta title="Have a bold idea? Let's build it together." />
    </>
  );
}
