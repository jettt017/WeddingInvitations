"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import DecorativeImage from "@/components/invitation/DecorativeImage";
import StorySection from "@/components/invitation/StorySection";
import { STORY_ASSETS, WEDDING_EVENT } from "@/lib/invitation-story";

const anim = (delay: number, y = 20) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as const },
});

const fadeAnim = (delay: number) => ({
  initial: { opacity: 0, scale: 1.01 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] as const },
});

function ReceptionCard() {
  return (
    <motion.article
      className="absolute top-[563px] left-[39px] h-[328.7px] w-[315.283px] rounded-[20.124px] border border-black bg-[#FAEBE0]"
      {...anim(0.4, 25)}
    >
      <div className="absolute top-[34px] left-1/2 size-[43px] -translate-x-1/2">
        <Image
          src={STORY_ASSETS.dateEvent.giftIcon}
          alt=""
          fill
          sizes="43px"
          className="object-contain"
        />
      </div>
      <h3 className="font-playfair absolute top-[98px] w-full text-center text-[19.925px] leading-[28.692px] tracking-[0.6062px]">
        RESEPSI
      </h3>
      <p className="font-playfair absolute top-[142px] w-full text-center text-[16.271px] leading-[22.78px] font-bold tracking-[0.4068px]">
        {WEDDING_EVENT.timeLabel}
      </p>
      <div className="font-playfair absolute top-[184px] left-[20px] w-[275px] text-center tracking-[0.3px]">
        <p className="text-[15.2px] leading-5 font-bold">{WEDDING_EVENT.room}</p>
        <p className="text-[15.2px] leading-5">{WEDDING_EVENT.venue}</p>
        <p className="text-[13.2px] leading-[18px]">{WEDDING_EVENT.displayAddress}</p>
      </div>
      <a
        href={WEDDING_EVENT.mapUrl}
        target="_blank"
        rel="noreferrer"
        className="font-playfair absolute top-[278px] left-1/2 flex -translate-x-1/2 items-center gap-2 text-[16px] leading-6 whitespace-nowrap underline underline-offset-4 focus-visible:rounded-sm focus-visible:outline-2"
      >
        OPEN MAP
        <Image src={STORY_ASSETS.dateEvent.mapPin} alt="" width={12} height={15} />
      </a>
    </motion.article>
  );
}

export default function DateEventSection() {
  const assets = STORY_ASSETS.dateEvent;

  return (
    <StorySection figmaNode="106:2" section="date-event" height={938}>
      <DecorativeImage
        src={assets.topCanopy}
        box={{ left: -196, top: -97, width: 718, height: 173 }}
        sizes="718px"
        imageStyle={{ objectPosition: "bottom" }}
        {...fadeAnim(0.1)}
      />

      <motion.h2
        className="font-playfair absolute top-[48px] left-[78px] text-[30.699px] leading-[44.207px] tracking-[0.934px]"
        {...anim(0.15)}
      >
        OUR WEDDING DAY
      </motion.h2>
      <DecorativeImage
        src={assets.dateFlourish}
        box={{ left: 124, top: 114, width: 154, height: 38 }}
        sizes="154px"
        imageStyle={{ objectPosition: "bottom" }}
        {...fadeAnim(0.2)}
      />
      <motion.p
        className="font-playfair absolute top-[164px] w-full text-center text-[22.317px] leading-[32.137px] tracking-[0.679px]"
        {...anim(0.25)}
      >
        August, 16th 2026
      </motion.p>
      <motion.p
        className="font-playfair absolute top-[220px] left-[50px] w-[293px] text-center text-[18px] leading-7 tracking-[0.45px]"
        {...anim(0.3, 15)}
      >
        Thank you for celebrating this special day with us.
      </motion.p>

      <motion.div
        role="status"
        className="font-playfair absolute top-[318px] left-1/2 flex h-[50.475px] w-[268px] -translate-x-1/2 items-center justify-center gap-3 rounded-full bg-[#D6C8B6] text-[15.2px] font-bold tracking-[0.35px] text-[#453F2F]"
        {...anim(0.35)}
      >
        CELEBRATED WITH LOVE
        <Image src={assets.calendarIcon} alt="" width={19} height={19} />
      </motion.div>
      <DecorativeImage
        src={assets.butterfly}
        box={{ left: 310, top: 291, width: 32, height: 57 }}
        sizes="32px"
        imageStyle={{ objectFit: "cover" }}
        {...fadeAnim(0.4)}
      />

      <DecorativeImage
        src={assets.tornTransition}
        box={{ left: 0, top: 275, width: 393, height: 173 }}
        sizes="393px"
        {...fadeAnim(0.1)}
      />
      <DecorativeImage
        src={assets.paperTear}
        box={{ left: -236, top: 365, width: 948, height: 129 }}
        imageBox={{ left: 0, top: "-938.89%", width: "100%", height: "1977.78%" }}
        sizes="948px"
        {...fadeAnim(0.15)}
      />
      <DecorativeImage
        src={assets.leftLeaves}
        box={{ left: -130, top: 409, width: 240, height: 154 }}
        sizes="240px"
        imageStyle={{ objectPosition: "bottom" }}
        {...fadeAnim(0.2)}
      />
      <DecorativeImage
        src={assets.rightLeaves}
        box={{ left: 276, top: 797, width: 156, height: 182 }}
        sizes="156px"
        imageStyle={{ objectPosition: "bottom" }}
        {...fadeAnim(0.25)}
      />

      <motion.h2
        className="font-playfair absolute top-[462px] left-[78px] text-[30.699px] leading-[44.207px] tracking-[0.934px]"
        {...anim(0.3, 15)}
      >
        EVENT DETAILS
      </motion.h2>
      <DecorativeImage
        src={assets.sectionFlourish}
        box={{ left: 86, top: 528, width: 221, height: 23 }}
        sizes="221px"
        imageStyle={{ objectPosition: "bottom" }}
        {...fadeAnim(0.35)}
      />

      <ReceptionCard />

      <DecorativeImage
        src={assets.bottomFoliage}
        box={{ left: -237, top: 685, width: 534, height: 397 }}
        sizes="534px"
        imageStyle={{ objectPosition: "bottom" }}
        {...fadeAnim(0.6)}
      />
      <DecorativeImage
        src={assets.branchVines}
        box={{ left: -595, top: 448, width: 1268, height: 880, transform: "rotate(77.86deg)" }}
        sizes="1268px"
        imageStyle={{ objectFit: "cover" }}
        {...fadeAnim(0.2)}
      />
      <DecorativeImage
        src={assets.branchVines}
        box={{
          left: 176,
          top: 439,
          width: 850,
          height: 1256,
          transform: "rotate(169.54deg) scaleY(-1)",
        }}
        sizes="850px"
        imageStyle={{ objectFit: "cover" }}
        {...fadeAnim(0.25)}
      />
    </StorySection>
  );
}
