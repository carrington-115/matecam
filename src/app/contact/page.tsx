import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { T } from "@/lib/i18n";
import PageHeading from "@/components/PageHeading";

export const metadata: Metadata = pageMetadata({
  title: "Contact us",
  description: "Book an appointment or get in touch with the Matecam team.",
  path: "/contact",
  og: "contact",
});

const field =
  "mt-1 w-full rounded-md border border-input bg-transparent px-3 py-2";

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-12">
      <PageHeading
        title="Contact us"
        intro="Questions or a project in mind? Send us a message."
      />
      {/* Placeholder form: wire up to a Server Action or API route when ready. */}
      <form className="max-w-xl space-y-5">
        <label className="block">
          <span className="text-sm font-medium">
            <T>Name</T>
          </span>
          <input name="name" type="text" required className={field} />
        </label>
        <label className="block">
          <span className="text-sm font-medium">
            <T>Email</T>
          </span>
          <input name="email" type="email" required className={field} />
        </label>
        <label className="block">
          <span className="text-sm font-medium">
            <T>Message</T>
          </span>
          <textarea name="message" rows={5} required className={field} />
        </label>
        <button
          type="submit"
          className="rounded-md bg-primary px-5 py-3 font-medium text-primary-foreground hover:bg-primary/90"
        >
          <T>Send message</T>
        </button>
      </form>
    </div>
  );
}
