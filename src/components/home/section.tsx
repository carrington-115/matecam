import { cn } from "@/lib/utils";
import { T } from "@/lib/i18n";

export function Section({
  id,
  eyebrow,
  title,
  description,
  tone = "plain",
  className,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  tone?: "plain" | "tint";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "py-20 sm:py-24",
        tone === "tint" && "bg-brand-50 dark:bg-brand-950/60",
        className,
      )}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          {eyebrow && (
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-300">
              <T>{eyebrow}</T>
            </p>
          )}
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            <T>{title}</T>
          </h2>
          {description && (
            <p className="mt-4 text-lg text-muted-foreground">
              <T>{description}</T>
            </p>
          )}
        </div>
        <div className="mt-14">{children}</div>
      </div>
    </section>
  );
}

export function IconBox({
  icon: Icon,
  className,
}: {
  icon: React.ComponentType<{ className?: string }>;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex size-11 items-center justify-center rounded-xl bg-brand-100 text-brand-800 dark:bg-brand-800 dark:text-brand-100",
        className,
      )}
    >
      <Icon className="size-5" />
    </div>
  );
}
