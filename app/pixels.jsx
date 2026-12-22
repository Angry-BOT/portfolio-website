const shapes = {
  heart: "M2 4h4v2h2V4h4v2h2v5h-2v2h-2v2H8v2H6v-2H4v-2H2v-2H0V6h2z",
  play: "M4 2h2v2h3v2h3v2h3v2h-3v2H9v2H6v2H4z",
  pause: "M3 3h4v12H3zm8 0h4v12h-4z",
  pin: "M6 1h6v2h3v8h-2v2h-2v2h-1v2H8v-2H7v-2H5v-2H3V3h3zm1 4v4h4V5z",
  arrow: "M4 3h11v11h-2V7l-8 8-2-2 8-8H4z",
  down: "M2 5h3v2h3v2h2V7h3V5h3v3h-3v2h-2v2H7v-2H5V8H2z",
  mute: "M1 6h4V4h2V2h2v14H7v-2H5v-2H1zm10 0h2v2h2V6h2v2h-2v2h2v2h-2v-2h-2v2h-2v-2h2V8h-2z",
  audio: "M1 6h4V4h2V2h2v14H7v-2H5v-2H1zm10 0h2v6h-2zm2-4h2v2h-2zm2 2h2v10h-2zm-2 10h2v2h-2z",
  menu: "M1 3h16v2H1zm0 5h16v2H1zm0 5h16v2H1z",
  close: "M3 2l6 6 6-6 2 2-6 6 6 6-2 2-6-6-6 6-2-2 6-6-6-6z",
  plus: "M8 2h2v6h6v2h-6v6H8v-6H2V8h6z",
  work: "M1 2h16v12H1zm2 2v8h12V4zm2 11h8v2H5zM6 6h6v2h2v3H4V8h2zm1 3v2h4V9z",
  microphone: "M7 1h4v1h2v7h-2v2H7V9H5V2h2zM3 7v4h2v2h3v2H5v2h8v-2h-3v-2h3v-2h2V7h2v5h-2v2h-2v1h-2v-1H7v1H5v-1H3v-2H1V7zM7 3v1h2V3zm0 3v1h2V6z",
  book: "M2 3h5v1h4V3h5v1h2v12h-7v1H7v-1H0V4h2zm0 2v9h5v1h1V6H6V5zm14 0h-4v1h-2v9h1v-1h5zM3 8h3v1H3zm9 0h3v1h-3zm-9 3h3v1H3zm9 0h3v1h-3z",
  sensor: "M1 1h5v1h2v2h1v2h2V4h2V3h4v5h-2v2h-4v2H9v3h4v-1h3v1h1v2H1v-2h2v-1h3v1h1V9H4V7H2V5H1zm2 2v2h2v2h2V5H5V3zm10 3v2h2V6z",
};

export function Pixel({ name }) {
  return <svg aria-hidden="true" className="pixel" viewBox={name === "heart" ? "0 3 14 14" : "0 0 18 18"} fill="currentColor" shapeRendering="crispEdges">
    <path fillRule="evenodd" d={shapes[name]} />
    {name === "heart" && <path fill="#fff4d8" d="M2 6h3v2H2z" />}
  </svg>;
}

// Reuse the supplied transparent sprite, separating the kite and feet at pixel boundaries.
function Claude({ kite }) {
  const sprite = <image href="/portfolio/claude-kite.png" width="111" height="99" />;
  return <svg className="sprite claudie" aria-hidden="true" viewBox={kite ? "0 0 111 99" : "0 36 72 72"} shapeRendering="crispEdges">
    {kite && <g className="kite">
      <svg x="63" width="48" height="57" viewBox="63 0 48 57">{sprite}</svg>
      <svg x="72" y="57" width="39" height="18" viewBox="72 57 39 18">{sprite}</svg>
    </g>}
    <svg y="48" width="72" height="36" viewBox="0 48 72 36">{sprite}</svg>
    {!kite && <path fill="#d97757" d="M66 60h6v3h-6z"/>}
    {[12,24,42,54].map(x => <g key={x} transform={"translate(" + x + " 83)"}>
      <g className="foot">
        <svg width="9" height="16" viewBox={x + " 83 9 16"}>{sprite}</svg>
      </g>
    </g>)}
  </svg>;
}

export function Sprite({ name, kite = false }) {
  if (name === "Claude") return <Claude kite={kite} />;
  return <svg aria-hidden="true" viewBox="0 0 24 24" shapeRendering="crispEdges" className="sprite">
      <path fill="#101633" d="M9 0h5v4h-1v1h6v2h2v3h3v7h-3v2h-2v2H5v-2H3v-2H0v-7h3V7h2V5h5V4H9z" />
      <path fill="#78a6ff" d="M1 11h2v5H1zm20 0h2v5h-2zM6 6h12v2h2v10h-2v2H6v-2H4V8h2z" />
      <path fill="#dbf4ff" d="M6 6h12v2h1v9h-2v1H6v-1H4V8h2z" />
      <path fill="#192348" d="M6 9h10v1h1v6H5v-6h1z" />
      <path fill="#64f8ff" className="blink" d="M7 11h2v4H7zm6 0h2v4h-2z" />
      <g className="happy-eyes">
        <path fill="#64f8ff" d="M6 14v-2h1v-1h2v1h1v2H9v-1H7v1zm6 0v-2h1v-1h2v1h1v2h-1v-1h-2v1z" />
        <path fill="#ff90ad" d="M5 14h2v1H5zm10 0h2v1h-2z" />
      </g>
      <path fill="#76faff" d="M10 1h3v2h-3zM8 22h2v1H8zm5 0h2v1h-2z" />
  </svg>;
}
