"use client";

import { useEffect, useState } from "react";

import DecorativeImage from "@/components/invitation/DecorativeImage";
import StorySection from "@/components/invitation/StorySection";
import { listVisibleWishes, type VisibleWish } from "@/lib/invitation-api";
import { STORY_ASSETS } from "@/lib/invitation-story";

function formatArchiveDate(dateString: string): string {
  const date = new Date(dateString);
  if (!Number.isFinite(date.getTime())) return "";

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export default function WishesSection() {
  const assets = STORY_ASSETS.rsvp;
  const [wishes, setWishes] = useState<VisibleWish[]>([]);
  const [status, setStatus] = useState<"loading" | "loaded" | "failed">("loading");

  useEffect(() => {
    let cancelled = false;

    void listVisibleWishes(50).then((result) => {
      if (cancelled) return;
      if (result.status === "loaded") setWishes(result.wishes);
      setStatus(result.status === "loaded" ? "loaded" : "failed");
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <StorySection figmaNode="wishes" section="wishes">
      <div className="absolute inset-0 text-[#453F2F]">
        <DecorativeImage
          src={assets.topCanopy}
          box={{ left: -65, top: -72, width: 522, height: 301 }}
          sizes="522px"
          imageStyle={{ objectPosition: "bottom" }}
        />
        <DecorativeImage
          src={assets.blurredVines}
          box={{ left: -545, top: -115, width: 1136, height: 269, filter: "blur(3px)" }}
          imageBox={{ left: "-0.01%", top: "-345.35%", width: "100.02%", height: "750.93%" }}
          sizes="1136px"
        />

        <header className="absolute top-[70px] left-0 z-10 w-full text-center">
          <h2 className="font-playfair text-[39px] leading-[52px] tracking-[1.1px]">
            Wishes &amp; Prayers
          </h2>
          <p className="font-literata mt-1 text-[12px] leading-5">
            Messages shared for Kinan &amp; Faiz
          </p>
        </header>
        <DecorativeImage
          src={assets.headingFlourish}
          box={{ left: 101, top: 150, width: 191, height: 29 }}
          sizes="191px"
          imageStyle={{ objectPosition: "bottom" }}
        />

        <section className="absolute top-[198px] left-[25px] z-10 w-[343px] rounded-[24px] border border-[#7C5649]/15 bg-[#E9DCCB]/90 px-5 py-6 text-center shadow-[0_18px_45px_-28px_rgba(69,63,47,0.65)]">
          <h3 className="font-playfair text-[20px]">Our celebration is complete</h3>
          <p className="font-literata mt-3 text-[12px] leading-5">
            This invitation is now an archive. Thank you for every kind wish and prayer shared with us.
          </p>
        </section>

        <section
          aria-label="Guest wishes"
          className="absolute top-[370px] left-[25px] z-10 flex h-[434px] w-[343px] flex-col"
        >
          <h3 className="font-playfair text-center text-[16px] font-bold tracking-[0.06em] uppercase">
            Messages from our guests
          </h3>
          <div className="mx-auto mt-1 mb-3 h-px w-16 bg-[#7C5649]/35" />
          <div className="min-h-0 flex-1 [scrollbar-width:none] space-y-3 overflow-y-auto px-2 pb-8 [&::-webkit-scrollbar]:hidden">
            {status === "loading" ? (
              <p className="font-literata mt-6 text-center text-xs italic opacity-60">Loading wishes...</p>
            ) : status === "failed" ? (
              <p role="alert" className="font-literata mt-6 text-center text-xs italic opacity-60">
                Wishes could not be loaded right now.
              </p>
            ) : wishes.length === 0 ? (
              <p className="font-literata mt-6 text-center text-xs italic opacity-60">No wishes were archived.</p>
            ) : (
              wishes.map((wish, index) => (
                <article key={index} className="border-b border-[#7C5649]/15 pb-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-playfair text-[13px] font-bold">{wish.senderName}</h4>
                    <time className="shrink-0 font-sans text-[9px] opacity-55">{formatArchiveDate(wish.createdAt)}</time>
                  </div>
                  <p className="font-literata mt-1 text-[11px] leading-[16px] whitespace-pre-wrap italic">
                    &ldquo;{wish.message}&rdquo;
                  </p>
                </article>
              ))
            )}
          </div>
          <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-10 bg-gradient-to-t from-[#FAEBE0] to-transparent" />
        </section>
      </div>
    </StorySection>
  );
}
