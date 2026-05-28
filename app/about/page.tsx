import type { Metadata } from "next";
import { Mic2, Globe, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "Shigeについて | Life Travellers Wagon",
  description: "Life Travellers Wagonホスト・Shigeのストーリー。",
};

const milestones = [
  { year: "1982", event: "日本・三重生まれ", note: "旅の始まり" },
  {
    year: "2005",
    event: "東大卒業、東京で社会人スタート",
    note: "都市の喧騒の中で",
  },
  {
    year: "2010",
    event: "海外への憧れが強まる",
    note: "「このままでいいのか？」",
  },
  { year: "2015", event: "シドニーへの移住を決意", note: "人生最大の賭け" },
  {
    year: "2016",
    event: "オーストラリア・シドニーへ移住",
    note: "旅は本格的に始まった",
  },
  {
    year: "2020",
    event: "コロナ禍。人生を見直す機会に",
    note: "立ち止まることで見えたもの",
  },
  {
    year: "2025",
    event: "Life Travellers Wagon 開始",
    note: "旅の記録を声に乗せて",
  },
];

const quotes = [
  {
    text: "失敗は旅の一部。転んでも、また歩き出せる。それが人生という旅だと思う。",
    context: "第2回エピソードより",
  },
  {
    text: "40代で「遅い」なんてことはない。むしろ今だからこそ、見える景色がある。",
    context: "第7回エピソードより",
  },
];

export default function AboutPage() {
  return (
    <div style={{ backgroundColor: "#0E1826", minHeight: "100vh" }}>
      {/* Hero */}
      <div
        className="relative pt-32 pb-24 px-6 text-center overflow-hidden"
        style={{
          background: "linear-gradient(180deg, #071325 0%, #1B2A4A 100%)",
        }}
      >
        {/* Decorative lines */}
        <div
          className="absolute left-0 top-0 w-full h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, #F5A623, transparent)",
          }}
        />
        <p
          className="text-amber text-xs tracking-[0.4em] mb-4"
          style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
        >
          ABOUT
        </p>
        <h1
          className="text-cream leading-none mb-4"
          style={{
            fontFamily: "var(--font-bebas-neue), sans-serif",
            fontSize: "clamp(3.5rem, 10vw, 8rem)",
            letterSpacing: "0.08em",
          }}
        >
          Shige
        </h1>
        <p
          className="text-warm-gray text-sm tracking-[0.3em]"
          style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
        >
          Sydney, Australia — Host of Life Travellers Wagon
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-20">
        {/* Full bio */}
        <section className="mb-24">
          <div
            className="p-10 relative"
            style={{
              backgroundColor: "#1A2538",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <div
              className="absolute top-0 left-8 w-px h-10 -translate-y-full"
              style={{ backgroundColor: "#F5A623" }}
            />
            <p
              className="text-amber text-xs tracking-[0.4em] mb-6"
              style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
            >
              なぜこのポッドキャストを？
            </p>
            {[
              "40代になって気づいたことがあります。人生は「完成」するものじゃない、ということ。旅と同じで、目的地に着くことよりも、その道のりこそが人生なんだ、と。",
              "シドニーに来てから、仕事も、言葉も、文化も、ゼロからやり直しました。失敗もたくさんしました。でも、その失敗の一つひとつが、今の自分を作っています。",
              "このポッドキャストは、旅のログです。答えを出すためじゃなく、旅の途中の景色を、正直に語るために始めました。誰かの「旅」の背中を、少し押せたら嬉しいです。",
            ].map((para, i) => (
              <p
                key={i}
                className="text-cream leading-loose mb-5 last:mb-0"
                style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
              >
                {para}
              </p>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section className="mb-24">
          <h2
            className="text-cream mb-12 text-center"
            style={{
              fontFamily: "var(--font-bebas-neue), sans-serif",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              letterSpacing: "0.1em",
            }}
          >
            旅のルート
          </h2>

          <div className="relative">
            {/* Vertical line */}
            <div
              className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
              style={{ backgroundColor: "rgba(245,166,35,0.2)" }}
            />

            <div className="flex flex-col gap-12">
              {milestones.map((m, i) => (
                <div
                  key={m.year}
                  className={`flex items-center gap-8 ${i % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
                >
                  {/* Content */}
                  <div
                    className={`flex-1 ${i % 2 === 0 ? "text-right" : "text-left"}`}
                  >
                    <span
                      className="text-warm-gray text-xs tracking-widest block mb-1"
                      style={{
                        fontFamily: "var(--font-noto-sans-jp), sans-serif",
                      }}
                    >
                      {m.note}
                    </span>
                    <p
                      className="text-cream text-sm leading-snug"
                      style={{
                        fontFamily: "var(--font-noto-sans-jp), sans-serif",
                        fontWeight: 700,
                      }}
                    >
                      {m.event}
                    </p>
                  </div>

                  {/* Center dot */}
                  <div className="flex-shrink-0 flex flex-col items-center gap-1 z-10">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{
                        backgroundColor: "#1B2A4A",
                        border: "2px solid #F5A623",
                      }}
                    >
                      <span
                        className="text-amber text-xs"
                        style={{
                          fontFamily: "var(--font-bebas-neue), sans-serif",
                          letterSpacing: "0.05em",
                        }}
                      >
                        {m.year.slice(2)}
                      </span>
                    </div>
                    <span
                      className="text-amber text-xs tracking-wider"
                      style={{
                        fontFamily: "var(--font-bebas-neue), sans-serif",
                      }}
                    >
                      {m.year}
                    </span>
                  </div>

                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pull quotes */}
        <section className="mb-24">
          <div className="flex flex-col gap-8">
            {quotes.map((q, i) => (
              <blockquote
                key={i}
                className="relative p-8 pl-12"
                style={{
                  borderLeft: "3px solid #F5A623",
                  backgroundColor: "#1A2538",
                }}
              >
                <p
                  className="text-cream leading-loose text-base mb-3"
                  style={{
                    fontFamily: "var(--font-lora-serif), serif",
                    fontStyle: "italic",
                  }}
                >
                  &ldquo;{q.text}&rdquo;
                </p>
                <cite
                  className="text-warm-gray text-xs tracking-widest not-italic"
                  style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                >
                  — {q.context}
                </cite>
              </blockquote>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="mb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                Icon: Mic2,
                title: "旅の記録",
                desc: "リアルな体験を、リアルな言葉で語ります。",
              },
              {
                Icon: Globe,
                title: "シドニーから",
                desc: "オーストラリア・シドニーからお届けします。",
              },
              {
                Icon: Heart,
                title: "まだ途中",
                desc: "答えは出ていない。でも、旅は続きます。",
              },
            ].map(({ Icon, title, desc }) => (
              <div
                key={title}
                className="flex flex-col items-center text-center p-8 gap-4"
                style={{
                  backgroundColor: "#1A2538",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center"
                  style={{
                    backgroundColor: "rgba(245,166,35,0.1)",
                    border: "1px solid rgba(245,166,35,0.3)",
                  }}
                >
                  <Icon size={22} color="#F5A623" />
                </div>
                <h3
                  className="text-cream text-base"
                  style={{
                    fontFamily: "var(--font-noto-sans-jp), sans-serif",
                    fontWeight: 700,
                  }}
                >
                  {title}
                </h3>
                <p
                  className="text-warm-gray text-sm leading-relaxed"
                  style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section
          className="text-center p-12"
          style={{
            backgroundColor: "#1A2538",
            border: "1px solid rgba(245,166,35,0.2)",
          }}
        >
          <h2
            className="text-cream mb-4"
            style={{
              fontFamily: "var(--font-bebas-neue), sans-serif",
              fontSize: "2.5rem",
              letterSpacing: "0.1em",
            }}
          >
            つながる
          </h2>
          <p
            className="text-warm-gray text-sm mb-8 tracking-widest"
            style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
          >
            ご感想・お問い合わせはこちらから。
          </p>
          <a
            href="mailto:hello@lifetravellerswagon.com"
            className="btn-amber-outline px-10 py-4 text-sm tracking-widest"
            style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
          >
            メッセージを送る →
          </a>
        </section>
      </div>
    </div>
  );
}
