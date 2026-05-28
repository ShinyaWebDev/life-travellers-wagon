import { Clock, Calendar, Play } from 'lucide-react';
import type { Episode } from '@/lib/data/episodes';

interface EpisodeCardProps {
  episode: Episode;
}

export default function EpisodeCard({ episode }: EpisodeCardProps) {
  return (
    <article
      className="group flex flex-col md:flex-row gap-5 p-6 transition-all duration-300"
      style={{
        backgroundColor: '#1A2538',
        border: '1px solid rgba(255,255,255,0.06)',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245,166,35,0.4)';
        (e.currentTarget as HTMLElement).style.backgroundColor = '#1D2B42';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.06)';
        (e.currentTarget as HTMLElement).style.backgroundColor = '#1A2538';
      }}
    >
      {/* Episode Number */}
      <div className="flex-shrink-0 flex items-start">
        <span
          className="text-amber leading-none"
          style={{
            fontFamily: 'var(--font-bebas-neue), sans-serif',
            fontSize: '3rem',
            letterSpacing: '0.05em',
            lineHeight: 1,
          }}
        >
          #{String(episode.id).padStart(2, '0')}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col gap-3">
        <div className="flex flex-wrap gap-2">
          {episode.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] px-2.5 py-1 tracking-wider"
              style={{
                backgroundColor: 'rgba(245,166,35,0.1)',
                color: '#F5A623',
                fontFamily: 'var(--font-noto-sans-jp), sans-serif',
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <h3
          className="text-cream text-lg leading-snug"
          style={{ fontFamily: 'var(--font-noto-sans-jp), sans-serif', fontWeight: 700 }}
        >
          {episode.title}
        </h3>

        <p
          className="text-warm-gray text-sm leading-relaxed"
          style={{ fontFamily: 'var(--font-noto-sans-jp), sans-serif' }}
        >
          {episode.description}
        </p>

        <div className="flex items-center justify-between mt-auto pt-2">
          <div className="flex items-center gap-4 text-warm-gray text-xs tracking-wider">
            <span className="flex items-center gap-1.5">
              <Clock size={11} />
              {episode.duration}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar size={11} />
              {episode.date}
            </span>
          </div>
          <button
            className="flex items-center gap-2 text-xs tracking-widest px-4 py-2 transition-all duration-200"
            style={{
              color: '#F5A623',
              border: '1px solid rgba(245,166,35,0.4)',
              fontFamily: 'var(--font-noto-sans-jp), sans-serif',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = '#F5A623';
              (e.currentTarget as HTMLElement).style.color = '#1B2A4A';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
              (e.currentTarget as HTMLElement).style.color = '#F5A623';
            }}
          >
            <Play size={11} />
            再生
          </button>
        </div>
      </div>
    </article>
  );
}
