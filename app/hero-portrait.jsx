// Clip the original 200px LinkedIn photo directly. The upper edge follows the
// curls and glasses, and the lower curve finishes the cropped shoulders.
const silhouette = `M12 173 Q16 169 35 166 L53 161 64 159 66 151
  Q61 139 60 119 Q55 118 56 108 Q53 94 57 91 L59 87 59 79 61 70 60 57
  Q48 58 49 49 L53 44 Q52 37 60 35 Q63 30 70 29 L73 25 80 23
  Q84 16 92 19 Q99 12 104 16 L111 15 114 18 Q126 16 130 23
  Q139 21 142 31 Q151 34 150 41 Q155 46 150 52 L145 57
  L142 72 144 77 141 81 140 89 Q145 93 138 110
  Q135 128 128 145 L143 148 163 146 Q178 149 190 159
  Q178 194 108 198 Q42 201 12 173Z`;

export default function HeroPortrait() {
  return <div className="headshot">
    <svg role="img" aria-label="Shailesh Das" viewBox="0 0 220 220">
      <defs>
        <clipPath id="photo-outline"><path d={silhouette} /></clipPath>
        <clipPath id="portrait-sun"><circle cx="110" cy="117" r="92" /></clipPath>
        <clipPath id="portrait-window">
          <circle cx="110" cy="117" r="92" />
          <rect width="220" height="116" />
        </clipPath>
        <linearGradient id="warm-sky" x2="0" y2="1">
          <stop stopColor="#f9bf92" />
          <stop offset="1" stopColor="#d56343" />
        </linearGradient>
      </defs>
      <g clipPath="url(#portrait-sun)">
        <circle cx="110" cy="117" r="92" fill="url(#warm-sky)" />
        {[0,1,2,3,4,5,6].map(i =>
          <rect key={i} y={89+i*15} width="220" height={1+i*1.45} fill="var(--bg)" />)}
      </g>
      <g clipPath="url(#portrait-window)">
        <image href="/portfolio/shailesh-linkedin.jpg" width="200" height="200"
          transform="translate(-2 -6) scale(1.12)" clipPath="url(#photo-outline)" />
      </g>
      <path fill="var(--ink)" shapeRendering="crispEdges" d="M18 32h6v3h4v3h3v-3h4v-3h6v3h-5v3h-4v3h-5v-3h-4v-3h-5zM5 46h5v2h3v2h2v-2h3v-2h5v2h-4v2h-3v2h-4v-2H9v-2H5z"/>
    </svg>
  </div>;
}
