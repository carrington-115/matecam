"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { buttonVariants, Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { services } from "./home/content";
import { navLinks } from "./nav-links";

export function Logo({ className }: { className?: string }) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/matecam-logo.svg"
        alt="Matecam"
        width={215}
        height={140}
        className={cn("w-auto", className)}
      />
    </>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-6 py-2">
        <Link href="/" aria-label="Matecam home" className="shrink-0">
          <Logo className="h-12" />
        </Link>

        <NavigationMenu className="ml-6 hidden lg:flex">
          <NavigationMenuList>
            {navLinks.map(({ href, label }) => {
              if (href === "/services") {
                return (
                  <NavigationMenuItem key={href}>
                    <NavigationMenuTrigger>{label}</NavigationMenuTrigger>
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
                                  {s.title}
                                </span>
                                <span className="line-clamp-2 text-xs text-muted-foreground">
                                  {s.pitch}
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
                    {label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              );
            })}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="ml-auto flex items-center gap-3">
          <Link
            href="/contact"
            className={cn(buttonVariants(), "hidden h-9 px-4 sm:inline-flex")}
          >
            Get in touch
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-11 lg:hidden"
                  aria-label="Open menu"
                />
              }
            >
              <Menu className="size-7" />
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col gap-1 px-4">
                {navLinks.map(({ href, label }) => (
                  <SheetClose
                    key={href}
                    render={
                      <Link
                        href={href}
                        className="rounded-lg px-3 py-2 text-base font-medium hover:bg-muted"
                      />
                    }
                  >
                    {label}
                  </SheetClose>
                ))}
                <Separator className="my-3" />
                <SheetClose
                  render={
                    <Link
                      href="/contact"
                      className={cn(buttonVariants(), "h-10")}
                    />
                  }
                >
                  Get in touch
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
