import { AppBar, Icon, Screen } from "@relay/ui";
import { notFound } from "next/navigation";
import { DriverTabs } from "@/components/common";
import { guides } from "@/lib/data";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

// "22 Tutorial". Videos get added in a later phase; the steps work today.
export default async function Tutorial({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = guides.find((x) => x.slug === slug);
  if (!g) notFound();

  return (
    <Screen header={<AppBar backHref="/guide" title="The guide" />} tabs={<DriverTabs active="Home" />}>
      <div className="flex flex-col gap-1.5">
        <h2 className="text-title">{g.title}</h2>
        <p className="text-caption text-ink-muted">
          {g.minutes} min · {g.level} · {g.for}
        </p>
      </div>
      <div className="flex items-start gap-3 rounded-2xl bg-inverse px-4 py-3.5 text-on-inverse">
        <Icon name="alert" size={20} className="mt-0.5 text-accent" />
        <p className="text-caption">{g.safety}</p>
      </div>
      <section className="flex flex-col gap-2">
        <h3 className="text-heading">You’ll need</h3>
        <ul className="flex flex-wrap gap-2">
          {g.tools.map((t) => (
            <li key={t} className="text-label rounded-full border border-border-field bg-surface px-4 py-2">
              {t}
            </li>
          ))}
        </ul>
      </section>
      <section className="flex flex-col gap-2.5">
        <h3 className="text-heading">Steps</h3>
        <ol className="flex flex-col gap-3">
          {g.steps.map((s, i) => (
            <li key={s} className="flex items-start gap-3">
              <span className="text-label flex size-7 shrink-0 items-center justify-center rounded-full bg-primary-tint text-primary-pressed">{i + 1}</span>
              <span className="text-body pt-0.5">{s}</span>
            </li>
          ))}
        </ol>
      </section>
    </Screen>
  );
}
