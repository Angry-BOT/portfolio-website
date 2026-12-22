// Small illustrations of each project's subject, rather than screenshots of live data.
const scenes = {
  work: <>
    <path fill="#eee1cd" d="M0 0H300V166H0Z"/>
    <path fill="#cdb498" d="M0 0L53 23V122L0 166Z"/>
    <path fill="#e2c8ae" d="M0 166L53 122H300V166Z"/>
    <path fill="#8c4933" d="M67 122V68a32 32 0 0 1 64 0v54z"/>
    <path fill="#ae6244" d="M85 122V69a25 25 0 0 1 45-15v68z"/>
    <path fill="#ffedce" d="M156 23h119v99H156z"/>
    <path stroke="#bc9979" strokeWidth="4" d="M222 23v99M156 74h119"/>
    <path fill="#997660" d="M199 74h50l-14-17h-22z"/>
    <path stroke="#765243" d="M224 0v58"/>
    <path fill="#49382c" d="M169 137v-35h13v35zm72 0v-35h13v35z"/>
    <rect x="153" y="91" width="116" height="39" rx="10" fill="#817550"/>
    <rect x="166" y="105" width="91" height="21" rx="8" fill="#b1a579"/>
    <ellipse cx="119" cy="119" rx="32" ry="6" fill="#4b3627"/>
    <path fill="#4b3627" d="M115 119h8v26h-8z"/>
  </>,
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

export default function ProjectPreview({ icon }) {
  return <span aria-hidden="true" className={"preview " + icon}>
    <svg viewBox="0 0 300 166">{scenes[icon]}</svg>
  </span>;
}
