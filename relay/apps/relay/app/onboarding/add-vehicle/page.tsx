"use client";

import { AppBar, Button, Chip, Icon, PageHeading, Screen, SelectField, Steps, TextField } from "@relay/ui";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { vehicleModels, type Fuel, type VehicleType } from "@/lib/data";
import { useStore } from "@/lib/store";

const types: { type: VehicleType; icon: "car" | "bike" | "truck" }[] = [
  { type: "Car", icon: "car" },
  { type: "Two-wheeler", icon: "bike" },
  { type: "Truck", icon: "truck" },
];
const fuels: Fuel[] = ["Petrol", "Diesel", "CNG", "Electric"];
// Indian registration plates, e.g. KA 05 MN 4821 or 22 BH 1234 AA
const platePattern = /^([A-Z]{2}\s?\d{1,2}\s?[A-Z]{0,3}\s?\d{1,4}|\d{2}\s?BH\s?\d{4}\s?[A-Z]{1,2})$/;

function AddVehicleForm() {
  const router = useRouter();
  const fromVehiclesTab = useSearchParams().get("from") === "vehicles";
  const { addVehicle } = useStore();
  const [type, setType] = useState<VehicleType>("Car");
  const [model, setModel] = useState(vehicleModels.Car[0]);
  const [plate, setPlate] = useState("");
  const [fuel, setFuel] = useState<Fuel>("Petrol");
  const [error, setError] = useState<string>();

  function save() {
    const p = plate.trim().toUpperCase();
    if (!platePattern.test(p)) {
      setError("Enter the number as it appears on the plate, like KA 05 MN 4821.");
      return;
    }
    addVehicle({ type, model, plate: p, fuel });
    router.push(fromVehiclesTab ? "/vehicles" : "/onboarding/vehicles");
  }

  return (
    <Screen
      header={<AppBar backHref={fromVehiclesTab ? "/vehicles" : "/verify"} title="Add a vehicle" />}
      footer={<Button onClick={save}>Save vehicle</Button>}
    >
      {!fromVehiclesTab && <Steps current={1} total={2} />}
      <PageHeading title="What do you drive?" />

      <fieldset className="flex flex-col gap-2">
        <legend className="text-label mb-2">Vehicle type</legend>
        <div className="flex gap-2.5" role="radiogroup">
          {types.map((t) => {
            const on = t.type === type;
            return (
              <button
                key={t.type}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => {
                  setType(t.type);
                  setModel(vehicleModels[t.type][0]);
                }}
                className={`text-label flex flex-1 flex-col items-center gap-2 rounded-2xl px-2 py-4 ${
                  on ? "bg-primary-tint text-primary-pressed outline-2 outline-primary" : "bg-surface outline-1 outline-border-subtle"
                } outline`}
              >
                <Icon name={t.icon} size={28} />
                {t.type}
              </button>
            );
          })}
        </div>
      </fieldset>

      <SelectField label="Make and model" options={vehicleModels[type]} value={model} onChange={(e) => setModel(e.target.value)} />

      <TextField
        label="Registration number"
        placeholder="KA 05 MN 4821"
        autoCapitalize="characters"
        value={plate}
        onChange={(e) => {
          setPlate(e.target.value);
          setError(undefined);
        }}
        error={error}
        hint="As shown on your number plate."
      />

      <fieldset>
        <legend className="text-label mb-2">Fuel</legend>
        <div className="flex flex-wrap gap-2">
          {fuels.map((f) => (
            <Chip key={f} selected={f === fuel} onClick={() => setFuel(f)}>
              {f}
            </Chip>
          ))}
        </div>
      </fieldset>
    </Screen>
  );
}

// "12a Add a vehicle"
export default function AddVehicle() {
  return (
    <Suspense>
      <AddVehicleForm />
    </Suspense>
  );
}
