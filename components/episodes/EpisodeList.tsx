'use client';

import { useState } from 'react';
import EpisodeCard from '@/components/episodes/EpisodeCard';
import { episodes, allTags } from '@/lib/data/episodes';

export default function EpisodeList() {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filtered = activeTag
    ? episodes.filter((ep) => ep.tags.includes(activeTag))
    : episodes;

  return (
    <div>
      {/* Filter Tags */}
      <div className="flex flex-wrap gap-3 mb-10">
        <button
          onClick={() => setActiveTag(null)}
          className="px-4 py-2 text-xs tracking-widest transition-all duration-200"
          style={{
            backgroundColor: activeTag === null ? '#F5A623' : 'transparent',
            color: activeTag === null ? '#1B2A4A' : '#9A9A9A',
            border: '1px solid',
            borderColor: activeTag === null ? '#F5A623' : 'rgba(255,255,255,0.15)',
            fontFamily: 'var(--font-noto-sans-jp), sans-serif',
          }}
        >
          すべて
        </button>
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag === activeTag ? null : tag)}
            className="px-4 py-2 text-xs tracking-widest transition-all duration-200"
            style={{
              backgroundColor: activeTag === tag ? '#F5A623' : 'transparent',
              color: activeTag === tag ? '#1B2A4A' : '#9A9A9A',
              border: '1px solid',
              borderColor: activeTag === tag ? '#F5A623' : 'rgba(255,255,255,0.15)',
              fontFamily: 'var(--font-noto-sans-jp), sans-serif',
            }}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Episode count */}
      <p
        className="text-warm-gray text-xs tracking-widest mb-6"
        style={{ fontFamily: 'var(--font-noto-sans-jp), sans-serif' }}
      >
        {filtered.length}件のエピソード
      </p>

      {/* List */}
      <div className="flex flex-col gap-4">
        {filtered.map((ep) => (
          <EpisodeCard key={ep.id} episode={ep} />
        ))}
      </div>
    </div>
  );
}
