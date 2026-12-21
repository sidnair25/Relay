"use client";

import { AppBar, Button, ListRow, PageHeading, Screen } from "@relay/ui";
import { useRouter } from "next/navigation";
import { DriverTabs } from "@/components/common";
import { useStore } from "@/lib/store";

// Profile tab (not designed in Figma yet; kept simple).
export default function Profile() {
  const router = useRouter();
  const { phone, signOut } = useStore();
  return (
    <Screen
      header={<AppBar />}
      tabs={<DriverTabs active="Profile" />}
      footer={
        <Button
          variant="ghost"
          onClick={() => {
            signOut();
            router.replace("/sign-in");
          }}
        >
          Sign out
        </Button>
      }
    >
      <PageHeading title="Profile" description={phone ? `Signed in as +91 ${phone.slice(0, 5)} ${phone.slice(5)}` : undefined} />
      <div className="flex flex-col gap-2.5">
        <ListRow href="/vehicles" icon="car" title="Your vehicles" subtitle="Add or remove vehicles" />
        <ListRow href="/share-location" icon="navigation" title="Share location" subtitle="Send your position to family" />
        <ListRow href="/helplines" icon="phone" title="Emergency helplines" subtitle="112, 1073, 1033" />
        <ListRow href="/breathe" icon="smile" title="Take a moment" subtitle="A short breathing exercise" />
      </div>
    </Screen>
  );
}
