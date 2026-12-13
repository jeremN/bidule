// The origin is at the feet so the pilot can perch on a roof or a cable.
export function Pilot({ x, y, size = 1, angle = 0, flip = false }: {
  x: number; y: number; size?: number; angle?: number; flip?: boolean
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${flip ? -size : size} ${size})`}
      stroke="#282443" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" fill="#ffda38">
      <path d="M-14-20Q-34-33-52-23L-41-19L-49-12Q-28-21-19-11Z" fill="#ff574e" />
      <path d="M-10-10q-10 12 4 9h6l-2-9m11 0Q5 3 22-2q3-6-6-6" fill="#ff9234" />
      <path d="M-20-24Q-36-54-5-58q-8-13 9-5 12-10 9 5C39-53 34-26 24-20Q23-4 3-5Q-20-4-20-24Z" />
      <path d="M-21-24Q4-17 23-25L24-17Q3-10-23-17Z" fill="#ff574e" />
      <path d="M-12-19Q-20-32-37-35Q-39-26-33-24Q-36-16-26-16Q-24-9-12-19Z" fill="#ffbf21" />
      <path d="M-24-42H29" strokeWidth="8" />
      {[0, 22].map(cx => (
        <g key={cx} transform={`translate(${cx} -42)`}>
          <circle r="11.5" fill="#78dcff" />
          <circle r="8" fill="#fffdf3" stroke="none" />
          <ellipse cx="2" rx="4" ry="6" fill="#282443" stroke="none" />
          <circle cx="3" cy="-2" r="1.6" fill="white" stroke="none" />
        </g>
      ))}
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
