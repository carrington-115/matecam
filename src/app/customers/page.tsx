import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { T } from "@/lib/i18n";
import PageHeading from "@/components/PageHeading";

export const metadata: Metadata = pageMetadata({
  title: "Customers",
  description: "What customers say about working with Matecam.",
  path: "/customers",
  og: "customers",
});

const customers = [
  { name: "Customer One", quote: "A short testimonial about working with Matecam." },
  { name: "Customer Two", quote: "Another testimonial or a short case-study summary." },
  { name: "Customer Three", quote: "Add real customer feedback here." },
];

export default function CustomersPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-12">
      <PageHeading
        title="Our customers"
        intro="Showcase the clients you work with and what they say about you."
      />
      <div className="grid gap-6 sm:grid-cols-3">
        {customers.map((c) => (
          <figure
            key={c.name}
            className="rounded-lg border p-6"
          >
            <blockquote className="opacity-80">
              “<T>{c.quote}</T>”
            </blockquote>
            <figcaption className="mt-4 font-semibold">
              <T>{c.name}</T>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
