'use client';

import { useEffect, useRef } from 'react';
import { Mic2, Navigation, Sun } from 'lucide-react';
import Link from 'next/link';

const features = [
  { Icon: Mic2, label: '旅の記録を発信' },
  { Icon: Navigation, label: '人生は旅、まだ道半ば' },
  { Icon: Sun, label: '自由・冒険・つながり' },
];

export default function AboutPreview() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;
    let cancelled = false;

    async function init() {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');

      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        gsap.fromTo(
          '.about-reveal',
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.12,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
          }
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
    <section ref={sectionRef} className="py-28 px-6 bg-cream">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Photo Placeholder */}
          <div className="about-reveal flex justify-center lg:justify-start">
            <div className="relative">
              <div
                className="rounded-full overflow-hidden"
                style={{
                  width: 'clamp(240px, 35vw, 380px)',
                  height: 'clamp(240px, 35vw, 380px)',
                  backgroundColor: '#D4C8B0',
                  border: '6px solid #E8DCC8',
                  boxShadow: '8px 8px 0 #D4891F',
                }}
              >
                {/* Placeholder — replace with real photo via next/image */}
                <div
                  className="w-full h-full flex flex-col items-center justify-center gap-3"
                  style={{ background: 'linear-gradient(135deg, #1B2A4A 0%, #2D3A5C 100%)' }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-noto-sans-jp), sans-serif',
                      color: '#E8DCC8',
                      fontSize: '1rem',
                      letterSpacing: '0.2em',
                      opacity: 0.6,
                    }}
                  >
                    Shige
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-noto-sans-jp), sans-serif',
                      color: '#9A9A9A',
                      fontSize: '0.65rem',
                      letterSpacing: '0.2em',
                    }}
                  >
                    Sydney, Australia
                  </div>
                </div>
              </div>
              {/* Decorative amber dot */}
              <div
                className="absolute -bottom-3 -right-3 w-6 h-6 rounded-full"
                style={{ backgroundColor: '#F5A623' }}
              />
            </div>
          </div>

          {/* Bio */}
          <div className="flex flex-col gap-6">
            <div className="about-reveal">
              <p
                className="text-amber text-xs tracking-[0.4em] mb-3"
                style={{ fontFamily: 'var(--font-noto-sans-jp), sans-serif' }}
              >
                HOST
              </p>
              <h2
                className="text-ink leading-none mb-1"
                style={{
                  fontFamily: 'var(--font-bebas-neue), sans-serif',
                  fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                  letterSpacing: '0.08em',
                }}
              >
                Shige
              </h2>
              <p
                className="text-warm-gray text-sm tracking-widest"
                style={{ fontFamily: 'var(--font-noto-sans-jp), sans-serif' }}
              >
                Sydney, Australia
              </p>
            </div>

            <p
              className="about-reveal text-ink leading-loose text-base"
              style={{ fontFamily: 'var(--font-noto-sans-jp), sans-serif' }}
            >
              日本を離れ、オーストラリア・シドニーで生きる40代。仕事、挑戦、失敗、健康、人生の選択について、リアルな視点で語ります。
            </p>

            <p
              className="about-reveal leading-loose text-sm"
              style={{ fontFamily: 'var(--font-lora-serif), serif', color: '#5C6B3A', fontStyle: 'italic' }}
            >
              &ldquo;人生は旅。まだ答えは出ていない。それでいい。&rdquo;
            </p>

            {/* Features */}
            <div className="about-reveal grid grid-cols-3 gap-4 mt-2">
              {features.map(({ Icon, label }) => (
                <div key={label} className="flex flex-col items-center text-center gap-3">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: '#1B2A4A' }}
                  >
                    <Icon size={20} color="#F5A623" />
                  </div>
                  <span
                    className="text-ink text-xs leading-snug"
                    style={{ fontFamily: 'var(--font-noto-sans-jp), sans-serif' }}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>

            <div className="about-reveal">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm tracking-widest border-b border-amber pb-0.5 text-ink hover:text-amber transition-colors"
                style={{ fontFamily: 'var(--font-noto-sans-jp), sans-serif' }}
              >
                詳しく読む →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
