export type ProductCategory =
  | 'tshirts'
  | 'hoodies'
  | 'extra-tops'
  | 'caps'
  | 'accessories'
  | 'bags'
  | 'stickers';

export interface ColorVariant {
  name: string;
  hex: string;
}

export interface Product {
  id: number;
  name: string;
  category: ProductCategory;
  colors: ColorVariant[];
  bgColor: string;
  /** Path relative to /public, e.g. "/images/tshirts/tshirt-01.png" */
  image?: string;
}

const NAVY: ColorVariant = { name: 'ネイビー', hex: '#1B2A4A' };
const BLACK: ColorVariant = { name: 'ブラック', hex: '#1A1A1A' };
const BEIGE: ColorVariant = { name: 'ベージュ', hex: '#E8DCC8' };
const OLIVE: ColorVariant = { name: 'オリーブ', hex: '#5C6B3A' };
const GRAY: ColorVariant = { name: 'グレー', hex: '#9A9A9A' };
const WHITE: ColorVariant = { name: 'ホワイト', hex: '#F5F2EC' };
const AMBER: ColorVariant = { name: 'アンバー', hex: '#C8861A' };

export const products: Product[] = [
  // T-Shirts
  { id: 1, name: 'ロゴビッグTシャツ',        category: 'tshirts', colors: [NAVY, BLACK, BEIGE],       bgColor: '#1B2A4A', image: '/images/tshirts/tshirt-01.png' },
  { id: 2, name: 'ワンポイントロゴTシャツ',   category: 'tshirts', colors: [WHITE, BEIGE, GRAY],        bgColor: '#F5F2EC', image: '/images/tshirts/tshirt-02.png' },
  { id: 3, name: 'メッセージT「旅の途中」',   category: 'tshirts', colors: [BLACK, NAVY, OLIVE],        bgColor: '#1A1A1A', image: '/images/tshirts/tshirt-03.png' },
  { id: 4, name: 'ワゴンイラストTシャツ',     category: 'tshirts', colors: [BEIGE, WHITE, GRAY],        bgColor: '#E8DCC8', image: '/images/tshirts/tshirt-04.png' },
  { id: 5, name: 'バックプリントTシャツ',     category: 'tshirts', colors: [NAVY, BLACK],               bgColor: '#253555', image: '/images/tshirts/tshirt-05.png' },
  { id: 6, name: 'カレッジロゴTシャツ',       category: 'tshirts', colors: [OLIVE, NAVY, BLACK],        bgColor: '#5C6B3A', image: '/images/tshirts/tshirt-06.png' },
  { id: 7, name: 'シンプルロゴTシャツ',       category: 'tshirts', colors: [WHITE, BEIGE, GRAY, BLACK], bgColor: '#E8E4DC', image: '/images/tshirts/tshirt-07.png' },
  { id: 8, name: 'グラフィックTシャツ',       category: 'tshirts', colors: [BLACK, GRAY],               bgColor: '#2A2A2A', image: '/images/tshirts/tshirt-08.png' },
  { id: 9, name: 'ポケットTシャツ',           category: 'tshirts', colors: [NAVY, OLIVE, BEIGE],        bgColor: '#1B2A4A' },
  // Hoodies
  { id: 10, name: 'プルオーバーパーカー',   category: 'hoodies',     colors: [NAVY, BLACK, BEIGE], bgColor: '#1B2A4A', image: '/images/hoodies/hoodie-01.png' },
  { id: 11, name: 'ジップアップパーカー',   category: 'hoodies',     colors: [BLACK, GRAY, OLIVE], bgColor: '#1A1A1A', image: '/images/hoodies/hoodie-02.png' },
  { id: 12, name: 'クルーネックスウェット', category: 'hoodies',     colors: [BEIGE, WHITE, NAVY], bgColor: '#E8DCC8', image: '/images/hoodies/hoodie-03.png' },
  { id: 13, name: 'ライトウェイトパーカー', category: 'hoodies',     colors: [OLIVE, GRAY, BLACK], bgColor: '#5C6B3A', image: '/images/hoodies/hoodie-04.png' },
  // Extra Tops
  { id: 14, name: 'ロングスリーブTシャツ', category: 'extra-tops', colors: [NAVY, BLACK, BEIGE],  bgColor: '#253555', image: '/images/hoodies/hoodie-05.png' },
  { id: 15, name: 'ラグランTシャツ',       category: 'extra-tops', colors: [WHITE, GRAY],         bgColor: '#E8E4DC', image: '/images/hoodies/hoodie-06.png' },
  { id: 16, name: 'ハーフジップスウェット', category: 'extra-tops', colors: [OLIVE, BLACK, NAVY],  bgColor: '#4A5630', image: '/images/hoodies/hoodie-07.png' },
  { id: 17, name: 'ボトルネック長袖',       category: 'extra-tops', colors: [BLACK, GRAY, BEIGE],  bgColor: '#2A2A2A', image: '/images/hoodies/hoodie-08.png' },
  // Caps & Beanies
  { id: 18, name: 'スナップバックキャップ',   category: 'caps', colors: [NAVY, BLACK, BEIGE],       bgColor: '#1B2A4A', image: '/images/caps/cap-01.png' },
  { id: 19, name: 'ダッドキャップ',           category: 'caps', colors: [BEIGE, OLIVE, BLACK],       bgColor: '#E8DCC8', image: '/images/caps/cap-02.png' },
  { id: 20, name: 'バケットハット',           category: 'caps', colors: [OLIVE, BEIGE, NAVY],        bgColor: '#5C6B3A', image: '/images/caps/cap-03.png' },
  { id: 21, name: 'メッシュキャップ',         category: 'caps', colors: [BLACK, NAVY],               bgColor: '#1A1A1A', image: '/images/caps/cap-04.png' },
  { id: 22, name: 'ニットビーニー',           category: 'caps', colors: [NAVY, OLIVE, BEIGE, BLACK], bgColor: '#1B2A4A', image: '/images/caps/cap-05.png' },
  { id: 23, name: 'ポンポンビーニー',         category: 'caps', colors: [BEIGE, GRAY, WHITE],        bgColor: '#E8DCC8', image: '/images/caps/cap-06.png' },
  { id: 24, name: 'ウォッチキャップ',         category: 'caps', colors: [BLACK, NAVY, OLIVE],        bgColor: '#2A2A2A', image: '/images/caps/cap-07.png' },
  { id: 25, name: 'フィッシャーマンズビーニー', category: 'caps', colors: [BEIGE, GRAY],             bgColor: '#D8CCB8', image: '/images/caps/cap-08.png' },
  // Accessories
  { id: 26, name: 'グローブ', category: 'accessories', colors: [BLACK, AMBER, NAVY], bgColor: '#2A2A2A', image: '/images/accessories/glove-01-black.png' },
  { id: 27, name: 'カラビナ', category: 'accessories', colors: [{ name: 'シルバー', hex: '#C0C0C0' }], bgColor: '#888888', image: '/images/accessories/carabiner-01.png' },
  { id: 28, name: 'キーリング', category: 'accessories', colors: [{ name: 'シルバー', hex: '#C0C0C0' }, { name: 'ゴールド', hex: '#F5A623' }], bgColor: '#9A9A9A', image: '/images/accessories/keyring-01.png' },
  { id: 29, name: 'マグカップ', category: 'accessories', colors: [NAVY, BLACK, BEIGE], bgColor: '#1B2A4A', image: '/images/accessories/mug-01.png' },
  { id: 30, name: 'ピンバッジ', category: 'accessories', colors: [{ name: 'ゴールド', hex: '#F5A623' }], bgColor: '#D4891F' },
  // Bags
  { id: 31, name: 'トートバッグ',    category: 'bags', colors: [BEIGE, NAVY, BLACK],  bgColor: '#E8DCC8', image: '/images/bags/tote-01.png' },
  { id: 32, name: 'ショルダーバッグ', category: 'bags', colors: [BLACK, OLIVE],         bgColor: '#1A1A1A', image: '/images/bags/shoulder-01.png' },
  { id: 33, name: 'ウエストポーチ',  category: 'bags', colors: [NAVY, BLACK, OLIVE],   bgColor: '#4A5630', image: '/images/bags/waist-pouch-01.png' },
  { id: 34, name: 'フラットポーチ',  category: 'bags', colors: [OLIVE, BEIGE, BLACK],  bgColor: '#4A5630', image: '/images/bags/flat-pouch-01.png' },
  { id: 35, name: 'ガジェットポーチ', category: 'bags', colors: [NAVY, BLACK],          bgColor: '#1B2A4A', image: '/images/bags/gadget-pouch-01.png' },
  { id: 44, name: '巾着バッグ',      category: 'bags', colors: [BEIGE, BLACK],          bgColor: '#E8DCC8', image: '/images/bags/drawstring-01.png' },
  // Stickers & Patches
  { id: 36, name: 'ロゴステッカー',        category: 'stickers', colors: [{ name: 'ホワイト', hex: '#F5F2EC' }],  bgColor: '#E8E4DC', image: '/images/stickers/sticker-wagon-outline.png' },
  { id: 37, name: 'ワゴンステッカー',       category: 'stickers', colors: [{ name: 'フルカラー', hex: '#F5A623' }], bgColor: '#1B2A4A', image: '/images/stickers/sticker-wagon-circle.png' },
  { id: 38, name: '「旅の途中」ステッカー', category: 'stickers', colors: [{ name: 'ブラック', hex: '#1A1A1A' }],   bgColor: '#1A1A1A', image: '/images/stickers/sticker-still-on-the-way.png' },
  { id: 39, name: '丸形パッチ',            category: 'stickers', colors: [NAVY, BLACK],                           bgColor: '#1B2A4A', image: '/images/stickers/patch-wagon-circle.png' },
  { id: 40, name: '旅人ワッペン',           category: 'stickers', colors: [BLACK, NAVY],                           bgColor: '#1A1A1A', image: '/images/stickers/patch-still-on-the-way.png' },
  { id: 41, name: '刺繍パッチ「WLW」',     category: 'stickers', colors: [BEIGE, WHITE],                          bgColor: '#2A2A2A', image: '/images/stickers/patch-mic-circle.png' },
  { id: 42, name: 'ステッカーセット',       category: 'stickers', colors: [{ name: 'ミックス', hex: '#F5A623' }],  bgColor: '#F5F2EC', image: '/images/stickers/sticker-logo-mic.png' },
  { id: 43, name: 'ロゴワッペン',           category: 'stickers', colors: [BLACK, NAVY],                           bgColor: '#1A1A1A', image: '/images/stickers/patch-wagon-scene.png' },
];

export const categoryLabels: Record<ProductCategory, string> = {
  tshirts: 'Tシャツ',
  hoodies: 'パーカー・スウェット',
  'extra-tops': 'その他トップス',
  caps: 'キャップ・ビーニー',
  accessories: 'アクセサリー',
  bags: 'バッグ・ポーチ',
  stickers: 'ステッカー・パッチ',
};
