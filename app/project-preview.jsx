import SiteThumbnail from "./site-thumbnail";

const scenes = {
  microphone: <>
    <path fill="#202024" d="M0 0H300V166H0z"/>
    {Array.from({length:45}, (_,i) => {
      const h = 5 + Math.abs(Math.sin(i * .49) * Math.cos(i * .12) * 74);
      return <rect key={i} fill={i<30?"#e98965":"#77777e"} x={16+i*6} y={80-h/2} width="3" height={h} rx="1.5" style={{animationDelay:-i*.08+"s"}}/>;
    })}
    <path stroke="#f7dfce" d="M195 28v103"/>
    <circle cx="195" cy="131" r="4" fill="#f7dfce"/>
  </>,
  book: <>
    <path fill="#c6d3e0" d="M0 0H300V166H0z"/>
    {[0,1,2].map(i=><g key={i} transform={`translate(${42+i*18} ${32+i*4}) rotate(${i*9-12} 40 48)`}>
      <rect rx="4" width="76" height="94" fill="#f9f7f1" stroke="#566781"/>
      <path stroke="#566781" strokeWidth="3" d="M12 17h20M12 33h48M12 42h42M12 51h52M12 60h36M12 69h48"/>
    </g>)}
    <path fill="#315489" d="M140 55h115v55h-85l-19 13v-13h-11z"/>
    <path stroke="#f9f7f1" strokeWidth="4" d="M155 72h66m-66 11h84m-84 11h39"/>
  </>,
  sensor: <>
    <path fill="#cbd8b3" d="M0 0H300V166H0z"/>
    <circle cx="239" cy="45" r="24" fill="#feedb4"/>
    <path fill="#97ad75" d="M0 95Q92 40 220 100L300 80V166H0Z"/>
    <path fill="#52674d" d="M0 122Q124 84 300 131V166H0Z"/>
    <path stroke="#faf6d3" strokeWidth="2" fill="none" d="M0 136L155 103L300 144M0 156L155 103L300 160M76 166L155 103L236 166M155 166V103"/>
    <path stroke="#202c29" strokeWidth="5" d="M155 72v38"/>
    <circle cx="155" cy="70" r="8" fill="#202c29"/>
    {[15,26,37].map(r=><path key={r} d={`M${155-r} ${71-r}q${r} -${r} ${r*2} 0`} fill="none" stroke="#202c29" strokeWidth="3"/>)}
  </>,
};

export default function ProjectPreview({ icon, href, name }) {
  return <span aria-hidden="true" className={"preview " + icon}>
    {icon === "work" ? <SiteThumbnail href={href} name={name} /> :
      <svg viewBox="0 0 300 166">{scenes[icon]}</svg>}
  </span>;
}
