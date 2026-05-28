'use client';

import type { ProductCategory } from '@/lib/data/products';
import { categoryLabels } from '@/lib/data/products';

interface ShopNavProps {
  activeCategory: ProductCategory | 'all';
  onSelect: (cat: ProductCategory | 'all') => void;
}

const categories: (ProductCategory | 'all')[] = [
  'all',
  'tshirts',
  'hoodies',
  'extra-tops',
  'caps',
  'accessories',
  'bags',
  'stickers',
];

const labels: Record<string, string> = {
  all: 'すべて',
  ...categoryLabels,
};

export default function ShopNav({ activeCategory, onSelect }: ShopNavProps) {
  return (
    <nav className="flex flex-wrap gap-2">
      {categories.map((cat) => {
        const isActive = cat === activeCategory;
        return (
          <button
            key={cat}
            onClick={() => onSelect(cat)}
            className="px-4 py-2.5 text-xs tracking-widest transition-all duration-200"
            style={{
              backgroundColor: isActive ? '#F5A623' : 'transparent',
              color: isActive ? '#1B2A4A' : '#9A9A9A',
              border: '1px solid',
              borderColor: isActive ? '#F5A623' : 'rgba(255,255,255,0.15)',
              fontFamily: 'var(--font-noto-sans-jp), sans-serif',
              fontWeight: isActive ? 700 : 400,
            }}
          >
            {labels[cat]}
          </button>
        );
      })}
    </nav>
  );
}
