"use client";

import { Logo } from "@relay/ui";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useStore } from "@/lib/store";

// "01 Splash": shows briefly, then sends people to sign in (new) or home (returning).
export default function Splash() {
  const router = useRouter();
  const { ready, phone, vehicles } = useStore();

  useEffect(() => {
    if (!ready) return;
    const next = phone && vehicles.length ? "/home" : "/sign-in";
    const t = setTimeout(() => router.replace(next), 1400);
    return () => clearTimeout(t);
  }, [ready, phone, vehicles.length, router]);

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-inverse px-6 pb-16 text-center">
      <Logo theme="dark" size={48} />
      <p className="text-body text-on-inverse-muted">Roadside help, wherever you stop.</p>
    </main>
  );
}
