"use client";

import { AppBar, Button, Icon, PageHeading, RadioCard, Screen } from "@relay/ui";
import { useRouter } from "next/navigation";
import { DriverTabs } from "@/components/common";
import { rupees, towFare, workshops } from "@/lib/data";
import type { HelpType } from "@/lib/store";
import { useStore } from "@/lib/store";

const cheapestVisit = Math.min(...workshops.map((w) => w.visitFee));

const options: { id: HelpType; title: string; icon: "wrench" | "truck"; description: string; rows: [string, string][]; eta: string }[] = [
  {
    id: "mechanic",
    title: "Send a mechanic",
    icon: "wrench",
    description: "A mechanic comes to you and tries to fix it on the spot.",
    rows: [
      ["Visit and inspection", `From ${rupees(cheapestVisit)}`],
      ["Repairs", "Quoted before work starts"],
    ],
    eta: "Arrives in about 15 min",
  },
  {
    id: "tow",
    title: "Tow to a workshop",
    icon: "truck",
    description: "Your vehicle is towed to a workshop you choose.",
    rows: [
      ["Base fare", rupees(towFare.base)],
      ["Per km after the first", rupees(towFare.perKm)],
    ],
    eta: "Arrives in about 25 min",
  },
];

// "16 Choose help": prices shown before anyone is sent.
export default function ChooseHelp() {
  const router = useRouter();
  const { request, updateRequest } = useStore();
  const help = request.help;

  return (
    <Screen
      header={<AppBar backHref="/assist/location" title="Get assistance" />}
      tabs={<DriverTabs active="Assist" />}
      footer={
        <Button disabled={!help} onClick={() => router.push(help === "tow" ? "/assist/tow" : "/assist/workshops")}>
          {help === "tow" ? "Request a tow" : "Find a mechanic"}
        </Button>
      }
    >
      <PageHeading title="How should we help?" description="Both options show the price before anyone is sent. You pay after the job is done." />
      <div role="radiogroup" className="flex flex-col gap-3">
        {options.map((o) => (
          <RadioCard key={o.id} selected={help === o.id} onSelect={() => updateRequest({ help: o.id })} icon={o.icon} title={o.title} description={o.description}>
            <span className="flex flex-col gap-1.5 rounded-[10px] bg-canvas px-3.5 py-3">
              {o.rows.map(([l, v]) => (
                <span key={l} className="flex justify-between gap-3">
                  <span className="text-caption text-ink-muted">{l}</span>
                  <span className="text-label">{v}</span>
                </span>
              ))}
            </span>
            <span className="text-caption flex items-center gap-1.5 text-ink-muted">
              <Icon name="clock" size={16} />
              {o.eta}
            </span>
          </RadioCard>
        ))}
      </div>
    </Screen>
  );
}
