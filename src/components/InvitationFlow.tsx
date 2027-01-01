"use client";

import { useEffect, useRef, useState } from "react";
import { CoverSection } from "@/components/CoverSection";
import { FloralDivider } from "@/components/FloralDivider";
import { VerseSection } from "@/components/VerseSection";
import { ScratchReveal } from "@/components/ScratchReveal";
import { CountdownSection } from "@/components/CountdownSection";
import { VenueSection } from "@/components/VenueSection";
import { RsvpForm } from "@/components/RsvpForm";
import { RevealOnScroll } from "@/components/RevealOnScroll";

const TRACKS = [
  encodeURI("invitationSound.mp3"),
];

export function InvitationFlow() {
  const [opened, setOpened] = useState(false);
  const [muted, setMuted] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!opened) return;
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById("verse");
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, [opened]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.5;
    audio.muted = muted;
  }, [muted]);

  useEffect(() => {
    if (!opened) return;
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.5;
    audio.play().catch(() => {
      // Ignore if browser blocks playback
    });
  }, [trackIndex, opened]);

  const handleOpen = () => {
    setOpened(true);
    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.5;
      audio.muted = muted;
      audio.play().catch(() => {
        // Ignore if browser blocks playback
      });
    }
  };

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.5;
      audio.muted = nextMuted;
      if (!nextMuted && audio.paused && opened) {
        audio.play().catch(() => { });
      }
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={TRACKS[trackIndex]}
        preload="auto"
        onCanPlay={() => {
          if (opened && !muted && audioRef.current?.paused) {
            audioRef.current.volume = 0.5;
            audioRef.current.play().catch(() => {});
          }
        }}
        onEnded={() => setTrackIndex((i) => (i + 1) % TRACKS.length)}
      />

      {opened && (
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? "تشغيل الصوت" : "كتم الصوت"}
          title={muted ? "تشغيل الصوت" : "كتم الصوت"}
          className="fixed bottom-5 left-5 z-50 w-11 h-11 rounded-full bg-surface-elevated/95 backdrop-blur border border-outline text-outline shadow-md flex items-center justify-center transition-colors duration-state-change hover:bg-surface-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface"
        >
          {muted ? (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5L6 9H2v6h4l5 4V5z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M23 9l-6 6M17 9l6 6" />
            </svg>
          ) : (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5L6 9H2v6h4l5 4V5z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.54 8.46a5 5 0 010 7.07M19.07 4.93a10 10 0 010 14.14" />
            </svg>
          )}
        </button>
      )}

      <CoverSection onOpen={handleOpen} />

      {opened && (
        <div className="w-full flex flex-col">
          <FloralDivider />
          <RevealOnScroll>
            <VerseSection />
          </RevealOnScroll>
          <FloralDivider />
          <RevealOnScroll>
            <ScratchReveal />
          </RevealOnScroll>
          <FloralDivider />
          <RevealOnScroll>
            <CountdownSection />
          </RevealOnScroll>
          <FloralDivider />
          <RevealOnScroll>
            <VenueSection />
          </RevealOnScroll>
          <FloralDivider />
          <RevealOnScroll>
            <RsvpForm />
          </RevealOnScroll>
        </div>
      )}
    </>
  );
}
