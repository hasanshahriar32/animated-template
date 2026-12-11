export default function Svg() {
  return (
    <svg className="sprite" aria-hidden="true" focusable="false">
      {" "}
      <defs>
        {" "}
        <pattern id="confetti" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(12)">
          {" "}
          <path d="M3 4l6 3M15 2l2 7M21 14l4-4M4 15l1 7M12 15l6 4M19 22l-5 3" style={{ fill: "none", stroke: "var(--color-2)", strokeWidth: "1.7", strokeLinecap: "round" }} />
          {" "}
        </pattern>
        {" "}
        <linearGradient id="tri-fill" x1="0" y1="0" x2="0.4" y2="1">
          {" "}
          <stop offset="0" style={{ stopColor: "var(--color-4)" }} />
          {" "}
          <stop offset="1" style={{ stopColor: "var(--color-5)" }} />
          {" "}
        </linearGradient>
        {" "}
      </defs>
      {" "}
      <symbol id="st-arc" viewBox="-2 -2 112 62">
        {" "}
        <path transform="translate(7 6)" d="M0 52A50 50 0 0 1 100 52L76 52A26 26 0 0 0 24 52Z" style={{ fill: "var(--color-2)" }} />
        {" "}
        <path d="M0 52A50 50 0 0 1 100 52L76 52A26 26 0 0 0 24 52Z" style={{ fill: "var(--m-sticker-fill)", stroke: "var(--color-2)", strokeWidth: "2" }} />
        {" "}
        <path d="M0 52A50 50 0 0 1 100 52L76 52A26 26 0 0 0 24 52Z" style={{ fill: "url(#confetti)" }} />
        {" "}
      </symbol>
      {" "}
      <symbol id="st-disc" viewBox="-2 -2 112 112">
        {" "}
        <circle cx="57" cy="56" r="48" style={{ fill: "var(--color-2)" }} />
        {" "}
        <circle cx="50" cy="50" r="48" style={{ fill: "var(--m-sticker-fill)", stroke: "var(--color-2)", strokeWidth: "2" }} />
        {" "}
        <circle cx="50" cy="50" r="48" style={{ fill: "url(#confetti)" }} />
        {" "}
      </symbol>
      {" "}
      <symbol id="st-bolt" viewBox="-2 -2 112 112">
        {" "}
        <path transform="translate(8 6)" d="M30 0H74L54 36H80L22 100L38 54H12Z" style={{ fill: "var(--color-2)" }} />
        {" "}
        <path d="M30 0H74L54 36H80L22 100L38 54H12Z" style={{ fill: "var(--m-sticker-fill)", stroke: "var(--color-2)", strokeWidth: "2", strokeLinejoin: "round" }} />
        {" "}
      </symbol>
      {" "}
      <symbol id="st-tri" viewBox="-2 -2 112 112">
        {" "}
        <path transform="translate(8 6)" d="M4 4L98 22L22 96Z" style={{ fill: "var(--color-2)" }} />
        {" "}
        <path d="M4 4L98 22L22 96Z" style={{ fill: "url(#tri-fill)", stroke: "var(--color-2)", strokeWidth: "2", strokeLinejoin: "round" }} />
        {" "}
      </symbol>
      {" "}
      <symbol id="st-zig" viewBox="-2 -2 112 52">
        {" "}
        <path transform="translate(6 6)" d="M0 30L16 8L32 30L48 8L64 30L80 8L96 30" style={{ fill: "none", stroke: "var(--color-2)", strokeWidth: "12", strokeLinejoin: "miter" }} />
        {" "}
        <path d="M0 30L16 8L32 30L48 8L64 30L80 8L96 30" style={{ fill: "none", stroke: "var(--color-2)", strokeWidth: "12", strokeLinejoin: "miter" }} />
        {" "}
        <path d="M0 30L16 8L32 30L48 8L64 30L80 8L96 30" style={{ fill: "none", stroke: "var(--m-sticker-fill)", strokeWidth: "7", strokeLinejoin: "miter" }} />
        {" "}
      </symbol>
      {" "}
    </svg>
  );
}
