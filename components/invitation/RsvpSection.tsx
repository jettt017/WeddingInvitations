"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import DecorativeImage from "@/components/invitation/DecorativeImage";
import StorySection from "@/components/invitation/StorySection";
import type { InvitationGuest } from "@/lib/invitation-api";
import { STORY_ASSETS } from "@/lib/invitation-story";

interface RsvpSectionProps {
  guest: InvitationGuest | null;
  completed?: boolean;
}

const enter = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] as const },
});

export default function RsvpSection({ guest, completed = false }: RsvpSectionProps) {
  const assets = STORY_ASSETS.rsvp;
  const label = completed ? "RSVP RECEIVED" : "RSVP CLOSED";
  const description = completed
    ? "Thank you, your attendance confirmation is saved in our wedding archive."
    : guest
      ? "The attendance confirmation period has ended. Thank you for being part of our celebration."
      : "Open a personal invitation link to view its archived attendance status.";

  return (
    <StorySection figmaNode="115:151" section="rsvp-intro">
      <div data-figma-node="115:151" className="absolute inset-0">
        <DecorativeImage
          src={assets.topCanopy}
          box={{ left: -65, top: -58, width: 522, height: 301 }}
          sizes="522px"
          imageStyle={{ objectPosition: "bottom" }}
        />
        <DecorativeImage
          src={assets.blurredVines}
          box={{ left: -545, top: -102, width: 1136, height: 269, filter: "blur(3.5px)" }}
          imageBox={{ left: "-0.01%", top: "-345.35%", width: "100.02%", height: "750.93%" }}
          sizes="1136px"
        />
        <motion.h2
          className="font-playfair absolute top-[94px] left-1/2 -translate-x-1/2 text-[45.052px] leading-[64.876px] tracking-[1.3707px]"
          {...enter(0.1)}
        >
          RSVP
        </motion.h2>
        <DecorativeImage
          src={assets.headingFlourish}
          box={{ left: 81, top: 172, width: 231, height: 37 }}
          sizes="231px"
          imageStyle={{ objectPosition: "bottom" }}
        />
        <motion.p
          className="font-playfair absolute top-[224px] left-[42px] w-[309px] text-center text-[14.5px] leading-6 tracking-[0.291px]"
          {...enter(0.2)}
        >
          {description}
        </motion.p>
        <motion.div
          role="status"
          className="font-playfair absolute top-[320px] left-1/2 flex h-[50px] w-[297px] -translate-x-1/2 items-center justify-center gap-4 rounded-full bg-[#D6C8B6] text-[15.2px] font-bold tracking-[0.4px] text-[#453F2F]"
          {...enter(0.3)}
        >
          {label}
          <Image src={assets.envelope} alt="" width={22} height={19} />
        </motion.div>
        <DecorativeImage
          src={assets.tornTransition}
          box={{ left: 0, top: 436, width: 393, height: 183, transform: "rotate(180deg)" }}
          sizes="393px"
        />
        <DecorativeImage
          src={assets.paperTear}
          box={{ left: -236, top: 381, width: 948, height: 129, transform: "rotate(-177.32deg) scaleY(-1)" }}
          imageBox={{ left: 0, top: "-938.89%", width: "100%", height: "1977.78%" }}
          sizes="948px"
        />
      </div>
    </StorySection>
  );
}
