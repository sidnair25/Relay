"use client";

import { AppBar, Button, PageHeading, Screen } from "@relay/ui";
import { notFound, useParams, useRouter } from "next/navigation";
import { DriverTabs } from "@/components/common";
import { workshops } from "@/lib/data";
import { useStore } from "@/lib/store";

// "18 Workshop details"
export default function WorkshopDetails() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { updateRequest } = useStore();
  const w = workshops.find((x) => x.id === id);
  if (!w) notFound();

  return (
    <Screen
      header={<AppBar backHref="/assist/workshops" title="Workshop" />}
      tabs={<DriverTabs active="Assist" />}
      footer={
        <>
          <Button
            onClick={() => {
              updateRequest({ workshopId: w.id, help: "mechanic" });
              router.push("/assist/waiting");
            }}
          >
            Request mechanic
          </Button>
        </>
      }
    >
      <PageHeading title={w.name} description={`${w.kind}${w.brand ? ` (${w.brand})` : ""} workshop · ${w.area}, ${w.distanceKm} km away`} />
      <div className="grid grid-cols-3 gap-2.5">
        {[
          [String(w.rating), `Rating · ${w.reviews}`],
          [`${w.etaMin} min`, "To reach you"],
          ["Open", w.hours.replace("Open ", "")],
        ].map(([v, l]) => (
          <div key={l} className="rounded-xl bg-surface p-3">
            <p className="text-heading">{v}</p>
            <p className="text-caption text-ink-muted">{l}</p>
          </div>
        ))}
      </div>
      <section className="flex flex-col gap-2.5 rounded-2xl bg-surface p-4">
        <h3 className="text-heading">Prices</h3>
        {w.prices.map(([s, p]) => (
          <div key={s} className="flex justify-between gap-3">
            <span className="text-body">{s}</span>
            <span className="text-label">{p}</span>
          </div>
        ))}
        <p className="text-caption text-ink-muted">Final price is confirmed with you before any work starts.</p>
      </section>
      <section className="flex flex-col gap-2">
        <h3 className="text-label text-ink-muted">Works on</h3>
        <div className="flex gap-2">
          {w.worksOn.map((x) => (
            <span key={x} className="text-label rounded-full border border-border-field bg-surface px-4 py-2">
              {x}
            </span>
          ))}
        </div>
      </section>
    </Screen>
  );
}
