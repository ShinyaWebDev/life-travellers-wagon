'use client';

import { useState } from 'react';
import type { ProductCategory } from '@/lib/data/products';
import { products, categoryLabels } from '@/lib/data/products';
import ProductCard from '@/components/shop/ProductCard';
import ShopNav from '@/components/shop/ShopNav';

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'all'>('all');

  const filtered =
    activeCategory === 'all'
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <div style={{ backgroundColor: '#0E1826', minHeight: '100vh' }}>
      {/* Hero */}
      <div
        className="relative pt-32 pb-20 px-6 text-center"
        style={{ background: 'linear-gradient(180deg, #071325 0%, #1B2A4A 100%)' }}
      >
        <div
          className="absolute left-0 top-0 w-full h-px"
          style={{ background: 'linear-gradient(90deg, transparent, #F5A623, transparent)' }}
        />
        <p
          className="text-amber text-xs tracking-[0.4em] mb-4"
          style={{ fontFamily: 'var(--font-noto-sans-jp), sans-serif' }}
        >
          GOODS & APPAREL
        </p>
        <h1
          className="text-cream leading-none mb-4"
          style={{
            fontFamily: 'var(--font-bebas-neue), sans-serif',
            fontSize: 'clamp(3rem, 9vw, 7rem)',
            letterSpacing: '0.08em',
          }}
        >
          グッズ
        </h1>
        <p
          className="text-warm-gray text-sm tracking-widest"
          style={{ fontFamily: 'var(--font-noto-sans-jp), sans-serif' }}
        >
          Still on the way. — 旅のお供に。
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Sticky Category Nav */}
        <div
          className="sticky top-0 py-4 z-30 -mx-6 px-6 mb-12"
          style={{ backgroundColor: '#0E1826', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
        >
          <ShopNav activeCategory={activeCategory} onSelect={setActiveCategory} />
        </div>

        {/* Category heading */}
        {activeCategory !== 'all' && (
          <h2
            className="text-cream mb-8"
            style={{
              fontFamily: 'var(--font-bebas-neue), sans-serif',
              fontSize: '2.5rem',
              letterSpacing: '0.08em',
            }}
          >
            {categoryLabels[activeCategory]}
          </h2>
        )}

        {/* Product count */}
        <p
          className="text-warm-gray text-xs tracking-widest mb-8"
          style={{ fontFamily: 'var(--font-noto-sans-jp), sans-serif' }}
        >
          {filtered.length}点のアイテム
        </p>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Bottom Banner */}
        <div
          className="mt-24 p-10 text-center"
          style={{ backgroundColor: '#1A2538', border: '1px solid rgba(245,166,35,0.2)' }}
        >
          <div
            className="text-amber mb-4"
            style={{
              fontFamily: 'var(--font-bebas-neue), sans-serif',
              fontSize: '1.8rem',
              letterSpacing: '0.15em',
            }}
          >
            Still on the way.
          </div>
          <p
            className="text-warm-gray text-sm leading-loose max-w-2xl mx-auto"
            style={{ fontFamily: 'var(--font-noto-sans-jp), sans-serif' }}
          >
            「Still on the way.」いつでも旅の途中。Life Travellers Wagonのアイテムを通して、あなたの旅や日常がもっと特別になりますように。
          </p>
          <div className="mt-8">
            <a
              href="mailto:shop@lifetravellerswagon.com"
              className="inline-block px-10 py-4 text-sm tracking-widest transition-all duration-200"
              style={{
                border: '1px solid #F5A623',
                color: '#F5A623',
                fontFamily: 'var(--font-noto-sans-jp), sans-serif',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = '#F5A623';
                (e.currentTarget as HTMLAnchorElement).style.color = '#1B2A4A';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'transparent';
                (e.currentTarget as HTMLAnchorElement).style.color = '#F5A623';
              }}
            >
              お問い合わせ →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
