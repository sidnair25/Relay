import { Logo } from "@relay/ui";

// Matches "01 Splash" in Figma. In Phase 1 this leads into Sign in.
export default function Splash() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-inverse px-6 pb-16 text-center">
      <Logo theme="dark" size={48} />
      <p className="text-body text-on-inverse-muted">Roadside help, wherever you stop.</p>
      <p className="text-caption fixed bottom-8 text-on-inverse-muted/70">Early preview · more screens coming soon</p>
    </main>
  );
}
