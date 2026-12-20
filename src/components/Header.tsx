"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, Globe } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { setLocale, T, useLocale, useT, type Locale } from "@/lib/i18n";
import { services } from "./home/content";
import { navLinks } from "./nav-links";

export function Logo({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/matecam-logo.svg"
      alt="Matecam"
      width={215}
      height={140}
      className={cn("w-auto", className)}
    />
  );
}

function LanguageSelect() {
  const locale = useLocale();
  const t = useT();

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <label className="relative inline-flex items-center">
      <span className="sr-only">{t("Language")}</span>
      <Globe className="pointer-events-none absolute left-2.5 size-4 text-slate-500" />
      <select
        value={locale}
        onChange={(e) => setLocale(e.target.value as Locale)}
        className="h-9 cursor-pointer appearance-none rounded-lg border border-slate-200 bg-white pr-7 pl-8 text-sm font-medium text-slate-900 outline-none hover:bg-slate-50 focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <option value="en">English</option>
        <option value="fr">Français</option>
      </select>
      <ChevronDown className="pointer-events-none absolute right-2 size-3.5 text-slate-500" />
    </label>
  );
}

const line =
  "absolute left-0 h-0.5 w-full rounded-full bg-slate-900 transition-all duration-300 ease-out";

export default function Header() {
  const [open, setOpen] = useState(false);
  const t = useT();

  // While the full-screen menu is open: lock page scroll, close on Escape,
  // and close if the window grows to the desktop layout.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b bg-white">
      <div className="relative z-10 mx-auto flex max-w-6xl items-center gap-4 px-6 py-2">
        <Link
          href="/"
          aria-label="Matecam home"
          className="shrink-0"
          onClick={() => setOpen(false)}
        >
          <Logo className="h-12" />
        </Link>

        <NavigationMenu className="ml-6 hidden lg:flex">
          <NavigationMenuList>
            {navLinks.map(({ href, label }) => {
              if (href === "/services") {
                return (
                  <NavigationMenuItem key={href}>
                    <NavigationMenuTrigger>
                      <T>{label}</T>
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-[34rem] grid-cols-2 gap-1 p-2">
                        {services.map((s) => (
                          <li key={s.title}>
                            <NavigationMenuLink
                              render={<Link href={`/services/${s.slug}`} />}
                              className="flex-row items-start gap-3"
                            >
                              <s.icon className="mt-0.5 size-5 shrink-0 text-brand-600" />
                              <span>
                                <span className="block font-medium">
                                  <T>{s.title}</T>
                                </span>
                                <span className="line-clamp-2 text-xs text-muted-foreground">
                                  <T>{s.pitch}</T>
                                </span>
                              </span>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                );
              }
              return (
                <NavigationMenuItem key={href}>
                  <NavigationMenuLink
                    render={<Link href={href} />}
                    className={navigationMenuTriggerStyle()}
                  >
                    <T>{label}</T>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              );
            })}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <LanguageSelect />
          <Link
            href="/contact"
            className={cn(buttonVariants(), "hidden h-9 px-4 sm:inline-flex")}
          >
            <T>Get in touch</T>
          </Link>
          {/* Menu button: the three lines morph into a close (X) and back */}
          <button
            type="button"
            aria-label={open ? t("Close menu") : t("Open menu")}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
            className="flex size-11 items-center justify-center rounded-lg transition-colors outline-none hover:bg-slate-100 focus-visible:ring-3 focus-visible:ring-ring/50 lg:hidden"
          >
            <span className="relative block h-5 w-7">
              <span
                className={cn(
                  line,
                  open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0",
                )}
              />
              <span
                className={cn(
                  line,
                  "top-1/2 -translate-y-1/2",
                  open && "scale-x-0 opacity-0",
                )}
              />
              <span
                className={cn(
                  line,
                  open
                    ? "top-1/2 -translate-y-1/2 -rotate-45"
                    : "top-full -translate-y-full",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Full-screen mobile menu: slides down from the top */}
      <div
        id="mobile-menu"
        inert={!open}
        aria-hidden={!open}
        className={cn(
          "fixed inset-0 z-0 flex flex-col overflow-y-auto bg-white px-6 pt-24 pb-10 transition-[transform,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden",
          open ? "visible translate-y-0" : "invisible -translate-y-full",
        )}
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {navLinks.map(({ href, label }, i) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${150 + i * 70}ms` : "0ms" }}
              className={cn(
                "border-b border-slate-200 py-5 text-3xl font-semibold tracking-tight transition-all duration-500",
                open ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0",
              )}
            >
              <T>{label}</T>
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          onClick={() => setOpen(false)}
          style={{ transitionDelay: open ? `${150 + navLinks.length * 70}ms` : "0ms" }}
          className={cn(
            buttonVariants({ size: "lg" }),
            "mt-10 h-12 text-base transition-all duration-500",
            open ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0",
          )}
        >
          <T>Get in touch</T>
        </Link>
      </div>
    </header>
  );
}
