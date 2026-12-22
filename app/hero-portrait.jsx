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
    <svg role="img" aria-label="Shailesh Das" viewBox="0 0 200 211">
      <defs>
        <clipPath id="photo-outline"><path d={silhouette} /></clipPath>
      </defs>
      <path d={silhouette} transform="translate(3 4)" stroke="var(--accent)" strokeWidth="8" fill="var(--accent)" strokeLinejoin="round" />
      <path d={silhouette} stroke="#fffdf7" strokeWidth="8" fill="#fffdf7" strokeLinejoin="round" />
      <image href="/portfolio/shailesh-linkedin.jpg" width="200" height="200" clipPath="url(#photo-outline)" />
      <path className="glint" fill="var(--accent)" shapeRendering="crispEdges" d="M22 66h3v7h3v3h7v3h-7v3h-3v7h-3v-7h-3v-3h-7v-3h7v-3h3zM176 27h2v5h5v2h-5v5h-2v-5h-5v-2h5z"/>
    </svg>
  </div>;
}
