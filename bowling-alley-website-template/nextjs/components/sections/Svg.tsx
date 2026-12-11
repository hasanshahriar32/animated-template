export default function Svg() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      {" "}
      <defs>
        {" "}
        <filter id="brush" x="-10%" y="-10%" width="120%" height="120%">
          {" "}
          <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="n" />
          {" "}
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" />
          {" "}
        </filter>
        {" "}
      </defs>
      {" "}
    </svg>
  );
}
