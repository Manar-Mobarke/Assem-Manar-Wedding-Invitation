"use client";

import { useEffect, useState } from "react";
import { CoverSection } from "@/components/CoverSection";
import { DiamondDivider } from "@/components/DiamondDivider";
import { VerseSection } from "@/components/VerseSection";
import { ScratchReveal } from "@/components/ScratchReveal";
import { CountdownSection } from "@/components/CountdownSection";
import { VenueSection } from "@/components/VenueSection";
import { RsvpForm } from "@/components/RsvpForm";

export function InvitationFlow() {
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    if (!opened) return;
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById("verse");
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, [opened]);

  return (
    <>
      <CoverSection onOpen={() => setOpened(true)} />

      {opened && (
        <div className="w-full flex flex-col">
          <DiamondDivider />
          <VerseSection />
          <DiamondDivider />
          <ScratchReveal />
          <DiamondDivider />
          <CountdownSection />
          <VenueSection />
          <DiamondDivider />
          <RsvpForm />
        </div>
      )}
    </>
  );
}
