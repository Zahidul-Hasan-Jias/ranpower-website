// Clean line illustrations of RANPOWER's product types.
// Colours come from CSS (see ".il" in index.css), so changing the
// theme colours in index.css also recolours every illustration.

function Frame({ children, label }) {
  return (
    <svg
      className="il"
      viewBox="0 0 240 180"
      fill="none"
      role="img"
      aria-label={label}
    >
      {children}
    </svg>
  )
}

function Generator() {
  return (
    <Frame label="Diesel generator set">
      <ellipse cx="120" cy="166" rx="104" ry="7" className="fsoft" />
      <rect x="34" y="154" width="22" height="7" rx="2" className="s fw" />
      <rect x="184" y="154" width="22" height="7" rx="2" className="s fw" />
      <rect x="20" y="142" width="200" height="12" rx="4" className="s fw" />
      <rect x="30" y="58" width="180" height="86" rx="10" className="s fw" />
      <circle cx="72" cy="101" r="31" className="s ft" />
      <circle cx="72" cy="101" r="23" className="s fw" />
      <g className="gear gear1">
        <path d="M72 80v42M51 101h42M57 86l30 30M87 86l-30 30" className="s" />
      </g>
      <circle cx="72" cy="101" r="5" className="fg" />
      <rect x="114" y="72" width="84" height="58" rx="7" className="s ft" />
      <rect x="123" y="81" width="46" height="18" rx="3" className="fg screen" />
      <circle cx="184" cy="90" r="4.5" className="s fw" />
      <line x1="123" y1="112" x2="188" y2="112" className="s" />
      <line x1="123" y1="121" x2="188" y2="121" className="s" />
      <rect x="175" y="46" width="9" height="12" className="s fw" />
      <rect x="164" y="24" width="31" height="22" rx="8" className="s fw" />
      <path d="M52 58v-6a6 6 0 1 1 12 0v6" className="s" />
      <circle cx="180" cy="14" r="4" className="fg puff p1" />
      <circle cx="189" cy="6" r="3" className="fg puff p2" />
      <path d="M118 28l-9 14h8l-3 12 12-16h-8l4-10z" className="fg bolt" />
    </Frame>
  )
}

function Elevator() {
  return (
    <Frame label="Elevator in a shaft">
      <defs>
        <clipPath id="elv-clip">
          <rect x="72" y="16" width="96" height="148" rx="4" />
        </clipPath>
      </defs>
      <rect x="64" y="10" width="112" height="160" rx="8" className="s fw" />
      <g clipPath="url(#elv-clip)">
        <g className="cab">
          <line x1="120" y1="-200" x2="120" y2="92" className="s" />
          <rect x="82" y="92" width="76" height="62" rx="5" className="s ft" />
          <line x1="120" y1="98" x2="120" y2="154" className="s" />
          <rect x="90" y="100" width="24" height="46" rx="2" className="fw" />
          <rect x="126" y="100" width="24" height="46" rx="2" className="fw" />
        </g>
      </g>
      <path d="M200 70l8-10 8 10" className="s arrow" />
      <path d="M200 110l8 10 8-10" className="s arrow arrow2" />
      {[34, 66, 98, 130].map((y) => (
        <line key={y} x1="40" y1={y} x2="54" y2={y} className="s" />
      ))}
    </Frame>
  )
}

function Switchgear() {
  return (
    <Frame label="Electrical switchgear panel">
      <ellipse cx="120" cy="164" rx="98" ry="7" className="fsoft" />
      <rect x="36" y="20" width="168" height="140" rx="8" className="s fw" />
      <line x1="92" y1="20" x2="92" y2="160" className="s" />
      <line x1="148" y1="20" x2="148" y2="160" className="s" />
      {[64, 120, 176].map((cx, i) => (
        <g key={cx}>
          <circle cx={cx} cy="54" r="15" className="s ft" />
          <line x1={cx} y1="54" x2={cx + 7} y2="46" className="s needle" />
          <circle cx={cx - 10} cy="88" r="3.5" className={i === 1 ? 'fg blink' : 'fg'} />
          <circle cx={cx} cy="88" r="3.5" className={i === 0 ? 'fg blink' : 'fg'} />
          <circle cx={cx + 10} cy="88" r="3.5" className={i === 2 ? 'fg blink' : 'fg'} />
          <rect x={cx - 14} y="104" width="28" height="36" rx="4" className="s ft" />
          <line x1={cx - 6} y1="122" x2={cx + 6} y2="122" className="s" />
        </g>
      ))}
    </Frame>
  )
}

function Transformer() {
  return (
    <Frame label="Distribution transformer">
      <ellipse cx="120" cy="164" rx="98" ry="7" className="fsoft" />
      <rect x="64" y="144" width="112" height="10" rx="3" className="s fw" />
      <rect x="56" y="74" width="128" height="72" rx="10" className="s fw" />
      {[76, 90, 104, 118, 132, 146, 160].map((x) => (
        <line key={x} x1={x} y1="86" x2={x} y2="134" className="s" />
      ))}
      {[88, 120, 152].map((x) => (
        <g key={x}>
          <rect x={x - 6} y="44" width="12" height="30" rx="3" className="s ft" />
          <rect x={x - 9} y="38" width="18" height="8" rx="3" className="s fg" />
          <line x1={x} y1="38" x2={x} y2="16" className="s flow" />
        </g>
      ))}
    </Frame>
  )
}

function Capacitor() {
  return (
    <Frame label="Power factor improvement capacitor bank">
      <ellipse cx="120" cy="164" rx="98" ry="7" className="fsoft" />
      <rect x="30" y="140" width="180" height="12" rx="4" className="s fw" />
      {[52, 102, 152].map((x) => (
        <g key={x}>
          <rect x={x} y="62" width="38" height="78" rx="10" className="s ft" />
          <line x1={x + 8} y1="86" x2={x + 30} y2="86" className="s" />
          <line x1={x + 8} y1="96" x2={x + 30} y2="96" className="s" />
          <circle cx={x + 19} cy="54" r="4.5" className="fg" />
          <line x1={x + 19} y1="54" x2={x + 19} y2="38" className="s" />
        </g>
      ))}
      <line x1="71" y1="38" x2="171" y2="38" className="s flow" />
    </Frame>
  )
}

function Ups() {
  return (
    <Frame label="UPS and IPS battery backup unit">
      <ellipse cx="120" cy="164" rx="86" ry="7" className="fsoft" />
      <rect x="56" y="22" width="128" height="134" rx="12" className="s fw" />
      <rect x="72" y="38" width="96" height="40" rx="6" className="s ft" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={82 + i * 20} y="50" width="14" height="16" rx="2" className={`fg bar bar${i}`} />
      ))}
      <circle cx="94" cy="102" r="7" className="s fw" />
      <circle cx="126" cy="102" r="7" className="s fw" />
      <circle cx="158" cy="102" r="7" className="s fw" />
      {[122, 132, 142].map((y) => (
        <line key={y} x1="76" y1={y} x2="164" y2={y} className="s" />
      ))}
    </Frame>
  )
}

function Stabilizer() {
  return (
    <Frame label="Voltage stabilizer">
      <ellipse cx="120" cy="150" rx="98" ry="7" className="fsoft" />
      <rect x="34" y="42" width="172" height="100" rx="10" className="s fw" />
      <circle cx="90" cy="92" r="30" className="s ft" />
      {[-60, -30, 0, 30, 60].map((a) => (
        <line
          key={a}
          x1="90"
          y1="66"
          x2="90"
          y2="70"
          className="s"
          transform={`rotate(${a} 90 92)`}
        />
      ))}
      <line x1="90" y1="92" x2="104" y2="76" className="s needle" />
      <circle cx="90" cy="92" r="4" className="fg" />
      <rect x="136" y="66" width="56" height="42" rx="6" className="s ft" />
      <path d="M142 87c5-14 9-14 14 0s9 14 14 0 9-14 14 0" className="s flow" />
      <circle cx="148" cy="124" r="3.5" className="fg blink" />
      <circle cx="162" cy="124" r="3.5" className="s fw" />
    </Frame>
  )
}

function Parts() {
  return (
    <Frame label="Generator spare parts: gears and filter">
      <ellipse cx="120" cy="166" rx="98" ry="7" className="fsoft" />
      <g className="gear gear1">
        <circle cx="92" cy="86" r="38" strokeWidth="11" strokeDasharray="8.2 8.2" className="s" />
        <circle cx="92" cy="86" r="32" className="s ft" />
        <circle cx="92" cy="86" r="11" className="s fw" />
      </g>
      <g className="gear gear2">
        <circle cx="168" cy="60" r="22" strokeWidth="9" strokeDasharray="6 6.2" className="s" />
        <circle cx="168" cy="60" r="17.5" className="s ft" />
        <circle cx="168" cy="60" r="6" className="s fw" />
      </g>
      <rect x="150" y="104" width="46" height="56" rx="8" className="s fw" />
      <rect x="156" y="96" width="34" height="10" rx="3" className="s fg" />
      <line x1="158" y1="122" x2="188" y2="122" className="s" />
      <line x1="158" y1="134" x2="188" y2="134" className="s" />
    </Frame>
  )
}

const art = {
  generator: Generator,
  elevator: Elevator,
  switchgear: Switchgear,
  transformer: Transformer,
  capacitor: Capacitor,
  ups: Ups,
  stabilizer: Stabilizer,
  parts: Parts,
}

export default function Illustration({ name }) {
  const Art = art[name] || Generator
  return <Art />
}
