"use client";

import { AppBar, Button, PageHeading, Screen } from "@relay/ui";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/lib/store";

// "11 Verify code". In Phase 1 any 6 digits are accepted; Phase 2 sends a real SMS.
export default function Verify() {
  const router = useRouter();
  const { phone, vehicles } = useStore();
  const [code, setCode] = useState("");
  const [seconds, setSeconds] = useState(30);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (seconds <= 0) return;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  const pretty = phone ? `+91 ${phone.slice(0, 5)} ${phone.slice(5)}` : "your number";

  return (
    <Screen
      header={<AppBar backHref="/sign-in" title="Verify your number" />}
      footer={
        <Button disabled={code.length !== 6} onClick={() => router.push(vehicles.length ? "/home" : "/onboarding/add-vehicle")}>
          Verify
        </Button>
      }
    >
      <div className="flex flex-col gap-2">
        <PageHeading title="Enter the code" description={`We sent a 6-digit code to ${pretty}.`} />
        <Link href="/sign-in" className="text-label text-link">
          Change number
        </Link>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="code" className="text-label">
          Verification code
        </label>
        {/* One real input sits under six boxes, so phone keyboards and SMS autofill work. */}
        <div className="relative" onClick={() => input.current?.focus()}>
          <input
            ref={input}
            id="code"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
            className="absolute inset-0 opacity-0"
            autoFocus
          />
          <div className="flex gap-2.5" aria-hidden="true">
            {Array.from({ length: 6 }, (_, i) => {
              const focused = i === Math.min(code.length, 5);
              return (
                <div
                  key={i}
                  className={`text-title flex h-[60px] flex-1 items-center justify-center rounded-[10px] bg-surface ${
                    focused ? "border-2 border-primary" : "border border-border-field"
                  }`}
                >
                  {code[i] ?? ""}
                </div>
              );
            })}
          </div>
        </div>
        <p className="text-caption text-ink-muted">
          {seconds > 0 ? (
            `Didn’t get it? You can resend the code in 0:${String(seconds).padStart(2, "0")}.`
          ) : (
            <button className="font-medium text-link" onClick={() => setSeconds(30)}>
              Resend code
            </button>
          )}
        </p>
        <p className="text-caption text-ink-muted">Preview version: any 6 digits will work.</p>
      </div>
    </Screen>
  );
}
