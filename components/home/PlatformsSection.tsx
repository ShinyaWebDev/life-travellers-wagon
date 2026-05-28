"use client";

import { useEffect, useRef } from "react";
import { Mic2, Video, Music, Radio } from "lucide-react";

const platforms = [
  {
    name: "Spotify",
    icon: Music,
    color: "#1DB954",
    bg: "rgba(29,185,84,0.08)",
    href: "https://open.spotify.com/show/1Y1ZqXGRuUwjHA5u5voKps",
  },
  {
    name: "Apple Podcasts",
    icon: Mic2,
    color: "#B150E2",
    bg: "rgba(177,80,226,0.08)",
    href: "#",
  },
  {
    name: "YouTube",
    icon: Video,
    color: "#FF0000",
    bg: "rgba(255,0,0,0.08)",
    href: "https://www.youtube.com/@LifeTravellersWagon",
  },
  {
    name: "stand.fm",
    icon: Radio,
    color: "#F5A623",
    bg: "rgba(245,166,35,0.08)",
    href: "https://stand.fm/channels/69f9b35135ae73791e0dfa2d",
  },
];

export default function PlatformsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;
    let cancelled = false;

    async function init() {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");

      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        gsap.fromTo(
          ".platform-btn",
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              once: true,
            },
          },
        );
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
      style={{ backgroundColor: "#0E1826" }}
      className="py-28 px-6"
    >
      <div className="max-w-4xl mx-auto text-center">
        <p
          className="text-amber text-xs tracking-[0.4em] mb-4"
          style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
        >
          LISTEN NOW
        </p>
        <h2
          className="text-cream mb-4 leading-none"
          style={{
            fontFamily: "var(--font-bebas-neue), sans-serif",
            fontSize: "clamp(2rem, 5vw, 4rem)",
            letterSpacing: "0.05em",
          }}
        >
          聴く場所を選んでください
        </h2>
        <p
          className="text-warm-gray text-sm mb-14 tracking-widest"
          style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
        >
          お好きなプラットフォームでお楽しみください。
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {platforms.map(({ name, icon: Icon, color, bg, href }) => (
            <a
              key={name}
              href={href}
              className="platform-btn group flex flex-col items-center gap-4 py-8 px-4 rounded-lg border border-white/8 transition-all duration-300 hover:-translate-y-1"
              style={{
                backgroundColor: bg,
                borderColor: "rgba(255,255,255,0.06)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = color;
                (e.currentTarget as HTMLElement).style.boxShadow =
                  `0 8px 32px ${color}22`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor =
                  "rgba(255,255,255,0.06)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              <Icon size={28} style={{ color }} />
              <span
                className="text-cream text-sm tracking-widest"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                {name}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
