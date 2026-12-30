import { BackgroundPattern } from "@/components/BackgroundPattern";
import { InvitationFlow } from "@/components/InvitationFlow";

export default function HomePage() {
  return (
    <main className="relative w-full max-w-md mx-auto flex flex-col overflow-hidden">
      <BackgroundPattern />
      <InvitationFlow />
    </main>
  );
}
