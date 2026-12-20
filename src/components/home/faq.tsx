import { T } from "@/lib/i18n";
import { Section } from "@/components/home/section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/** White FAQ list: spaced-out rows that each show only a bottom border. */
export function FaqSection({
  items,
  title = "Questions we hear often",
  description,
}: {
  items: { q: string; a: string }[];
  title?: string;
  description?: string;
}) {
  return (
    <Section
      eyebrow="FAQ"
      title={title}
      description={description}
      className="bg-white"
    >
      <Accordion className="mx-auto max-w-3xl gap-3">
        {items.map((f) => (
          <AccordionItem
            key={f.q}
            value={f.q}
            className="border-b border-slate-200"
          >
            <AccordionTrigger className="items-center py-6 text-lg font-semibold">
              <T>{f.q}</T>
            </AccordionTrigger>
            <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">
              <T>{f.a}</T>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  );
}
