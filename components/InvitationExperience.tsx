"use client";

import { useCallback, useEffect, useReducer, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";

import InvitationStory from "@/components/invitation/InvitationStory";
import MusicButton, { MusicProvider, useWeddingMusic } from "@/components/invitation/MusicButton";
import HeroBackground from "@/components/splash-screen/HeroBackground";
import { invitationViewReducer, resolveGuestGreetingName, resolveGuestSlug } from "@/lib/invitation";
import { type InvitationGuest, resolveInvitationGuest } from "@/lib/invitation-api";
import {
  INITIAL_STORY_INTERACTION,
  storyInteractionReducer,
} from "@/lib/invitation-story";

const transitionEase = [0.16, 1, 0.3, 1] as const;

function subscribeToGuestSlug(onStoreChange: () => void): () => void {
  window.addEventListener("popstate", onStoreChange);
  return () => window.removeEventListener("popstate", onStoreChange);
}

function InvitationExperienceContent() {
  const [view, dispatch] = useReducer(invitationViewReducer, "splash");
  const [interaction, dispatchInteraction] = useReducer(
    storyInteractionReducer,
    INITIAL_STORY_INTERACTION
  );
  const shouldReduceMotion = useReducedMotion();
  const { play: playWeddingMusic } = useWeddingMusic();
  const transactionRevealRef = useRef<HTMLButtonElement>(null);
  const [resolvedGuest, setResolvedGuest] = useState<InvitationGuest | null>(null);
  const [completedGuestLookupSlug, setCompletedGuestLookupSlug] = useState("");

  const guestSlug = useSyncExternalStore(
    subscribeToGuestSlug,
    () => resolveGuestSlug(window.location.search),
    () => ""
  );
  const guest = resolvedGuest?.slug === guestSlug ? resolvedGuest : null;
  const guestGreetingName = resolveGuestGreetingName({
    requestedSlug: guestSlug,
    completedSlug: completedGuestLookupSlug,
    displayName: guest?.displayName ?? null,
    canResolve: Boolean(guestSlug),
  });

  useEffect(() => {
    let cancelled = false;

    if (!guestSlug) {
      return;
    }

    void resolveInvitationGuest(guestSlug).then((result) => {
      if (cancelled) return;
      setResolvedGuest(result.status === "found" ? result.guest : null);
      setCompletedGuestLookupSlug(guestSlug);
    });

    return () => {
      cancelled = true;
    };
  }, [guestSlug]);

  const handleInvitationOpen = useCallback(() => {
    playWeddingMusic();
    dispatch({ type: "open" });
  }, [playWeddingMusic]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative h-dvh w-full overflow-hidden lg:h-full">
        <AnimatePresence mode="wait">
          {view === "splash" ? (
            <motion.div
              key="splash"
              className="absolute inset-0"
              exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.025 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: transitionEase }}
            >
              <HeroBackground guestName={guestGreetingName} onOpen={handleInvitationOpen} />
            </motion.div>
          ) : (
            <motion.div
              key="main"
              role="region"
              aria-labelledby="main-screen-title"
              tabIndex={0}
              className="focus-visible:ring-brand-gold-dark absolute inset-0 [scrollbar-width:none] overflow-x-hidden overflow-y-auto bg-[#FAEBE0] [-ms-overflow-style:none] focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset [&::-webkit-scrollbar]:hidden"
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.4, ease: transitionEase }}
            >
              <InvitationStory
                interaction={interaction}
                dispatch={dispatchInteraction}
                guest={guest}
                transactionRevealRef={transactionRevealRef}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {view === "main" ? <MusicButton className="fixed top-5 left-5 z-[70]" /> : null}
      </div>
    </MotionConfig>
  );
}

export default function InvitationExperience() {
  return (
    <MusicProvider>
      <InvitationExperienceContent />
    </MusicProvider>
  );
}
