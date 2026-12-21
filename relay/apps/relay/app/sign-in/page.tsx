"use client";

import { Button, Logo, PageHeading, Screen, TextField } from "@relay/ui";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/lib/store";

// "02 Sign in"
export default function SignIn() {
  const router = useRouter();
  const { setPhone } = useStore();
  const [value, setValue] = useState("");
  const [error, setError] = useState<string>();
  const digits = value.replace(/\D/g, "");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (digits.length !== 10) {
      setError("Enter a 10-digit mobile number, without +91.");
      return;
    }
    setPhone(digits);
    router.push("/verify");
  }

  return (
    <form onSubmit={submit} className="contents">
      <Screen
        footer={
          <>
            <Button type="submit">Send code</Button>
            <p className="text-caption text-center text-ink-muted">
              By continuing you agree to Relay’s Terms of Service and Privacy Policy.
            </p>
          </>
        }
      >
        <div className="flex flex-col gap-6 pt-10">
          <Logo size={28} />
          <PageHeading title="Sign in to Relay" description="Enter your mobile number. We’ll text you a 6-digit code to confirm it’s you." />
          <TextField
            label="Mobile number"
            prefix="+91"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="98450 12345"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setError(undefined);
            }}
            error={error}
            hint="Use the number your vehicle is registered with."
          />
        </div>
      </Screen>
    </form>
  );
}
