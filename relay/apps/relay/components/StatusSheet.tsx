"use client";

import { Icon } from "@relay/ui";
import { useState, type ReactNode } from "react";

/** Navy sheet at the bottom of the tracking screens (Figma: "Status sheet"). */
export function StatusSheet({
  eta,
  name,
  details,
  children,
}: {
  eta: string;
  name: ReactNode;
  details: string;
  children?: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4 rounded-t-3xl bg-inverse px-6 pb-5 pt-6 text-on-inverse">
      <div className="flex items-center gap-4">
        <div>
          <p className="text-display text-accent">{eta}</p>
          <p className="text-caption text-on-inverse-muted">Arriving</p>
        </div>
        <div className="h-11 w-px bg-inverse-raised" />
        <div className="flex flex-1 flex-col gap-1">
          <div className="text-body-strong">{name}</div>
          <p className="text-caption text-on-inverse-muted">{details}</p>
        </div>
      </div>
      {children}
    </section>
  );
}

export function SheetNote({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-2.5 rounded-2xl bg-inverse-raised px-4 py-3">
      <Icon name="alert" size={20} className="text-accent" />
      <p className="text-caption">{children}</p>
    </div>
  );
}

/** Call and Message buttons. In the preview there's no real person to reach yet, so they explain that instead. */
export function ContactButtons({ callLabel }: { callLabel: string }) {
  const [note, setNote] = useState(false);
  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-3">
        <button onClick={() => setNote(true)} className="text-button flex h-[52px] flex-1 items-center justify-center rounded-xl bg-accent text-ink">
          {callLabel}
        </button>
        <button
          onClick={() => setNote(true)}
          className="text-button flex h-[52px] flex-1 items-center justify-center rounded-xl border-[1.5px] border-on-inverse-muted text-on-inverse"
        >
          Message
        </button>
      </div>
      {note && (
        <p className="text-caption text-center text-on-inverse-muted" role="status">
          Preview version: calls and messages connect once real mechanics join Relay.
        </p>
      )}
    </div>
  );
}
