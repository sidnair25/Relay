"use client";

import { AppBar, ButtonLink, Icon, PageHeading, Screen } from "@relay/ui";
import { useEffect, useState } from "react";

const phases = [
  { label: "Breathe in", seconds: 4, scale: 1 },
  { label: "Hold", seconds: 4, scale: 1 },
  { label: "Breathe out", seconds: 6, scale: 0.62 },
];

// "14 Take a moment": a guided breathing circle.
export default function Breathe() {
  const [i, setI] = useState(0);
  const [left, setLeft] = useState(phases[0].seconds);

  useEffect(() => {
    const t = setInterval(() => {
      setLeft((l) => {
        if (l > 1) return l - 1;
        setI((x) => (x + 1) % phases.length);
        return phases[(i + 1) % phases.length].seconds;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [i]);

  const p = phases[i];
  return (
    <Screen dark header={<AppBar dark backHref="/home" title="Take a moment" />} footer={<ButtonLink href="/home" variant="secondary-on-dark">I’m done</ButtonLink>}>
      <PageHeading dark title="Breathe with the circle" description="In as it grows, out as it shrinks. One minute is enough." />
      <div className="flex justify-center py-2">
        <div className="flex size-[272px] items-center justify-center rounded-full bg-[#C48270]/20">
          <div
            className="flex size-[208px] items-center justify-center rounded-full bg-[#C48270]/35 transition-transform ease-in-out motion-reduce:transition-none"
            style={{ transform: `scale(${p.scale})`, transitionDuration: `${p.seconds}s` }}
          >
            <div className="flex size-[148px] flex-col items-center justify-center rounded-full bg-[#C48270] text-ink">
              <p className="text-title" aria-live="polite">
                {p.label}
              </p>
              <p className="text-label">{left} seconds</p>
            </div>
          </div>
        </div>
      </div>
      <section className="flex flex-col gap-3 rounded-2xl bg-inverse-raised p-[18px]">
        <h3 className="text-heading">While you wait</h3>
        {["Turn on your hazard lights.", "If it’s safe, wait away from moving traffic.", "Keep your phone charged so help can reach you."].map((s) => (
          <p key={s} className="text-body flex gap-3">
            <Icon name="check" size={20} className="mt-0.5 text-accent" />
            {s}
          </p>
        ))}
      </section>
    </Screen>
  );
}
