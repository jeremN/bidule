// The origin is at the feet so the pilot can perch on a roof or a cable.
export function Pilot({ x, y, size = 1, angle = 0, flip = false, gesture, outfit, asleep=false }: {
  x: number; y: number; size?: number; angle?: number; flip?: boolean;
  asleep?: boolean;
  gesture?: 'point' | 'listen' | 'cheer';
  outfit?: 'music' | 'garden' | 'sailor' | 'baker';
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${flip ? -size : size} ${size})`}
      stroke="#282443" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" fill="#ffda38">
      <path d="M-14-20Q-34-33-52-23L-41-19L-49-12Q-28-21-19-11Z" fill="#ff574e" />
      {gesture==='cheer'&&<path className="piaf-wave" d="M14-18Q34-25 43-44Q49-36 45-31Q52-31 45-21Q32-9 14-9Z" fill="#ffbf21"/>}
      <path d="M-10-10q-10 12 4 9h6l-2-9m11 0Q5 3 22-2q3-6-6-6" fill="#ff9234" />
      <path d="M-20-24Q-36-54-5-58q-8-13 9-5 12-10 9 5C39-53 34-26 24-20Q23-4 3-5Q-20-4-20-24Z" />
      <path d="M-21-24Q4-17 23-25L24-17Q3-10-23-17Z" fill="#ff574e" />
      {gesture==='point'&&<path className="piaf-point" d="M13-19Q29-22 48-7Q50-1 35-5Q35 1 25-2Q15-3 10-10Z" fill="#ffbf21"/>}
      {gesture!=='listen'&&<path className={gesture==='cheer'?'piaf-wave':undefined}
        d={gesture==='cheer'?'M-10-19Q-26-31-31-47Q-40-45-36-33Q-44-35-39-23Q-32-10-14-10Z':'M-12-19Q-20-32-37-35Q-39-26-33-24Q-36-16-26-16Q-24-9-12-19Z'} fill="#ffbf21"/>}
      <path d="M-24-42H29" strokeWidth="8" />
      {[0, 22].map(cx => (
        <g key={cx} transform={`translate(${cx} -42)`}>
          <circle r="11.5" fill="#78dcff" />
          <circle r="8" fill="#fffdf3" stroke="none" />
          {asleep?<path d="M-5 0Q0 6 5 0" fill="none"/>:<><ellipse cx="2" rx="4" ry="6" fill="#282443" stroke="none" />
          <circle cx="3" cy="-2" r="1.6" fill="white" stroke="none" /></>}
        </g>
      ))}
      {outfit==='music'&&<g>
        <path d="M-23-40Q-31-75 7-68Q30-66 32-48" strokeWidth="6" fill="none"/>
        <rect x="-32" y="-53" width="17" height="23" rx="8" fill="#ee6255"/>
        <path d="M-26-46V-37" stroke="#fff"/>
      </g>}
      {outfit==='garden'&&<g transform="rotate(-6 0 -56)">
        <path d="M-23-56Q-24-76-3-76Q18-77 20-56Z" fill="#ffbc46"/>
        <path d="M-22-63H19V-56H-22Z" fill="#47bb83"/>
        <ellipse cy="-56" rx="34" ry="4" fill="#ffcf77"/>
      </g>}
      {outfit==='sailor'&&<g transform="rotate(-7 0 -56)">
        <path d="M-21-56Q-29-72-4-72Q22-72 18-56Z" fill="white"/>
        <path d="M-21-61H19V-55H-21Z" fill="#3185dc"/>
        <circle cx="-4" cy="-74" r="5" fill="#ff5547"/>
      </g>}
      {outfit==='baker'&&<path d="M-19-55L-21-68C-37-74-26-90-15-84Q-6-101 7-87C24-92 32-75 18-68L16-55Z" fill="white"/>}
      {gesture==='listen'&&<g className="piaf-listen">
        <path d="M-9-14Q-27-9-33-26Q-41-40-32-44Q-26-38-25-31Q-18-39-17-30Q-18-25-9-22Z" fill="#ffbf21"/>
        <path d="M-41-48Q-48-41-42-34M-47-54Q-58-43-50-30" fill="none"/>
      </g>}
      <path d="M4-30Q11-41 22-31Q13-20 4-30Z" fill="#ff8926" />
      <ellipse cx="-11" cy="-30" rx="4" ry="2.5" fill="#ff8956" stroke="none" />
    </g>
  );
}

export function Flight() {
  return (
    <svg viewBox="0 0 170 100" aria-hidden="true">
      <path d="M2 80C95 61 46 28 31 53S70 96 103 59" stroke="#547ba2" strokeWidth="2.5" strokeDasharray="5 7" fill="none" strokeLinecap="round" />
      <Pilot x={127} y={82} angle={-12} />
      <path d="M50 14l4 10 10 4-10 3-4 11-4-11-10-3 10-4Z" fill="#ffd238" stroke="#282443" strokeWidth="2.5" />
    </svg>
  );
}
