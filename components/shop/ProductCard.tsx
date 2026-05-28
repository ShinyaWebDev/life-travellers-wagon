import Image from 'next/image';
import type { Product } from '@/lib/data/products';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div
      className="group flex flex-col transition-all duration-300"
      style={{ border: '1px solid rgba(255,255,255,0.08)' }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245,166,35,0.35)';
        (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)';
        (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
      }}
    >
      {/* Product image */}
      <div
        className="aspect-square relative overflow-hidden"
        style={{ backgroundColor: product.bgColor }}
      >
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          /* Placeholder for products without a photo yet */
          <div className="w-full h-full flex flex-col items-center justify-center gap-1 opacity-30">
            <div
              style={{
                fontFamily: 'var(--font-bebas-neue), sans-serif',
                fontSize: '1.4rem',
                color: 'white',
                letterSpacing: '0.2em',
              }}
            >
              LTW
            </div>
            <div
              style={{
                fontFamily: 'var(--font-noto-sans-jp), sans-serif',
                fontSize: '0.5rem',
                color: 'white',
                letterSpacing: '0.3em',
              }}
            >
              人生は旅。
            </div>
          </div>
        )}

        {/* Amber corner accent — always visible */}
        <div
          className="absolute top-0 right-0 w-8 h-8 z-10"
          style={{
            background: 'linear-gradient(135deg, transparent 50%, rgba(245,166,35,0.35) 50%)',
          }}
        />
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col gap-3" style={{ backgroundColor: '#1A2538' }}>
        <h3
          className="text-cream text-sm leading-snug"
          style={{ fontFamily: 'var(--font-noto-sans-jp), sans-serif', fontWeight: 500 }}
        >
          {product.name}
        </h3>

        {/* Color swatches */}
        <div className="flex items-center gap-2 flex-wrap">
          {product.colors.map((color) => (
            <div
              key={color.name}
              title={color.name}
              className="w-4 h-4 rounded-full transition-transform hover:scale-125"
              style={{
                backgroundColor: color.hex,
                border:
                  color.hex.toLowerCase() === '#f5f2ec' || color.hex.toLowerCase() === '#ffffff'
                    ? '1px solid rgba(255,255,255,0.3)'
                    : '1px solid rgba(0,0,0,0.2)',
              }}
            />
          ))}
        </div>

        {/* CTA */}
        <button
          className="w-full py-2.5 text-xs tracking-widest transition-all duration-200 mt-1"
          style={{
            border: '1px solid rgba(245,166,35,0.4)',
            color: '#F5A623',
            fontFamily: 'var(--font-noto-sans-jp), sans-serif',
            backgroundColor: 'transparent',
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
          お問い合わせ
        </button>
      </div>
    </div>
  );
}
