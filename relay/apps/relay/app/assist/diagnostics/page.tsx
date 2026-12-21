"use client";

import { AppBar, Button, Icon, PageHeading, Screen } from "@relay/ui";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { DriverTabs } from "@/components/common";
import { useStore } from "@/lib/store";

// "15 Smart Connect report". Phase 1 shows a sample reading; real OBD data comes later.
export default function Diagnostics() {
  const router = useRouter();
  const { vehicles, request, updateRequest } = useStore();
  const vehicle = vehicles.find((v) => v.id === request.vehicleId);
  const [reading, setReading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setReading(false), 1800);
    return () => clearTimeout(t);
  }, []);

  if (reading) {
    return (
      <Screen header={<AppBar backHref="/assist" title="Diagnostics" />} tabs={<DriverTabs active="Assist" />}>
        <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center" role="status">
          <span className="flex size-20 animate-pulse items-center justify-center rounded-full bg-primary-tint text-primary-pressed">
            <Icon name="activity" size={36} />
          </span>
          <p className="text-heading">Reading your vehicle’s sensors…</p>
          <p className="text-body text-ink-muted">Keep the OBD adapter plugged in.</p>
        </div>
      </Screen>
    );
  }

  return (
    <Screen
      header={<AppBar backHref="/assist" title="Diagnostics" />}
      tabs={<DriverTabs active="Assist" />}
      footer={
        <Button
          onClick={() => {
            updateRequest({ area: "Engine", problem: "Engine overheating", fromDiagnostics: true });
            router.push("/assist/location");
          }}
        >
          Get it fixed
        </Button>
      }
    >
      <p className="text-label flex items-center gap-2 text-ink-muted">
        <Icon name="activity" size={18} className="text-primary" />
        Connected to {vehicle?.model ?? "your vehicle"} · OBD adapter
      </p>
      <PageHeading title="Your engine is overheating" description="The engine temperature sensor is reading well above normal." />
      <div className="flex flex-col gap-3 rounded-2xl bg-inverse p-5 text-on-inverse">
        <div className="flex items-center gap-3">
          <Icon name="thermometer" className="text-accent" />
          <div className="flex-1">
            <p className="text-label text-on-inverse-muted">Engine coolant temperature</p>
            <p className="text-title">118 °C</p>
          </div>
          <span className="text-label rounded-lg bg-accent px-2.5 py-1 text-ink">High</span>
        </div>
        <p className="text-caption text-on-inverse-muted">Normal range: 90–105 °C</p>
      </div>
      <div className="flex gap-3 rounded-2xl bg-surface p-4">
        <Icon name="alert" size={20} className="mt-0.5 text-primary-pressed" />
        <div className="flex flex-col gap-1">
          <p className="text-body-strong">Stop driving and switch off the engine</p>
          <p className="text-caption text-ink-muted">Don’t open the radiator cap while it’s hot. Let it cool for at least 30 minutes.</p>
        </div>
      </div>
      <section className="flex flex-col gap-2.5">
        <h3 className="text-heading">Likely causes</h3>
        <ul className="text-body flex list-disc flex-col gap-1.5 pl-5 marker:text-primary">
          <li>Coolant leak</li>
          <li>Faulty thermostat</li>
          <li>Radiator fan not working</li>
        </ul>
      </section>
    </Screen>
  );
}
