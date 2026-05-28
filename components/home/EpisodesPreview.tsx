"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Clock, Calendar, ArrowRight } from "lucide-react";
import { episodes } from "@/lib/data/episodes";

export default function EpisodesPreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const latest = episodes.slice(0, 3);

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;
    let cancelled = false;

    async function init() {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");

      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      // Wrap in gsap.context so ctx.revert() cleans up inline styles and
      // kills the ScrollTrigger on unmount — prevents cards from staying
      // invisible (opacity:0) when navigating back to this page.
      ctx = gsap.context(() => {
        // gsap.from() has immediateRender:true by default — it sets opacity:0
        // on every card the instant GSAP loads, BEFORE the ScrollTrigger fires.
        // If the trigger position is miscalculated (HeroSection's pin spacer
        // shifts the layout), the cards stay permanently invisible.
        //
        // gsap.fromTo() has immediateRender:false by default — the cards stay
        // at their natural opacity:1 until the trigger actually fires, so they
        // are always visible even if the animation never plays.
        gsap.fromTo(
          ".ep-preview-card",
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.15,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );

        // Recalculate all ScrollTrigger positions after this section's trigger
        // is set up — accounts for HeroSection's pin spacer shifting the layout.
        ScrollTrigger.refresh();
      }, sectionRef);
    }

    init();
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{ backgroundColor: "#111827" }}
      className="py-28 px-6"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <div>
            <p
              className="text-amber text-xs tracking-[0.4em] mb-3"
              style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
            >
              LATEST EPISODES
            </p>
            <h2
              className="text-cream leading-none"
              style={{
                fontFamily: "var(--font-bebas-neue), sans-serif",
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                letterSpacing: "0.05em",
              }}
            >
              最新エピソード
            </h2>
          </div>
          <Link
            href="/episodes"
            className="inline-flex items-center gap-2 text-warm-gray hover:text-amber text-sm tracking-widest transition-colors group self-start md:self-auto"
            style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
          >
            すべて見る
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latest.map((ep) => (
            <article
              key={ep.id}
              className="ep-preview-card group relative flex flex-col p-7 transition-all duration-300 cursor-pointer"
              style={{
                backgroundColor: "#1A2538",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "#F5A623";
                (e.currentTarget as HTMLElement).style.transform =
                  "translateY(-6px)";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 20px 48px rgba(245,166,35,0.12)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor =
                  "rgba(255,255,255,0.06)";
                (e.currentTarget as HTMLElement).style.transform =
                  "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              {/* Episode number */}
              <div className="flex items-center justify-between mb-6">
                <span
                  className="text-amber text-4xl leading-none"
                  style={{
                    fontFamily: "var(--font-bebas-neue), sans-serif",
                    letterSpacing: "0.05em",
                  }}
                >
                  #{String(ep.id).padStart(2, "0")}
                </span>
                <div className="flex gap-2 flex-wrap justify-end">
                  {ep.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] px-2 py-1 tracking-wider"
                      style={{
                        backgroundColor: "rgba(245,166,35,0.1)",
                        color: "#F5A623",
                        fontFamily: "var(--font-noto-sans-jp), sans-serif",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Title */}
              <h3
                className="text-cream text-lg leading-snug mb-3 flex-1"
                style={{
                  fontFamily: "var(--font-noto-sans-jp), sans-serif",
                  fontWeight: 700,
                }}
              >
                {ep.title}
              </h3>

              {/* Description */}
              <p
                className="text-warm-gray text-sm leading-relaxed mb-6"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                {ep.description.slice(0, 60)}…
              </p>

              {/* Meta */}
              <div className="flex items-center justify-between text-warm-gray text-xs tracking-wider">
                <span className="flex items-center gap-1.5">
                  <Clock size={11} />
                  {ep.duration}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar size={11} />
                  {ep.date}
                </span>
              </div>

              {/* Hover bar */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
