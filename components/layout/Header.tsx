"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import WagonSVG from "@/components/ui/WagonSVG";

const navLinks = [
  { href: "/", label: "ホーム" },
  { href: "/episodes", label: "エピソード" },
  { href: "/about", label: "シゲについて" },
  { href: "/shop", label: "グッズ" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-400"
      style={{
        backgroundColor: scrolled || menuOpen ? "#1B2A4A" : "transparent",
        boxShadow: scrolled ? "0 2px 24px rgba(0,0,0,0.3)" : "none",
      }}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <WagonSVG width={44} height={26} />
          <div className="flex flex-col">
            <span
              className="text-cream leading-none tracking-widest text-sm md:text-base"
              style={{
                fontFamily: "var(--font-bebas-neue), sans-serif",
                fontSize: "1.1rem",
              }}
            >
              Life Travellers Wagon
            </span>
            <span className="text-amber text-[9px] tracking-[0.3em] leading-none">
              人生は旅。Still on the way.
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-cream text-sm tracking-widest transition-colors duration-200 hover:text-amber relative group"
              style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
            >
              {label}
              <span
                className="absolute -bottom-1 left-0 h-px bg-amber transition-all duration-300 group-hover:w-full"
                style={{ width: pathname === href ? "100%" : "0" }}
              />
            </Link>
          ))}
          <Link
            href="/episodes"
            className="ml-2 px-5 py-2 border border-amber text-amber text-xs tracking-widest transition-all duration-200 hover:bg-amber hover:text-navy"
            style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
          >
            聴く →
          </Link>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden text-cream p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="メニューを開く"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{ maxHeight: menuOpen ? "320px" : "0" }}
      >
        <div className="px-6 pb-6 flex flex-col gap-5 border-t border-white/10">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-cream text-lg tracking-widest hover:text-amber transition-colors pt-5 first:pt-6"
              style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
