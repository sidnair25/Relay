"use client";

import { AppBar, Button, ButtonLink, PageHeading, RadioCard, Screen, Steps } from "@relay/ui";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { DriverTabs } from "@/components/common";
import { vehicleIcon } from "@/lib/data";
import { useStore } from "@/lib/store";

// "04 Select vehicle": nothing is pre-selected; the driver picks the vehicle they're in.
export default function SelectVehicle() {
  const router = useRouter();
  const { vehicles, request, updateRequest } = useStore();
  const selected = request.vehicleId;

  return (
    <Screen
      header={<AppBar backHref="/home" title="Get assistance" />}
      tabs={<DriverTabs active="Assist" />}
      footer={
        <>
          <Button disabled={!selected} onClick={() => router.push("/assist/issue")}>
            Describe the issue
          </Button>
          <Button variant="secondary" disabled={!selected} onClick={() => router.push("/assist/diagnostics")}>
            Run diagnostics instead
          </Button>
          <p className="text-caption text-center text-ink-muted">Diagnostics needs your Relay OBD adapter plugged in.</p>
        </>
      }
    >
      <Steps current={1} total={3} />
      <PageHeading title="Which vehicle needs help?" description="Pick the vehicle you’re in right now." />
      {vehicles.length === 0 ? (
        <div className="flex flex-col gap-3 rounded-2xl bg-surface p-4">
          <p className="text-body">You haven’t added a vehicle yet.</p>
          <ButtonLink href="/onboarding/add-vehicle?from=vehicles" variant="secondary">
            Add a vehicle
          </ButtonLink>
        </div>
      ) : (
        <div role="radiogroup" aria-label="Your vehicles" className="flex flex-col gap-3">
          {vehicles.map((v) => (
            <RadioCard
              key={v.id}
              selected={selected === v.id}
              onSelect={() => updateRequest({ vehicleId: v.id })}
              icon={vehicleIcon(v.type)}
              title={v.model}
              description={`${v.plate} · ${v.fuel}`}
            />
          ))}
        </div>
      )}
      <Link href="/onboarding/add-vehicle?from=vehicles" className="text-label text-link">
        + Add another vehicle
      </Link>
    </Screen>
  );
}
