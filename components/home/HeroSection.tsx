"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import WagonSVG from "@/components/ui/WagonSVG";

/* ─── Scene Layers ─── */

function CloudsLayer() {
  return (
    <svg
      viewBox="0 0 2880 160"
      className="w-full"
      preserveAspectRatio="xMidYMid meet"
    >
      {[
        { cx: 120, cy: 55, rx: 110, ry: 38 },
        { cx: 220, cy: 40, rx: 70, ry: 25 },
        { cx: 350, cy: 70, rx: 90, ry: 32 },
        { cx: 600, cy: 45, rx: 130, ry: 42 },
        { cx: 740, cy: 30, rx: 80, ry: 28 },
        { cx: 1000, cy: 60, rx: 120, ry: 40 },
        { cx: 1150, cy: 38, rx: 85, ry: 30 },
        { cx: 1380, cy: 50, rx: 100, ry: 35 },
        { cx: 1600, cy: 65, rx: 140, ry: 45 },
        { cx: 1800, cy: 35, rx: 90, ry: 32 },
        { cx: 2000, cy: 55, rx: 110, ry: 38 },
        { cx: 2200, cy: 42, rx: 75, ry: 28 },
        { cx: 2500, cy: 60, rx: 125, ry: 42 },
        { cx: 2750, cy: 45, rx: 95, ry: 33 },
      ].map((c, i) => (
        <ellipse
          key={i}
          cx={c.cx}
          cy={c.cy}
          rx={c.rx}
          ry={c.ry}
          fill="white"
          opacity={0.07 + (i % 3) * 0.02}
        />
      ))}
    </svg>
  );
}

function MountainsLayer() {
  return (
    <svg viewBox="0 0 2880 280" className="w-full" preserveAspectRatio="none">
      {/* Far mountains */}
      <path
        d="M0,280 L0,200 L100,130 L200,190 L320,90 L440,170 L560,80 L680,155 L800,110 L920,180 L1040,95 L1160,165 L1280,100 L1400,175 L1520,115 L1640,185 L1760,120 L1880,190 L2000,105 L2120,170 L2240,130 L2360,195 L2480,115 L2600,180 L2720,135 L2880,200 L2880,280 Z"
        fill="#253660"
        opacity="0.9"
      />
      {/* Mid mountains */}
      <path
        d="M0,280 L0,230 L160,185 L280,215 L400,165 L520,205 L640,175 L760,220 L880,180 L1000,215 L1120,170 L1240,210 L1360,190 L1480,225 L1600,185 L1720,220 L1840,195 L1960,230 L2080,185 L2200,215 L2320,195 L2440,225 L2560,200 L2680,220 L2800,205 L2880,230 L2880,280 Z"
        fill="#1D3056"
        opacity="0.95"
      />
    </svg>
  );
}

function TreesLayer() {
  const trees: { x: number; h: number; w: number }[] = [];
  for (let i = 0; i < 60; i++) {
    trees.push({
      x: i * 50 + (i % 3) * 15,
      h: 55 + (i % 4) * 20,
      w: 22 + (i % 3) * 8,
    });
  }
  return (
    <svg viewBox="0 0 2880 120" className="w-full" preserveAspectRatio="none">
      {trees.map((t, i) => (
        <polygon
          key={i}
          points={`${t.x},120 ${t.x + t.w / 2},${120 - t.h} ${t.x + t.w},120`}
          fill={i % 5 === 0 ? "#3B4E2A" : "#2E3D1F"}
          opacity={0.7 + (i % 3) * 0.1}
        />
      ))}
    </svg>
  );
}

/* ─── Main Component ─── */

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const wagonRef = useRef<HTMLDivElement>(null);
  const leftWheelRef = useRef<SVGGElement>(null);
  const rightWheelRef = useRef<SVGGElement>(null);
  const cloudsRef = useRef<HTMLDivElement>(null);
  const mountainsRef = useRef<HTMLDivElement>(null);
  const treesRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const roadDashRef = useRef<SVGLineElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;
    // Tracks whether the component unmounted before the async init resolved.
    // If true we skip GSAP setup entirely so no stale context is left running.
    let cancelled = false;

    async function init() {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");

      // Guard: component may have unmounted while we were awaiting the imports.
      // Without this check ctx would be set up and never reverted → duplicate
      // animations on every back-navigation.
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        const isMobile = window.innerWidth < 768;
        const vw = window.innerWidth;
        const wagonW = 240;

        // ── Pre-position the wagon off-screen IMMEDIATELY ──────────────────
        // The amber wagon body (#F5A623) sits at `left: 0` until GSAP takes
        // over. Without this set() call the wagon is briefly visible at the
        // left edge on every mount, causing the yellow flash on back-navigation.
        gsap.set(wagonRef.current, { x: -wagonW - 60 });

        // Page-load text reveal
        const lines =
          heroTextRef.current?.querySelectorAll<HTMLElement>(".hero-line");
        if (lines && lines.length > 0) {
          gsap.from(lines, {
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.25,
            delay: 0.2,
            ease: "power3.out",
          });
        }

        if (isMobile) {
          // On mobile: wagon drives in from the left and parks at the right
          // edge (fully visible). Wheels spin in sync. CTA fades in after
          // the wagon arrives.
          const endX = vw - wagonW - 16; // 16px margin from right edge
          const mobileDist = endX - (-wagonW - 160); // total pixels traveled
          const mobileRotations = mobileDist / (2 * Math.PI * 24);

          gsap.to(wagonRef.current, {
            x: endX,
            duration: 2,
            delay: 0.3,
            ease: "power2.out",
          });

          if (leftWheelRef.current) {
            gsap.to(leftWheelRef.current, {
              rotation: 360 * mobileRotations,
              transformOrigin: "50% 50%",
              duration: 2,
              delay: 0.3,
              ease: "power2.out",
            });
          }
          if (rightWheelRef.current) {
            gsap.to(rightWheelRef.current, {
              rotation: 360 * mobileRotations,
              transformOrigin: "50% 50%",
              duration: 2,
              delay: 0.3,
              ease: "power2.out",
            });
          }

          gsap.to(ctaRef.current, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: 2.6,
          });
          return;
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=200%",
            scrub: 1.5,
            pin: pinRef.current,
            anticipatePin: 1,
            pinSpacing: true,
          },
        });

        // Wagon travels across the full viewport
        tl.fromTo(
          wagonRef.current,
          { x: -wagonW - 60 },
          { x: vw + 80, ease: "none" },
          0,
        );

        // Wheel rotation (circumference ≈ 2π × 24px radius)
        const dist = vw + wagonW + 140;
        const rotations = dist / (2 * Math.PI * 24);

        if (leftWheelRef.current) {
          tl.to(
            leftWheelRef.current,
            {
              rotation: 360 * rotations,
              transformOrigin: "50% 50%",
              ease: "none",
            },
            0,
          );
        }
        if (rightWheelRef.current) {
          tl.to(
            rightWheelRef.current,
            {
              rotation: 360 * rotations,
              transformOrigin: "50% 50%",
              ease: "none",
            },
            0,
          );
        }

        // Parallax layers
        if (cloudsRef.current)
          tl.to(cloudsRef.current, { x: -(vw * 0.35), ease: "none" }, 0);
        if (mountainsRef.current)
          tl.to(mountainsRef.current, { x: -(vw * 0.12), ease: "none" }, 0);
        if (treesRef.current)
          tl.to(treesRef.current, { x: -(vw * 0.22), ease: "none" }, 0);

        // Road dash animation
        if (roadDashRef.current) {
          tl.to(
            roadDashRef.current,
            { strokeDashoffset: -900, ease: "none" },
            0,
          );
        }

        // CTA fades in from 75% of scroll
        tl.fromTo(
          ctaRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" },
          0.75,
        );

        // ── Recalculate trigger positions after setup ──────────────────────
        // On back-navigation the page layout may have shifted (pinned spacer
        // removed/re-added). refresh() forces ScrollTrigger to re-measure all
        // trigger start/end points so the animation isn't stuck at the wrong
        // scroll position.
        ScrollTrigger.refresh();
      }, sectionRef);
    }

    init();
    return () => {
      cancelled = true; // Prevent init() from setting up if still in-flight
      ctx?.revert(); // Tear down GSAP context (reverts all inline styles &
      // kills ScrollTrigger instances) if init() completed
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative">
      <div
        ref={pinRef}
        className="relative w-full overflow-hidden"
        style={{
          height: "100vh",
          background:
            "linear-gradient(180deg, #071325 0%, #0E1D38 35%, #1B2A4A 70%, #1E3052 100%)",
        }}
      >
        {/* Stars */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          {Array.from({ length: 80 }).map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: `${1 + (i % 3) * 0.8}px`,
                height: `${1 + (i % 3) * 0.8}px`,
                top: `${(i * 37 + 11) % 65}%`,
                left: `${(i * 53 + 7) % 100}%`,
                opacity: 0.1 + (i % 5) * 0.1,
              }}
            />
          ))}
        </div>

        {/* Clouds */}
        <div
          ref={cloudsRef}
          className="absolute top-0 left-0 w-[200%] pointer-events-none"
        >
          <CloudsLayer />
        </div>

        {/* Hero Text */}
        <div
          ref={heroTextRef}
          className="absolute left-0 right-0 text-center px-6 z-10 pointer-events-none"
          style={{ top: "12%" }}
        >
          <h1
            className="hero-line text-cream leading-none block"
            style={{
              fontFamily: "var(--font-noto-sans-jp), sans-serif",
              fontSize: "clamp(3rem, 10vw, 8rem)",
              fontWeight: 700,
              letterSpacing: "0.05em",
            }}
          >
            人生は旅。
          </h1>
          <h2
            className="hero-line text-amber block mt-2"
            style={{
              fontFamily: "var(--font-bebas-neue), sans-serif",
              fontSize: "clamp(2rem, 7vw, 6rem)",
              letterSpacing: "0.3em",
            }}
          >
            Still on the way.
          </h2>
          <p
            className="hero-line text-warm-gray mt-6 tracking-widest block"
            style={{
              fontFamily: "var(--font-noto-sans-jp), sans-serif",
              fontSize: "clamp(0.7rem, 1.5vw, 1rem)",
              letterSpacing: "0.25em",
            }}
          >
            40代。シドニー在住。人生という旅を語るポッドキャスト。
          </p>
        </div>

        {/* Mountains */}
        <div
          ref={mountainsRef}
          className="absolute left-0 w-[200%] pointer-events-none"
          style={{ bottom: "19%" }}
        >
          <MountainsLayer />
        </div>

        {/* Trees */}
        <div
          ref={treesRef}
          className="absolute left-0 w-[200%] pointer-events-none"
          style={{ bottom: "19%" }}
        >
          <TreesLayer />
        </div>

        {/* Road */}
        <div
          className="absolute bottom-0 left-0 right-0 pointer-events-none"
          style={{ height: "20%" }}
        >
          <svg
            viewBox="0 0 1440 130"
            preserveAspectRatio="none"
            className="w-full h-full"
          >
            <rect x="0" y="0" width="1440" height="130" fill="#0D1117" />
            {/* Road edge lines */}
            <line
              x1="0"
              y1="8"
              x2="1440"
              y2="8"
              stroke="#2D3A4A"
              strokeWidth="3"
            />
            {/* Centre dashes */}
            <line
              ref={roadDashRef}
              x1="-100"
              y1="65"
              x2="1540"
              y2="65"
              stroke="#E8DCC8"
              strokeWidth="5"
              strokeDasharray="64 42"
              opacity="0.45"
            />
          </svg>
        </div>

        {/* Wagon */}
        <div
          ref={wagonRef}
          className="absolute z-20 pointer-events-none"
          style={{ bottom: "18.5%", left: 0 }}
        >
          <WagonSVG
            width={240}
            height={128}
            leftWheelRef={leftWheelRef}
            rightWheelRef={rightWheelRef}
          />
        </div>

        {/* CTA */}
        <div
          ref={ctaRef}
          className="absolute left-0 right-0 flex justify-center z-30"
          style={{ bottom: "5%", opacity: 0 }}
        >
          <Link
            href="/episodes"
            className="group inline-flex items-center gap-3 px-10 py-4 border border-amber text-amber tracking-widest text-sm hover:bg-amber hover:text-navy transition-all duration-300"
            style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
          >
            エピソードを聴く
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
