import type { Metadata } from 'next';
import MarqueeText from '@/components/ui/MarqueeText';
import EpisodeList from '@/components/episodes/EpisodeList';

export const metadata: Metadata = {
  title: 'エピソード | Life Travellers Wagon',
  description: 'Life Travellers Wagonの全エピソード一覧。',
};

export default function EpisodesPage() {
  const marqueeText =
    'Still on the way. — 人生は旅 — Life Travellers Wagon — Still on the way. — 人生は旅 — ';

  return (
    <div style={{ backgroundColor: '#0E1826', minHeight: '100vh' }}>
      {/* Marquee Banner */}
      <div
        className="py-4 border-b overflow-hidden"
        style={{
          borderColor: 'rgba(245,166,35,0.2)',
          backgroundColor: '#1B2A4A',
          paddingTop: '5rem',
        }}
      >
        <div style={{ fontFamily: 'var(--font-bebas-neue), sans-serif' }}>
          <MarqueeText text={marqueeText} className="text-amber text-xs tracking-[0.3em]" />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-20">
        {/* Page Header */}
        <div className="mb-14">
          <p
            className="text-amber text-xs tracking-[0.4em] mb-3"
            style={{ fontFamily: 'var(--font-noto-sans-jp), sans-serif' }}
          >
            EPISODES
          </p>
          <h1
            className="text-cream leading-none mb-4"
            style={{
              fontFamily: 'var(--font-bebas-neue), sans-serif',
              fontSize: 'clamp(3rem, 8vw, 6rem)',
              letterSpacing: '0.05em',
            }}
          >
            エピソード
          </h1>
          <p
            className="text-warm-gray text-sm tracking-widest"
            style={{ fontFamily: 'var(--font-noto-sans-jp), sans-serif' }}
          >
            人生という旅を、リアルな言葉で語る。
          </p>
        </div>

        <EpisodeList />
      </div>
    </div>
  );
}
