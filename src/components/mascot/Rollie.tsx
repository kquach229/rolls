"use client";

import { type SVGProps } from "react";

export type RollieVariant = "full" | "head" | "icon";

interface RollieProps extends SVGProps<SVGSVGElement> {
  variant?: RollieVariant;
  size?: number;
  className?: string;
}

/**
 * Rollie — the rolls.dev mascot. A friendly bread-roll character who loves to code.
 * Use variant="full" for hero/features, variant="head" for avatars, variant="icon" for favicon-style.
 */
export function Rollie({
  variant = "full",
  size = 200,
  className = "",
  ...svgProps
}: RollieProps) {
  if (variant === "icon") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        {...svgProps}
      >
        <circle cx="32" cy="32" r="28" fill="#E8B86D" />
        <circle cx="32" cy="32" r="24" fill="#F5D9A0" />
        <ellipse cx="26" cy="30" rx="3" ry="4" fill="#2D2D2D" />
        <ellipse cx="38" cy="30" rx="3" ry="4" fill="#2D2D2D" />
        <path
          d="M24 42 Q32 48 40 42"
          stroke="#2D2D2D"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M18 24 L22 20 L26 24"
          stroke="#2D2D2D"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (variant === "head") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        {...svgProps}
      >
        <circle cx="60" cy="60" r="52" fill="#E8B86D" />
        <circle cx="60" cy="60" r="44" fill="#F5D9A0" />
        <ellipse cx="48" cy="58" rx="6" ry="8" fill="#2D2D2D" />
        <ellipse cx="72" cy="58" rx="6" ry="8" fill="#2D2D2D" />
        <path
          d="M42 82 Q60 94 78 82"
          stroke="#2D2D2D"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M32 38 L42 26 L52 38"
          stroke="#2D2D2D"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // full — body + head + laptop
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...svgProps}
    >
      {/* Shadow */}
      <ellipse cx="100" cy="188" rx="55" ry="8" fill="#000" fillOpacity="0.15" />
      {/* Body (lower roll) */}
      <ellipse cx="100" cy="140" rx="58" ry="42" fill="#D4A84B" />
      <ellipse cx="100" cy="132" rx="50" ry="36" fill="#E8B86D" />
      <ellipse cx="100" cy="125" rx="42" ry="30" fill="#F5D9A0" />
      {/* Head */}
      <circle cx="100" cy="72" r="48" fill="#E8B86D" />
      <circle cx="100" cy="72" r="40" fill="#F5D9A0" />
      {/* Eyes */}
      <ellipse cx="82" cy="68" rx="8" ry="10" fill="#2D2D2D" />
      <ellipse cx="118" cy="68" rx="8" ry="10" fill="#2D2D2D" />
      <ellipse cx="84" cy="65" rx="2" ry="3" fill="#fff" />
      <ellipse cx="120" cy="65" rx="2" ry="3" fill="#fff" />
      {/* Smile */}
      <path
        d="M78 88 Q100 102 122 88"
        stroke="#2D2D2D"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      {/* Antenna / cursor */}
      <path
        d="M100 32 L100 12 L112 18 L100 24 Z"
        fill="#F59E0B"
        stroke="#2D2D2D"
        strokeWidth="1.5"
      />
      <circle cx="100" cy="10" r="6" fill="#F59E0B" stroke="#2D2D2D" strokeWidth="1.5" />
      {/* Laptop */}
      <rect
        x="62"
        y="108"
        width="76"
        height="48"
        rx="4"
        fill="#374151"
        stroke="#1f2937"
        strokeWidth="2"
      />
      <rect
        x="68"
        y="114"
        width="64"
        height="36"
        rx="2"
        fill="#1e293b"
      />
      <path
        d="M70 120 L78 120 L78 124 L70 124 Z"
        fill="#22c55e"
      />
      <text
        x="100"
        y="138"
        textAnchor="middle"
        fill="#94a3b8"
        fontSize="10"
        fontFamily="ui-monospace, monospace"
      >
        {"{ }"}
      </text>
      <rect
        x="82"
        y="148"
        width="36"
        height="4"
        rx="1"
        fill="#4b5563"
      />
    </svg>
  );
}
