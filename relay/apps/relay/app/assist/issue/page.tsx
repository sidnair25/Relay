"use client";

import { AppBar, Button, PageHeading, Screen, SelectField, Steps, TextArea } from "@relay/ui";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { DriverTabs } from "@/components/common";
import { issueAreas } from "@/lib/data";
import { useStore } from "@/lib/store";

// "05 Describe the issue"
export default function DescribeIssue() {
  const router = useRouter();
  const { request, updateRequest } = useStore();
  const [area, setArea] = useState(request.area ?? "Engine");
  const [problem, setProblem] = useState(request.problem ?? issueAreas.Engine[0]);
  const [notes, setNotes] = useState(request.notes ?? "");

  return (
    <Screen
      header={<AppBar backHref="/assist" title="Get assistance" />}
      tabs={<DriverTabs active="Assist" />}
      footer={
        <Button
          onClick={() => {
            updateRequest({ area, problem, notes, fromDiagnostics: false });
            router.push("/assist/location");
          }}
        >
          Continue
        </Button>
      }
    >
      <Steps current={2} total={3} />
      <PageHeading title="What’s going wrong?" description="Your best guess is fine. The mechanic will confirm." />
      <SelectField
        label="Which part of the vehicle?"
        options={Object.keys(issueAreas)}
        value={area}
        onChange={(e) => {
          setArea(e.target.value);
          setProblem(issueAreas[e.target.value][0]);
        }}
      />
      <SelectField label="What’s happening?" options={issueAreas[area]} value={problem} onChange={(e) => setProblem(e.target.value)} />
      <TextArea
        label="Anything else?"
        optional
        placeholder="For example: the temperature light came on and there’s a knocking sound."
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />
    </Screen>
  );
}
