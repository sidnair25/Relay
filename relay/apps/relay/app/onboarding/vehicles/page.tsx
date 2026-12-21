"use client";

import { AppBar, ButtonLink, IconTile, PageHeading, Screen, Steps } from "@relay/ui";
import Link from "next/link";
import { vehicleIcon } from "@/lib/data";
import { useStore } from "@/lib/store";

// "12b Your vehicles"
export default function YourVehicles() {
  const { vehicles } = useStore();
  return (
    <Screen
      header={<AppBar backHref="/onboarding/add-vehicle" title="Your vehicles" />}
      footer={<ButtonLink href="/home">Finish setup</ButtonLink>}
    >
      <Steps current={2} total={2} />
      <PageHeading
        title="Anything else you drive?"
        description="Add every vehicle you use. When you need help, you’ll just pick one, with no forms on the roadside."
      />
      <ul className="flex flex-col gap-3">
        {vehicles.map((v) => (
          <li key={v.id} className="flex items-center gap-3.5 rounded-2xl bg-surface p-3.5">
            <IconTile name={vehicleIcon(v.type)} />
            <div className="flex flex-col gap-0.5">
              <p className="text-body-strong">{v.model}</p>
              <p className="text-caption text-ink-muted">
                {v.plate} · {v.fuel}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <Link
        href="/onboarding/add-vehicle"
        className="text-button flex h-14 items-center justify-center rounded-2xl border-[1.5px] border-dashed border-border-field text-link"
      >
        + Add another vehicle
      </Link>
      <p className="text-caption text-ink-muted">
        When you request help, you’ll pick which of these you’re driving. Add or edit vehicles anytime from the Vehicles tab.
      </p>
    </Screen>
  );
}
