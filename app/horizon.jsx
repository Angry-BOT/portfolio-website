// Use a shared pixel grid so the silhouette stays sharp without loading a scene image.
function cityLayer(seed, scale) {
  let blocks = "", lights = "";
  const random = n => {
    seed = (seed * 16807) % 2147483647;
    return Math.floor(seed / 2147483647 * n);
  };
  for (let x = 0; x < 600;) {
    const w = 5 + random(15);
    const rise = Math.max(0, (x - 310) / 290);
    const h = Math.floor((4 + random(10) + rise * (12 + random(15))) * scale);
    blocks += `M${x} 120v-${h}h${w}v${h}z`;
    if (random(3)) blocks += `M${x+2} ${120-h}v-2h${w-4}v2z`;
    if (random(4) === 0) blocks += `M${x+3} ${120-h}v-6h1v6z`;
    for (let y = 123-h; y < 119; y += 4) {
      for (let i = 2; i < w-1; i += 4) {
        if (random(4) === 0) lights += `M${x+i} ${y}h2v1h-2z`;
      }
    }
    x += w;
  }
  return { blocks, lights };
}

const far = cityLayer(723, 1.3);
const near = cityLayer(347, .65);

function Charminar() {
  return <g transform="translate(436 21)" fill="currentColor">
    <defs>
      <g id="minaret">
        <path d="M7 0h1v5h2v2h2v3h1v5h2v2h-1v2h-2v10h2v3h-2v10h2v2h1v2h-2v2h-1v39H3V48H2v-2H0v-2h1v-2h2V32H1v-3h2V19H1v-2H0v-2h2v-5h1V7h2V5h2Z"/>
        <path className="shade" d="M8 6h2v2h1v3h1v4H8zM4 20h7v7H4zM4 33h7v8H4zM4 49h7v33H4z"/>
        <path className="lit" d="M5 10h1v4H5zM4 21h1v6H4zm3 0h1v6H7zm3 0h1v6h-1zM4 34h1v7H4zm3 0h1v7H7zm3 0h1v7h-1zM4 49h1v32H4zM1 16h13v1H1zm1 14h11v1H2zm0 14h11v1H2z"/>
      </g>
      <path id="arcade" d="M0 0v-6h1v-2h2v-1h1v1h2v2h1v6z"/>
    </defs>
    <g className="shade">
      <use href="#minaret" transform="translate(13 13) scale(.79)"/>
      <use href="#minaret" transform="translate(49 13) scale(.79)"/>
      <path d="M16 47v-4h7v-4h4v-3h2v-3h3v-2h3v-5h1v5h4v2h3v3h2v3h4v4h6v4z"/>
    </g>
    <path fillRule="evenodd" d="M4 99V57H2v-3h5V43h5v-2h2v3h44v-3h2v2h5v11h5v3h-2v42H52V83h-1v-5h-2v-4h-3v-3h-3v-2h-4v-2h-2v-2h-2v2h-2v2h-4v2h-3v3h-3v4h-2v5h-1v16z"/>
    <path className="lit" d="M9 45h54v1H9zM4 55h64v1H4zM11 60h50v1H11zM11 63h50v1H11z"/>
    <g className="lit">{[16,25,34,43,52].map(x=><use key={x} href="#arcade" transform={`translate(${x} 54) scale(.68)`}/>)}</g>
    <use href="#minaret"/><use href="#minaret" x="57"/>
    <path className="shade" d="M14 80v-5h2v-3h2v-2h3v-2h4v2h-3v2h-2v3h-2v5zM58 80v-5h-2v-3h-2v-2h-3v-2h-4v2h3v2h2v3h2v5z"/>
    <path d="M2 99V81h14v18zm54 0V81h14v18z"/>
  </g>;
}

export default function Horizon() {
  return <svg className="horizon" viewBox="0 0 600 120" shapeRendering="crispEdges" aria-hidden="true">
    <defs>
      <path id="cloud" d="M0 9h6V7h4V5h6V2h4V0h9v2h4v3h4v2h9v2h6v1H0z"/>
      <path id="bird" d="M0 0h2v1h2v1h1V1h2V0h2v1H7v1H6v1H3V2H2V1H0z"/>
      <path id="tree" d="M0 21V9h2V5h3V2h3V0h6v3h3v4h3v4h2v10z"/>
    </defs>
    <g className="orb">
      <path d="M398 90V75h1V65h2v-6h3v-5h4v-5h4v-4h5v-3h5v-3h6v-2h7v-1h12v1h7v2h6v3h5v3h5v4h4v5h4v5h3v6h2v10h1v15z"/>
      <path fill="var(--bg)" d="M394 65h94v1h-94zM394 71h94v2h-94zM394 77h94v3h-94zM394 84h94v5h-94z"/>
    </g>
    <g className="night-sky">
      <path fill="#ffdfac" d="M448 36h-12v2h-6v3h-5v4h-4v5h-3v6h-2v12h2v6h3v5h4v4h5v3h6v2h12v-2h6v-3h5v-4h4v-5h3v-6h2V56h-2v-6h-3v-5h-4v-4h-5v-3h-6z"/>
      <path fill="#edbd8d" d="M429 48h6v6h-6zM426 55h3v3h-3zM454 62h7v6h-7zM448 70h4v4h-4zM432 75h4v4h-4z"/>
      <defs><path id="starlight" fill="currentColor" d="M0 2h2V0h1v2h2v1H3v2H2V3H0z"/></defs>
      {[[212,69],[290,42],[370,22],[402,63],[486,16],[532,48],[574,13]].map(([x,y]) =>
        <use key={x} href="#starlight" x={x} y={y} />)}
    </g>
    <g className="clouds">
      <use href="#cloud" x="326" y="55"/><use href="#cloud" x="526" y="31"/>
      <use href="#cloud" transform="translate(185 83) scale(.54)"/>
      <path d="M300 64h19v1h-19zM345 68h42v1h-42zM497 43h54v1h-54zM570 45h16v1h-16zM135 88h28v1h-28z"/>
    </g>
    <g className="birds"><use href="#bird" x="390" y="41"/><use href="#bird" x="404" y="32"/><use href="#bird" x="414" y="39"/></g>
    <path fill="var(--far)" d={far.blocks}/>
    <path fill="var(--bg)" d={far.lights}/>
    <path fill="var(--far)" d="M336 112V86h3v-5h3v-4h1v4h3v5h3v26zM354 114V88h12v26zM510 102V73h3v-5h4V57h1v11h5v5h3v29zM549 108V65h12v43z"/>
    <path fill="var(--mid)" d={near.blocks}/>
    <path className="windows" d={near.lights}/>
    <Charminar/>
    <g fill="currentColor">
      {[13,25,60,131,162,284,314,370,383,409,423,501,509,527,553,561,580,590].map((x,i)=>{
        const scale = x<355 ? .25+i%3*.08 : .65+i%3*.23;
        return <use key={x} href="#tree" transform={`translate(${x} ${120-21*scale}) scale(${scale})`}/>;
      })}
      <path d="M0 118h600v2H0z"/>
    </g>
  </svg>;
}
