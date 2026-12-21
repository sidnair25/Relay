"use client";

import { AppBar, Icon, IconTile, PageHeading, Screen } from "@relay/ui";
import Link from "next/link";
import { DriverTabs } from "@/components/common";
import { vehicleIcon } from "@/lib/data";
import { useStore } from "@/lib/store";

// Vehicles tab: the driver's saved vehicles.
export default function Vehicles() {
  const { vehicles, removeVehicle } = useStore();
  return (
    <Screen header={<AppBar />} tabs={<DriverTabs active="Vehicles" />}>
      <PageHeading title="Your vehicles" description="Pick one of these whenever you ask for help." />
      {vehicles.length === 0 && <p className="text-body text-ink-muted">No vehicles yet. Add the one you drive most.</p>}
      <ul className="flex flex-col gap-3">
        {vehicles.map((v) => (
          <li key={v.id} className="flex items-center gap-3.5 rounded-2xl bg-surface p-3.5">
            <IconTile name={vehicleIcon(v.type)} />
            <div className="flex flex-1 flex-col gap-0.5">
              <p className="text-body-strong">{v.model}</p>
              <p className="text-caption text-ink-muted">
                {v.plate} · {v.fuel}
              </p>
            </div>
            <button
              onClick={() => {
                if (confirm(`Remove ${v.model} (${v.plate})?`)) removeVehicle(v.id);
              }}
              className="flex size-11 items-center justify-center rounded-full text-ink-muted"
              aria-label={`Remove ${v.model}`}
            >
              <Icon name="x" size={20} />
            </button>
          </li>
        ))}
      </ul>
      <Link
        href="/onboarding/add-vehicle?from=vehicles"
        className="text-button flex h-14 items-center justify-center rounded-2xl border-[1.5px] border-dashed border-border-field text-link"
      >
        + Add a vehicle
      </Link>
    </Screen>
  );
}
