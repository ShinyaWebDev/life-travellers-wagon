import React from "react";

interface WagonSVGProps {
  className?: string;
  width?: number;
  height?: number;
  leftWheelRef?: React.Ref<SVGGElement>;
  rightWheelRef?: React.Ref<SVGGElement>;
}

export default function WagonSVG({
  className,
  width = 60,
  height = 36,
  leftWheelRef,
  rightWheelRef,
}: WagonSVGProps) {
  return (
    <svg
      viewBox="0 0 240 128"
      width={width}
      height={height}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Life Travellers Wagon"
    >
      {/* Surfboard on roof */}
      <rect x="38" y="6" width="126" height="9" rx="4" fill="#5C6B3A" />
      <line x1="80" y1="6" x2="80" y2="15" stroke="#4A5630" strokeWidth="1.5" />
      <line
        x1="110"
        y1="6"
        x2="110"
        y2="15"
        stroke="#4A5630"
        strokeWidth="1.5"
      />

      {/* Roof rack */}
      <rect x="28" y="14" width="150" height="8" rx="2" fill="#D4891F" />
      <line x1="60" y1="14" x2="60" y2="22" stroke="#F5A623" strokeWidth="2" />
      <line
        x1="100"
        y1="14"
        x2="100"
        y2="22"
        stroke="#F5A623"
        strokeWidth="2"
      />
      <line
        x1="140"
        y1="14"
        x2="140"
        y2="22"
        stroke="#F5A623"
        strokeWidth="2"
      />

      {/* Main body */}
      <rect x="8" y="22" width="210" height="68" rx="8" fill="#F5A623" />

      {/* Front nose (right side — van faces right) */}
      <rect x="185" y="30" width="30" height="52" rx="6" fill="#D4891F" />

      {/* Windshield */}
      <rect
        x="188"
        y="33"
        width="24"
        height="34"
        rx="3"
        fill="#1B2A4A"
        opacity="0.9"
      />
      <line
        x1="200"
        y1="33"
        x2="200"
        y2="67"
        stroke="#F5A623"
        strokeWidth="1"
        opacity="0.4"
      />

      {/* Rear window */}
      <rect
        x="14"
        y="30"
        width="35"
        height="30"
        rx="3"
        fill="#1B2A4A"
        opacity="0.85"
      />

      {/* Main side windows */}
      <rect
        x="58"
        y="30"
        width="60"
        height="32"
        rx="4"
        fill="#1B2A4A"
        opacity="0.85"
      />
      <rect
        x="126"
        y="30"
        width="52"
        height="32"
        rx="4"
        fill="#1B2A4A"
        opacity="0.85"
      />
      {/* Window glare */}
      <line
        x1="62"
        y1="33"
        x2="68"
        y2="40"
        stroke="white"
        strokeWidth="1.5"
        opacity="0.3"
      />
      <line
        x1="130"
        y1="33"
        x2="136"
        y2="40"
        stroke="white"
        strokeWidth="1.5"
        opacity="0.3"
      />

      {/* Door lines */}
      <line x1="54" y1="24" x2="54" y2="90" stroke="#D4891F" strokeWidth="2" />
      <line
        x1="122"
        y1="24"
        x2="122"
        y2="90"
        stroke="#D4891F"
        strokeWidth="2"
      />
      <line
        x1="182"
        y1="24"
        x2="182"
        y2="90"
        stroke="#D4891F"
        strokeWidth="2"
      />

      {/* Headlight */}
      <circle cx="215" cy="62" r="6" fill="#FFFDE7" />
      <circle cx="215" cy="62" r="3" fill="white" opacity="0.9" />

      {/* Rear light */}
      <rect x="9" y="68" width="5" height="12" rx="2" fill="#D4891F" />

      {/* Front bumper */}
      <rect x="212" y="76" width="12" height="8" rx="3" fill="#D4891F" />

      {/* Left wheel */}
      <g ref={leftWheelRef}>
        <circle cx="52" cy="100" r="24" fill="#1A1A1A" />
        <circle cx="52" cy="100" r="16" fill="#2D2D2D" />
        <circle cx="52" cy="100" r="8" fill="#9A9A9A" />
        <circle cx="52" cy="100" r="3.5" fill="#1A1A1A" />
        {/* Spokes */}
        <line
          x1="52"
          y1="76"
          x2="52"
          y2="124"
          stroke="#555"
          strokeWidth="2.5"
        />
        <line
          x1="28"
          y1="100"
          x2="76"
          y2="100"
          stroke="#555"
          strokeWidth="2.5"
        />
        <line x1="35" y1="83" x2="69" y2="117" stroke="#555" strokeWidth="2" />
        <line x1="69" y1="83" x2="35" y2="117" stroke="#555" strokeWidth="2" />
      </g>

      {/* Right wheel */}
      <g ref={rightWheelRef}>
        <circle cx="168" cy="100" r="24" fill="#1A1A1A" />
        <circle cx="168" cy="100" r="16" fill="#2D2D2D" />
        <circle cx="168" cy="100" r="8" fill="#9A9A9A" />
        <circle cx="168" cy="100" r="3.5" fill="#1A1A1A" />
        {/* Spokes */}
        <line
          x1="168"
          y1="76"
          x2="168"
          y2="124"
          stroke="#555"
          strokeWidth="2.5"
        />
        <line
          x1="144"
          y1="100"
          x2="192"
          y2="100"
          stroke="#555"
          strokeWidth="2.5"
        />
        <line
          x1="151"
          y1="83"
          x2="185"
          y2="117"
          stroke="#555"
          strokeWidth="2"
        />
        <line
          x1="185"
          y1="83"
          x2="151"
          y2="117"
          stroke="#555"
          strokeWidth="2"
        />
      </g>
    </svg>
  );
}
