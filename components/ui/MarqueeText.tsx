interface MarqueeTextProps {
  text: string;
  className?: string;
  speed?: number;
}

export default function MarqueeText({ text, className = '', speed = 28 }: MarqueeTextProps) {
  return (
    <div className="overflow-hidden whitespace-nowrap flex" aria-hidden>
      <span
        className={`flex shrink-0 ${className}`}
        style={{ animation: `marquee ${speed}s linear infinite` }}
      >
        {/* Four copies so there is always text visible at any viewport width */}
        <span className="pr-16">{text}</span>
        <span className="pr-16">{text}</span>
        <span className="pr-16">{text}</span>
        <span className="pr-16">{text}</span>
      </span>
      <span
        className={`flex shrink-0 ${className}`}
        style={{ animation: `marquee ${speed}s linear infinite` }}
        aria-hidden
      >
        <span className="pr-16">{text}</span>
        <span className="pr-16">{text}</span>
        <span className="pr-16">{text}</span>
        <span className="pr-16">{text}</span>
      </span>
    </div>
  );
}
