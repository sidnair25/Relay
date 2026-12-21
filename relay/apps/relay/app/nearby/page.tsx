"use client";

import { AppBar, Chip, Icon, IconTile, PageHeading, Screen } from "@relay/ui";
import { useState } from "react";
import { DriverTabs, MapView } from "@/components/common";
import { nearbyPlaces } from "@/lib/data";

type Kind = keyof typeof nearbyPlaces;
const kinds = Object.keys(nearbyPlaces) as Kind[];
const icons: Record<Kind, "fuel" | "zap" | "wrench"> = { Fuel: "fuel", "EV charging": "zap", "Service centres": "wrench" };

// "21 Nearby fuel and service". Directions open in the phone's maps app.
export default function Nearby() {
  const [kind, setKind] = useState<Kind>("Fuel");
  return (
    <Screen header={<AppBar backHref="/home" title="Nearby" />} tabs={<DriverTabs active="Home" />}>
      <PageHeading title="Fuel and service near you" />
      <div className="flex flex-wrap gap-2">
        {kinds.map((k) => (
          <Chip key={k} selected={k === kind} onClick={() => setKind(k)}>
            {k}
          </Chip>
        ))}
      </div>
      <MapView height={200} zoom={0.02} />
      <ul className="flex flex-col gap-2.5">
        {nearbyPlaces[kind].map((p) => (
          <li key={p.name} className="flex items-center gap-3.5 rounded-2xl bg-surface py-3 pl-4 pr-3">
            <IconTile name={icons[kind]} size={40} />
            <span className="flex flex-1 flex-col gap-0.5">
              <span className="text-body-strong">{p.name}</span>
              <span className="text-caption text-ink-muted">
                {p.meta} · {p.open ? "Open now" : "Opens 6:00 am"}
              </span>
            </span>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name + " Bengaluru")}`}
              target="_blank"
              rel="noreferrer"
              className="flex size-11 items-center justify-center rounded-full bg-canvas text-primary-pressed"
              aria-label={`Directions to ${p.name}`}
            >
              <Icon name="navigation" size={18} />
            </a>
          </li>
        ))}
      </ul>
    </Screen>
  );
}
