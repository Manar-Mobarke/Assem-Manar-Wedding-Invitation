import { BackgroundPattern } from "@/components/BackgroundPattern";
import { CoverSection } from "@/components/CoverSection";
import { DiamondDivider } from "@/components/DiamondDivider";
import { VerseSection } from "@/components/VerseSection";
import { ScratchReveal } from "@/components/ScratchReveal";
import { CountdownSection } from "@/components/CountdownSection";
import { VenueSection } from "@/components/VenueSection";
import { RsvpForm } from "@/components/RsvpForm";

export default function HomePage() {
  return (
    <main className="relative w-full max-w-md mx-auto flex flex-col overflow-hidden">
      <BackgroundPattern />
      <CoverSection />
      <DiamondDivider />
      <VerseSection />
      <DiamondDivider />
      <ScratchReveal />
      <DiamondDivider />
      <CountdownSection />
      <VenueSection />
      <DiamondDivider />
      <RsvpForm />
    </main>
  );
}
