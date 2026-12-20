import { T } from "@/lib/i18n";

export default function PageHeading({
  title,
  intro,
}: {
  title: string;
  intro?: string;
}) {
  return (
    <div className="mb-10">
      <h1 className="text-4xl font-bold tracking-tight">
        <T>{title}</T>
      </h1>
      {intro && <p className="mt-3 max-w-2xl text-lg opacity-75">
          <T>{intro}</T>
        </p>}
    </div>
  );
}
