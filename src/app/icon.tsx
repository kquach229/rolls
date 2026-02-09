import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 8,
          background: "#E8B86D",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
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
        </svg>
      </div>
    ),
    { ...size }
  );
}
