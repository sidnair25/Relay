"use client";

import { AppBar, Chip, Icon, PageHeading, Screen } from "@relay/ui";
import Link from "next/link";
import { useState } from "react";
import { DriverTabs } from "@/components/common";
import { rupees, workshops } from "@/lib/data";

const filters = ["All", "Authorised", "Independent"] as const;

// "17 Nearby workshops"
export default function Workshops() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const list = workshops.filter((w) => filter === "All" || w.kind === filter).sort((a, b) => a.etaMin - b.etaMin);

  return (
    <Screen header={<AppBar backHref="/assist/choose" title="Choose a workshop" />} tabs={<DriverTabs active="Assist" />}>
      <PageHeading title="Workshops near you" description="Sorted by how soon they can reach you." />
      <div className="flex gap-2">
        {filters.map((f) => (
          <Chip key={f} selected={f === filter} onClick={() => setFilter(f)}>
            {f}
          </Chip>
        ))}
      </div>
      <ul className="flex flex-col gap-3">
        {list.map((w) => (
          <li key={w.id}>
            <Link href={`/assist/workshops/${w.id}`} className="flex flex-col gap-2.5 rounded-2xl bg-surface px-4 py-3.5">
              <span className="flex items-center gap-3">
                <span className="flex flex-1 flex-col gap-0.5">
                  <span className="text-body-strong">{w.name}</span>
                  <span className="text-caption text-ink-muted">
                    {w.kind}
                    {w.brand ? ` · ${w.brand}` : ""} · {w.distanceKm} km
                  </span>
                </span>
                <Icon name="chevron-right" size={20} className="text-ink-muted" />
              </span>
              <span className="text-label flex gap-4">
                <span className="flex items-center gap-1.5">
                  <Icon name="star" size={16} className="text-primary" />
                  {w.rating}
                </span>
                <span className="flex items-center gap-1.5">
                  <Icon name="clock" size={16} className="text-ink-muted" />
                  {w.etaMin} min
                </span>
                <span className="flex items-center gap-1.5">
                  <Icon name="wrench" size={16} className="text-ink-muted" />
                  {rupees(w.visitFee)} visit
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {list.length === 0 && <p className="text-body text-ink-muted">No {filter.toLowerCase()} workshops nearby right now.</p>}
    </Screen>
  );
}
