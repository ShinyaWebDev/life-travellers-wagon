import Link from "next/link";
import { Mic2, Video, Music, Radio } from "lucide-react";
import WagonSVG from "@/components/ui/WagonSVG";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#1B2A4A" }} className="text-cream">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col items-center text-center gap-8">
          <WagonSVG width={72} height={44} />

          <div>
            <h3
              className="text-cream tracking-[0.2em] text-2xl"
              style={{ fontFamily: "var(--font-bebas-neue), sans-serif" }}
            >
              Life Travellers Wagon
            </h3>
            <p className="text-warm-gray mt-2 text-sm tracking-widest">
              人生は旅。Still on the way.
            </p>
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap justify-center gap-8 text-sm tracking-widest">
            {[
              { href: "/", label: "ホーム" },
              { href: "/episodes", label: "エピソード" },
              { href: "/about", label: "シゲについて" },
              { href: "/shop", label: "グッズ" },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-warm-gray hover:text-amber transition-colors"
              >
                {label}
              </Link>
            ))}
          </div>

          {/* SNS Icons */}
          <div className="flex items-center gap-6">
            <a
              href="https://open.spotify.com/show/1Y1ZqXGRuUwjHA5u5voKps"
              aria-label="Spotify"
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-warm-gray hover:text-amber hover:border-amber transition-all"
            >
              <Music size={16} />
            </a>
            <a
              href="https://www.youtube.com/@LifeTravellersWagon"
              aria-label="YouTube"
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-warm-gray hover:text-amber hover:border-amber transition-all"
            >
              <Video size={16} />
            </a>
            <a
              href="https://stand.fm/channels/69f9b35135ae73791e0dfa2d"
              aria-label="stand.fm"
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-warm-gray hover:text-amber hover:border-amber transition-all"
            >
              <Radio size={16} />
            </a>
          </div>

          <div className="border-t border-white/10 w-full pt-8">
            <p className="text-warm-gray text-xs tracking-widest">
              © 2025 Life Travellers Wagon | Sydney, Australia
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
