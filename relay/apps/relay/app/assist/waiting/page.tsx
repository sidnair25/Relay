"use client";

import { AppBar, Icon, IconTile, PageHeading, Screen } from "@relay/ui";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { DriverTabs } from "@/components/common";
import { rupees, vehicleIcon, workshops } from "@/lib/data";
import { useStore } from "@/lib/store";

// "19 Waiting for mechanic". In Phase 1 the workshop "accepts" after a few seconds.
// In Phase 3 a real mechanic accepts from the Relay Partner app.
export default function Waiting() {
  const router = useRouter();
  const { vehicles, request, clearRequest } = useStore();
  const w = workshops.find((x) => x.id === request.workshopId) ?? workshops[0];
  const v = vehicles.find((x) => x.id === request.vehicleId);
  const [stage, setStage] = useState(1);

  useEffect(() => {
    const t1 = setTimeout(() => setStage(2), 4000);
    const t2 = setTimeout(() => router.push("/assist/mechanic"), 5500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [router]);

  const steps = [
    ["Request sent", "Just now"],
    ["Workshop confirming", "Usually takes a few minutes"],
    ["Mechanic on the way", "You’ll see live tracking here"],
  ];

  return (
    <Screen
      header={<AppBar backHref="/home" title="Your request" />}
      tabs={<DriverTabs active="Assist" />}
      footer={
        <button
          className="text-button h-[52px] text-link"
          onClick={() => {
            clearRequest();
            router.push("/home");
          }}
        >
          Cancel request
        </button>
      }
    >
      <div className="flex justify-center pt-2">
        <span className="flex size-[120px] items-center justify-center rounded-full bg-primary-tint">
          <span className="flex size-[72px] animate-pulse items-center justify-center rounded-full bg-primary text-white">
            <Icon name="wrench" size={32} />
          </span>
        </span>
      </div>
      <div className="text-center">
        <PageHeading title={`Waiting for ${w.name} to confirm`} description="We’ll let you know as soon as a mechanic accepts. You can leave this screen." />
      </div>
      <ol className="flex flex-col rounded-2xl bg-surface px-4 py-2" aria-live="polite">
        {steps.map(([t, s], i) => {
          // stage 1: step 1 done, step 2 in progress. stage 2: steps 1–2 done, step 3 in progress.
          const isDone = i < stage;
          const isCurrent = i === stage;
          return (
            <li key={t} className="flex items-center gap-3.5 py-3">
              <span
                className={`flex size-6 shrink-0 items-center justify-center rounded-full ${
                  isDone ? "bg-primary text-white" : isCurrent ? "border-2 border-primary" : "border-2 border-border-field"
                }`}
              >
                {isDone ? <Icon name="tick" size={14} /> : isCurrent ? <span className="size-2.5 rounded-full bg-primary" /> : null}
              </span>
              <span className="flex flex-col">
                <span className={isDone || isCurrent ? "text-body-strong" : "text-body text-ink-muted"}>{t}</span>
                <span className="text-caption text-ink-muted">{s}</span>
              </span>
            </li>
          );
        })}
      </ol>
      <div className="flex items-center gap-3 rounded-2xl bg-surface p-3.5">
        <IconTile name={vehicleIcon(v?.type ?? "Car")} size={40} />
        <div>
          <p className="text-label">
            {v?.model ?? "Your vehicle"} · {request.problem ?? "Needs help"}
          </p>
          <p className="text-caption text-ink-muted">Mechanic visit · {rupees(w.visitFee)} inspection</p>
        </div>
      </div>
      <Link href="/share-location" className="text-label text-center text-link">
        Share your location with family while you wait
      </Link>
    </Screen>
  );
}
