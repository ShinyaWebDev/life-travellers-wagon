import type { Metadata } from 'next';
import { Bebas_Neue, Noto_Sans_JP, Lora } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas-neue',
  display: 'swap',
});

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-noto-sans-jp',
  display: 'swap',
  preload: false,
});

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Life Travellers Wagon | 人生は旅。Still on the way.',
  description:
    '40代。シドニー在住。人生という旅を語るポッドキャスト。Hosted by Shige in Sydney, Australia.',
  openGraph: {
    title: 'Life Travellers Wagon',
    description: '人生は旅。Still on the way.',
    locale: 'ja_JP',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ja"
      className={`${bebasNeue.variable} ${notoSansJP.variable} ${lora.variable}`}
    >
      <body
        className="bg-cream text-ink antialiased"
        style={{ fontFamily: 'var(--font-noto-sans-jp), sans-serif' }}
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
