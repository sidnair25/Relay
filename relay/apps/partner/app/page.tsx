import { Logo } from "@relay/ui";

// Matches "P00 Splash" in Figma. In Phase 3 this leads into partner onboarding.
export default function Splash() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-inverse px-6 pb-16 text-center">
      <Logo theme="dark" partner size={40} />
      <p className="text-body text-on-inverse-muted">Drivers need help. You fix it.</p>
      <p className="text-caption fixed bottom-8 text-on-inverse-muted/70">Early preview · more screens coming soon</p>
    </main>
  );
}
