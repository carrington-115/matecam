import Link from "next/link";
import { Mail } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Logo } from "./Header";
import { footerColumns } from "./home/content";

export default function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div>
            <Link href="/" aria-label="Matecam home" className="inline-block">
              <Logo className="h-16" />
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Technology consulting for businesses, governments and deep tech
              innovators: web, mobile, desktop and machine learning.
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-brand-700 hover:underline"
            >
              <Mail className="size-4" /> Get in touch
            </Link>
          </div>
          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-sm font-semibold">{col.title}</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <Separator className="my-10" />
        <p className="text-center text-sm text-muted-foreground">
          © 2026 Matecam. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
