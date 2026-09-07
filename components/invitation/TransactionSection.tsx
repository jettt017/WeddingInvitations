"use client";

import type { RefObject } from "react";
import { motion, useReducedMotion } from "framer-motion";

import DecorativeImage from "@/components/invitation/DecorativeImage";
import StorySection from "@/components/invitation/StorySection";
import { STORY_ASSETS, type StoryInteractionState } from "@/lib/invitation-story";

interface TransactionSectionProps {
  mode: StoryInteractionState["transaction"];
  onReveal: () => void;
  revealButtonRef?: RefObject<HTMLButtonElement | null>;
}

export default function TransactionSection({
  mode,
  onReveal,
  revealButtonRef,
}: TransactionSectionProps) {
  const assets = STORY_ASSETS.transaction;
  const shouldReduceMotion = useReducedMotion();

  return (
    <StorySection figmaNode="244:41" section="transaction" height={518} className="isolate">
      <div data-figma-node="244:41" aria-labelledby="transaction-title" className="absolute inset-0">
        <div aria-hidden="true" className="absolute top-[355px] left-0 h-[163px] w-[393px] bg-gradient-to-b from-transparent to-black/10" />
        <DecorativeImage
          src={assets.topLeaves}
          box={{ left: -26, top: 0, width: 223, height: 272, zIndex: 2 }}
          imageBox={{ left: "-0.07%", top: "-45.96%", width: "100.14%", height: "145.96%" }}
          sizes="223px"
        />
        <DecorativeImage
          src={assets.topLeaves}
          box={{ left: 197, top: 0, width: 223, height: 272, zIndex: 2, transform: "scaleX(-1)" }}
          imageBox={{ left: "-0.07%", top: "-45.96%", width: "100.14%", height: "145.96%" }}
          sizes="223px"
        />
        <DecorativeImage src={assets.paperTear} box={{ left: -77, top: 0, width: 547, height: 34, zIndex: 3 }} sizes="547px" imageStyle={{ objectFit: "cover" }} />
        <DecorativeImage
          src={assets.bottomFoliage}
          box={{ left: -254, top: 217, width: 675, height: 722, zIndex: 1 }}
          imageBox={{ left: 0, top: "-66.15%", width: "100%", height: "166.26%" }}
          sizes="675px"
        />
        <DecorativeImage
          src={assets.bottomFoliage}
          box={{ left: -29, top: 230, width: 675, height: 709, zIndex: 1, transform: "scaleX(-1)" }}
          imageBox={{ left: 0, top: "-69.29%", width: "100%", height: "169.39%" }}
          sizes="675px"
        />

        <header className="absolute top-[41px] left-0 z-10 w-full text-center text-black">
          <h2 id="transaction-title" className="font-playfair text-[30.059px] leading-[43.285px] font-bold tracking-[0.9145px]">
            SUPPORT THE STORY
          </h2>
          <p className="font-playfair -mt-[9px] text-[17.908px] leading-[25.787px] tracking-[0.5448px]">Be Part of This Journey</p>
        </header>

        <button
          ref={revealButtonRef}
          type="button"
          onClick={onReveal}
          aria-expanded={mode === "revealed"}
          aria-controls="transaction-archive-details"
          className={`font-playfair absolute left-1/2 z-20 -translate-x-1/2 rounded-full border border-[#7C5649]/35 bg-[#EEE3D4]/95 font-bold tracking-[1.3px] text-[#5B4037] shadow-[0_8px_22px_rgba(73,48,38,0.16)] transition-[top,width,height,background-color] focus-visible:ring-2 focus-visible:ring-[#7C5649] focus-visible:ring-offset-2 focus-visible:outline-none ${
            mode === "ready" ? "top-[151px] h-[72px] w-[285px] text-[14px] active:bg-[#E2D1BD]" : "top-[108px] h-[30px] w-[204px] text-[10.5px] active:bg-[#E2D1BD]"
          }`}
        >
          {mode === "ready" ? "TAP TO REVEAL" : "TAP AGAIN TO HIDE"}
          {mode === "ready" ? <span className="mt-1 block text-[9px] font-normal tracking-[0.8px]">Wedding gift information</span> : null}
        </button>

        <div id="transaction-archive-details" className="absolute inset-0 z-10" aria-live="polite">
          {mode === "ready" ? (
            <p className="font-playfair absolute top-[244px] left-[65px] w-[263px] text-center text-[12px] leading-[18px] text-[#5B4037]/80">
              Tap to read the archived wedding-gift notice.
            </p>
          ) : (
            <motion.p
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
              className="font-playfair absolute top-[184px] left-[49px] w-[295px] text-center text-[14px] leading-[23px] text-[#453F2F]"
            >
              Our celebration has concluded. Wedding-gift account details are no longer available in this archive.
            </motion.p>
          )}
        </div>
        <div aria-hidden="true" className="absolute top-[472px] left-[181px] z-10 flex items-center gap-[7px]"><span className="size-[5px] rotate-45 bg-black" /><span className="size-[8px] rotate-45 bg-black" /><span className="size-[5px] rotate-45 bg-black" /></div>
      </div>
    </StorySection>
  );
}
