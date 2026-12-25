export default function Car() {
  const wheel = (x: number) => <g key={x}><circle cx={x} cy="300" r="50" fill="#15110f" /><circle cx={x} cy="300" r="34" fill="#fff" /><circle cx={x} cy="300" r="27" fill="#ffc83d" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={x - 1.5} y="274" width="3" height="52" fill="#15110f" transform={`rotate(${i * 15} ${x} 300)`} />)}<circle cx={x} cy="300" r="8" fill="#fff" /></g>;
  return <svg viewBox="0 0 900 380" role="img" aria-label="A freshly washed classic coupe parked under a big sun with palm trees">
    <circle cx="610" cy="190" r="170" fill="#ffc83d" />
    {[90, 800].map((x, k) => <g key={x} fill="#15110f"><path d={`M${x} 350q${k ? -14 : 14}-140 ${k ? -4 : 6}-262l9 0q0 130 6 262z`} />{[-150, -115, -75, -35, 0, 35].map(a => <path key={a} d={`M${x + (k ? 0 : 10)} 90q46-34 92 8q-48-14-92-2z`} transform={`rotate(${a} ${x + (k ? 0 : 10)} 90)`} />)}</g>)}
    <rect x="-2000" y="346" width="5000" height="34" fill="#15110f" />
    <path d="M112 292q-12-48 22-62l150-20 92-74q12-10 34-10h148q24 0 40 14l80 70 118 16q34 6 32 40l-4 32z" fill="#2aa7a0" stroke="#15110f" strokeWidth="8" strokeLinejoin="round" />
    <path d="M306 208l78-60q8-6 22-6h38v66zM460 142h94q14 0 24 8l62 58H460z" fill="#dff6f3" stroke="#15110f" strokeWidth="7" strokeLinejoin="round" />
    <path d="M142 246h670" stroke="#fff" strokeWidth="7" /><path d="M452 214v78M602 214l12 78" stroke="#15110f" strokeWidth="4" /><rect x="556" y="226" width="30" height="7" rx="3" fill="#15110f" />
    <path d="M104 288h716v12H104z" fill="#fff" stroke="#15110f" strokeWidth="5" /><circle cx="804" cy="244" r="13" fill="#fff3c4" stroke="#15110f" strokeWidth="5" /><rect x="112" y="236" width="16" height="24" fill="#e33c22" stroke="#15110f" strokeWidth="5" />
    {[230, 690].map(wheel)}
    {[[350, 100, 15], [708, 176, 18], [250, 186, 12]].map(([x, y, r]) => <path key={x} d={`M${x} ${y - r}q3 ${r - 3} ${r} ${r}q-${r - 3} 3-${r} ${r}q-3-${r - 3}-${r}-${r}q${r - 3}-3 ${r}-${r}z`} fill="#fff" />)}
  </svg>;
}
