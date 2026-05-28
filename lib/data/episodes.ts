export interface Episode {
  id: number;
  title: string;
  titleEn: string;
  description: string;
  duration: string;
  date: string;
  tags: string[];
}

export const episodes: Episode[] = [
  {
    id: 1,
    title: "Episode 1 - なぜ僕は “Life Travellers Wagon 旅人” を始めたのか？",
    titleEn: 'Episode 1 - Why I Started "Life Travellers Wagon"',
    description:
      "なぜ日本を離れ、オーストラリアへ？人生の大きな決断について話します。40代にしてゼロからのスタートを選んだ理由とは。",
    duration: "32:14",
    date: "2025-01-15",
    tags: ["海外生活", "人生の選択"],
  },
  {
    id: 2,
    title: "Episode 2 - 旅の途中を、支えてくれているもの",
    titleEn: "Episode 2 - What Supports Me Along the Journey",
    description:
      "失敗は旅の一部。40代になって気づいたこと、学んだことを正直に語ります。失敗を恐れずに動き続けることの大切さ。",
    duration: "28:45",
    date: "2025-01-22",
    tags: ["挑戦", "仕事"],
  },
  {
    id: 3,
    title: "Episode 3 - なぜ日本を出て、今オーストラリアで生きているのか？",
    titleEn: "Episode 3 - Why I Left Japan and Now Live in Australia",
    description:
      "海外で働きながら健康を保つには？体と心のケアについて考えます。食事、運動、メンタルヘルスの実践的な話。",
    duration: "35:02",
    date: "2025-01-29",
    tags: ["健康", "ライフスタイル"],
  },
  {
    id: 4,
    title: "Episode 4 - 父になると、夢は変わるのか？",
    titleEn: "Daily Life and Culture in Sydney",
    description:
      "オーストラリア人の仕事観、人生観、そして日本との違い。海外生活10年で見えてきたこと。",
    duration: "41:18",
    date: "2025-02-05",
    tags: ["海外生活", "文化"],
  },
  {
    id: 5,
    title: "仕事と情熱の見つけ方",
    titleEn: "Finding Work and Passion",
    description:
      "好きなことを仕事にすることは可能か？情熱とリアリズムのバランスについて深く掘り下げます。",
    duration: "38:55",
    date: "2025-02-12",
    tags: ["仕事", "人生の選択"],
  },
  {
    id: 6,
    title: "孤独と自由の間で",
    titleEn: "Between Solitude and Freedom",
    description:
      "異国での孤独。でもその孤独が自分を深めてくれた。海外一人旅のような人生について語ります。",
    duration: "29:33",
    date: "2025-02-19",
    tags: ["海外生活", "挑戦"],
  },
  {
    id: 7,
    title: "年齢と可能性",
    titleEn: "Age and Possibility",
    description:
      "40代でも遅くない。むしろ40代だからこそできることがある。年齢という壁を超えていく話。",
    duration: "33:07",
    date: "2025-02-26",
    tags: ["人生の選択", "挑戦"],
  },
  {
    id: 8,
    title: "お金と人生設計",
    titleEn: "Money and Life Planning",
    description:
      "海外移住にかかるお金のリアル。FIREという考え方と、自分なりの経済的自由を目指す旅。",
    duration: "44:22",
    date: "2025-03-05",
    tags: ["仕事", "ライフスタイル"],
  },
  {
    id: 9,
    title: "家族と距離と絆",
    titleEn: "Family, Distance, and Bonds",
    description:
      "日本に残る家族のこと。離れているからこそ見えてくる大切なもの。距離が深める絆について。",
    duration: "36:48",
    date: "2025-03-12",
    tags: ["海外生活", "人生の選択"],
  },
  {
    id: 10,
    title: "旅の途中で気づくこと",
    titleEn: "Realizations Along the Journey",
    description:
      "人生という旅の途中で気づいたこと。まだ答えは出ていない。それでいい。旅はまだ続いている。",
    duration: "31:20",
    date: "2025-03-19",
    tags: ["人生の選択", "ライフスタイル"],
  },
];

export const allTags = [
  "海外生活",
  "仕事",
  "健康",
  "挑戦",
  "人生の選択",
  "文化",
  "ライフスタイル",
];
