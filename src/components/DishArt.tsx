/**
 * Hand-drawn SVG food illustrations for every dish.
 *
 * If a real photo exists at /images/<itemId>.jpg it is shown instead
 * (see MenuItemCard) — these illustrations are the built-in fallback,
 * so the menu always renders beautifully with zero external requests.
 */

const SPECKLES = [
  [12, 4], [28, 9], [44, 3], [61, 8], [77, 5], [90, 10], [105, 4],
  [20, 14], [38, 16], [55, 13], [70, 17], [88, 15], [8, 11], [100, 14],
] as const

function Defs({ p }: { p: string }) {
  return (
    <defs>
      <linearGradient id={`${p}-wood`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#b07a45" />
        <stop offset="1" stopColor="#8a5a2f" />
      </linearGradient>
      <radialGradient id={`${p}-plate`} cx="0.5" cy="0.42" r="0.7">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="0.75" stopColor="#f6f1e6" />
        <stop offset="1" stopColor="#e7ddc9" />
      </radialGradient>
      <linearGradient id={`${p}-bread`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f0b452" />
        <stop offset="0.5" stopColor="#d98f2b" />
        <stop offset="1" stopColor="#b56f1d" />
      </linearGradient>
      <linearGradient id={`${p}-cheese`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffd75e" />
        <stop offset="1" stopColor="#eaa92c" />
      </linearGradient>
      <linearGradient id={`${p}-meat`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8f4a2e" />
        <stop offset="0.45" stopColor="#6f3520" />
        <stop offset="1" stopColor="#57281a" />
      </linearGradient>
      <linearGradient id={`${p}-sauce`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#c89a63" />
        <stop offset="1" stopColor="#9c6f3d" />
      </linearGradient>
      <radialGradient id={`${p}-soup`} cx="0.5" cy="0.4" r="0.75">
        <stop offset="0" stopColor="#f4c96b" />
        <stop offset="1" stopColor="#d99e3c" />
      </radialGradient>
      <radialGradient id={`${p}-broth`} cx="0.5" cy="0.4" r="0.75">
        <stop offset="0" stopColor="#e9b455" />
        <stop offset="1" stopColor="#c58a2e" />
      </radialGradient>
      <filter id={`${p}-blur`} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="6" />
      </filter>
    </defs>
  )
}

function Table({ p }: { p: string }) {
  return (
    <g>
      <rect width="400" height="260" fill={`url(#${p}-wood)`} />
      {[0, 52, 104, 156, 208].map((y) => (
        <rect key={y} y={y + 48} width="400" height="2.5" fill="#6e4423" opacity="0.5" />
      ))}
      {[30, 130, 250, 340].map((x, i) => (
        <rect
          key={x}
          x={x}
          y={i % 2 ? 105 : 0}
          width="1.5"
          height="52"
          fill="#6e4423"
          opacity="0.4"
        />
      ))}
    </g>
  )
}

function Plate({ p }: { p: string }) {
  return (
    <g>
      <ellipse cx="200" cy="152" rx="158" ry="88" fill="#2d1708" opacity="0.4" filter={`url(#${p}-blur)`} />
      <ellipse cx="200" cy="145" rx="155" ry="86" fill={`url(#${p}-plate)`} />
      <ellipse cx="200" cy="143" rx="128" ry="70" fill="none" stroke="#ddd2ba" strokeWidth="2.5" opacity="0.8" />
    </g>
  )
}

function Bowl({ p, fill }: { p: string; fill: string }) {
  return (
    <g>
      <ellipse cx="200" cy="160" rx="140" ry="76" fill="#2d1708" opacity="0.4" filter={`url(#${p}-blur)`} />
      <ellipse cx="200" cy="150" rx="136" ry="74" fill={`url(#${p}-plate)`} />
      <ellipse cx="200" cy="146" rx="112" ry="58" fill="#e2d7c0" />
      <ellipse cx="200" cy="144" rx="104" ry="52" fill={fill} />
      <ellipse cx="172" cy="128" rx="42" ry="14" fill="#ffffff" opacity="0.25" />
    </g>
  )
}

function Parsley({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[[-6, -2], [0, -6], [6, -1], [-2, 3], [4, 4], [-8, 4]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={4.2} fill={i % 2 ? "#4d7a2e" : "#639a3c"} />
      ))}
    </g>
  )
}

function TomatoSlice({ x, y, r = 15 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#d8402c" />
      <circle cx={x} cy={y} r={r * 0.78} fill="#e8604a" />
      <circle cx={x} cy={y} r={r * 0.3} fill="#f0897a" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse
          key={a}
          cx={x + Math.cos((a * Math.PI) / 180) * r * 0.52}
          cy={y + Math.sin((a * Math.PI) / 180) * r * 0.52}
          rx={r * 0.14}
          ry={r * 0.24}
          fill="#f7c9ab"
          transform={`rotate(${a + 90} ${x + Math.cos((a * Math.PI) / 180) * r * 0.52} ${y + Math.sin((a * Math.PI) / 180) * r * 0.52})`}
        />
      ))}
    </g>
  )
}

function LemonWedge({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(-15)`}>
      <path d="M -20 0 A 20 20 0 0 1 20 0 Z" fill="#f3d03e" />
      <path d="M -16 -1.5 A 16 16 0 0 1 16 -1.5 Z" fill="#faeda0" />
      {[-10, 0, 10].map((dx) => (
        <path key={dx} d={`M ${dx} -3 L ${dx * 0.4} -13`} stroke="#f3d03e" strokeWidth="2" />
      ))}
    </g>
  )
}

function SaladBed({ cx = 200, cy = 150 }: { cx?: number; cy?: number }) {
  const leaves = [
    [-70, 5, 30, "#6aa544"], [-35, -14, 34, "#7db553"], [8, -18, 36, "#5c9639"],
    [48, -8, 32, "#8bc25e"], [75, 8, 28, "#6aa544"], [-52, 16, 30, "#4f8a30"],
    [20, 14, 34, "#74ad4b"], [-8, 2, 38, "#659f40"],
  ] as const
  return (
    <g>
      {leaves.map(([dx, dy, r, c], i) => (
        <ellipse
          key={i}
          cx={cx + dx}
          cy={cy + dy}
          rx={r}
          ry={r * 0.55}
          fill={c}
          transform={`rotate(${(i * 47) % 80 - 40} ${cx + dx} ${cy + dy})`}
        />
      ))}
      <ellipse cx={cx - 40} cy={cy - 10} rx="10" ry="6" fill="#a8d47f" opacity="0.8" />
      <ellipse cx={cx + 35} cy={cy + 4} rx="9" ry="5" fill="#a8d47f" opacity="0.7" />
    </g>
  )
}

function CherryTomatoes({ pts }: { pts: [number, number][] }) {
  return (
    <g>
      {pts.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="9" fill="#d8402c" />
          <circle cx={x - 3} cy={y - 3} r="3" fill="#f08a76" opacity="0.9" />
        </g>
      ))}
    </g>
  )
}

function Fries({ x, y, s = 1, p }: { x: number; y: number; s?: number; p: string }) {
  const sticks = [
    [-28, -6, -24], [-14, -16, -8], [0, -20, 4], [14, -15, 14], [26, -7, 26],
    [-20, -2, -14], [8, -4, 8], [-4, -8, -2], [18, 0, 20], [-32, 2, -30],
  ] as const
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {sticks.map(([dx, dy, rot], i) => (
        <rect
          key={i}
          x={dx - 4}
          y={dy - 26}
          width="8"
          height="42"
          rx="2.5"
          fill={i % 3 === 0 ? "#f2c14e" : i % 3 === 1 ? "#eab63e" : "#f7d06b"}
          stroke="#c98f22"
          strokeWidth="0.8"
          transform={`rotate(${rot} ${dx} ${dy})`}
        />
      ))}
      <ellipse cx="0" cy="16" rx="40" ry="10" fill={`url(#${p}-bread)`} opacity="0.35" />
    </g>
  )
}

function CountryCuts({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const wedges = [
    [-26, -4, -30], [-8, -12, -5], [10, -10, 15], [26, -2, 35], [-16, 4, -18], [4, 2, 8], [20, 8, 28],
  ] as const
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {wedges.map(([dx, dy, rot], i) => (
        <g key={i} transform={`rotate(${rot} ${dx} ${dy})`}>
          <path
            d={`M ${dx - 7} ${dy + 14} Q ${dx - 9} ${dy - 12} ${dx} ${dy - 15} Q ${dx + 9} ${dy - 12} ${dx + 7} ${dy + 14} Z`}
            fill={i % 2 ? "#e3a748" : "#d69a3c"}
            stroke="#a8701f"
            strokeWidth="1"
          />
          <path d={`M ${dx - 4} ${dy + 12} Q ${dx - 5} ${dy - 9} ${dx} ${dy - 11}`} stroke="#f5cd85" strokeWidth="2.5" fill="none" />
        </g>
      ))}
    </g>
  )
}

/** Breaded cutlet (schnitzel / cordon bleu body) */
function Cutlet({
  x, y, w, h, rot = 0, p,
}: { x: number; y: number; w: number; h: number; rot?: number; p: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <ellipse cx="4" cy="8" rx={w / 2 + 4} ry={h / 2 + 2} fill="#3a2008" opacity="0.3" />
      <ellipse cx="0" cy="0" rx={w / 2} ry={h / 2} fill={`url(#${p}-bread)`} />
      <ellipse cx={-w * 0.08} cy={-h * 0.14} rx={w / 2.6} ry={h / 3} fill="#f3c063" opacity="0.55" />
      {SPECKLES.map(([sx, sy], i) => (
        <circle
          key={i}
          cx={(sx / 110) * w - w / 2}
          cy={((sy - 8) / 16) * h * 0.7}
          r={1.6}
          fill={i % 2 ? "#a35f16" : "#8a4d10"}
          opacity="0.8"
        />
      ))}
    </g>
  )
}

/** Cordon bleu: cut-open breaded roll with cheese pull + accent garnish */
function CordonBleu({ p, accent }: { p: string; accent: string }) {
  return (
    <g>
      {/* back roll */}
      <g transform="translate(232 128) rotate(18)">
        <rect x="-78" y="-26" width="156" height="52" rx="26" fill={`url(#${p}-bread)`} />
        <rect x="-78" y="-26" width="156" height="22" rx="11" fill="#f3c063" opacity="0.5" />
        {SPECKLES.map(([sx, sy], i) => (
          <circle key={i} cx={sx * 1.35 - 74} cy={sy * 2.6 - 22} r="1.7" fill="#8a4d10" opacity="0.75" />
        ))}
      </g>
      {/* front roll, cut end towards viewer */}
      <g transform="translate(160 158) rotate(-12)">
        <rect x="-85" y="-28" width="170" height="56" rx="28" fill={`url(#${p}-bread)`} />
        <rect x="-85" y="-28" width="170" height="24" rx="12" fill="#f3c063" opacity="0.5" />
        {SPECKLES.map(([sx, sy], i) => (
          <circle key={i} cx={sx * 1.5 - 82} cy={sy * 2.8 - 24} r="1.8" fill="#8a4d10" opacity="0.75" />
        ))}
        {/* cut face */}
        <ellipse cx="72" cy="2" rx="18" ry="26" fill="#e8c98f" />
        <ellipse cx="72" cy="2" rx="13" ry="20" fill="#f2dcae" />
        <path d="M 66 -12 Q 78 -6 70 2 Q 80 8 68 16 Q 74 20 70 24" stroke="#e0958c" strokeWidth="5" fill="none" strokeLinecap="round" />
        {/* cheese ooze */}
        <path
          d="M 78 8 Q 96 10 100 24 Q 102 34 92 32 Q 90 24 82 22 Q 86 32 78 30 Q 74 20 72 14 Z"
          fill={`url(#${p}-cheese)`}
        />
        <circle cx="97" cy="30" r="4.5" fill="#f5bd3f" />
      </g>
      {/* melted cheese pool under cut */}
      <path
        d="M 218 188 Q 246 182 258 194 Q 264 204 246 205 Q 220 207 208 200 Q 204 192 218 188 Z"
        fill={`url(#${p}-cheese)`}
        opacity="0.95"
      />
      <Parsley x={116} y={104} />
      <g>{renderAccent(accent)}</g>
    </g>
  )
}

function Garlic({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M 0 -14 Q 10 -6 9 4 Q 8 12 0 12 Q -8 12 -9 4 Q -10 -6 0 -14 Z" fill="#f2ead8" stroke="#cbbd9d" strokeWidth="1.2" />
      <path d="M 0 -13 Q 1 -2 0 11 M -4 -9 Q -5 0 -4 10 M 4 -9 Q 5 0 4 10" stroke="#d8ccae" strokeWidth="1" fill="none" />
    </g>
  )
}

function Mushrooms({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[[0, 0, 1], [22, 8, 0.8], [-18, 10, 0.7]].map(([dx, dy, s], i) => (
        <g key={i} transform={`translate(${dx} ${dy}) scale(${s})`}>
          <path d="M -14 0 Q -14 -14 0 -14 Q 14 -14 14 0 Z" fill="#c9a97c" />
          <path d="M -14 0 Q -14 -14 0 -14 Q 6 -14 10 -8 Q -2 -10 -8 0 Z" fill="#e0c69d" />
          <rect x="-3.5" y="0" width="7" height="9" rx="2" fill="#efe3cb" />
        </g>
      ))}
    </g>
  )
}

function Peperoncini({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[[0, 0, -20, "#d8402c"], [16, 6, 15, "#e05c2e"]].map(([dx, dy, rot, c], i) => (
        <g key={i} transform={`translate(${dx} ${dy}) rotate(${rot})`}>
          <path d="M -3 -12 Q 8 -10 7 2 Q 6 14 -1 18 Q 2 8 -2 -2 Q -4 -8 -3 -12 Z" fill={c as string} />
          <path d="M -3 -12 Q -1 -17 3 -16" stroke="#4f8a30" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      ))}
    </g>
  )
}

function BaconBits({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[[0, 0, -12], [20, 5, 20], [-16, 8, 8]].map(([dx, dy, rot], i) => (
        <g key={i} transform={`translate(${dx} ${dy}) rotate(${rot})`}>
          <rect x="-11" y="-5" width="22" height="10" rx="3" fill="#a8402e" />
          <path d="M -9 -2 Q 0 -5 9 -2 M -9 2 Q 0 0 9 2" stroke="#f0d9c4" strokeWidth="2" fill="none" />
        </g>
      ))}
    </g>
  )
}

function OnionRings({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none">
      {[[0, 0, 13], [18, 7, 10], [-14, 9, 9]].map(([dx, dy, r], i) => (
        <g key={i}>
          <circle cx={dx} cy={dy} r={r} stroke="#e5c084" strokeWidth="4.5" />
          <circle cx={dx} cy={dy} r={r} stroke="#f7e3b8" strokeWidth="2" />
        </g>
      ))}
    </g>
  )
}

function Arugula({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[[0, 0, -25], [14, -4, 10], [-12, 4, -60], [8, 8, 40]].map(([dx, dy, rot], i) => (
        <path
          key={i}
          d="M 0 0 Q -5 -8 -3 -16 Q 0 -22 3 -16 Q 5 -8 0 0 Z"
          fill={i % 2 ? "#3f7a2a" : "#549638"}
          transform={`translate(${dx} ${dy}) rotate(${rot})`}
        />
      ))}
    </g>
  )
}

function Cranberries({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M -16 4 Q -18 -8 -4 -10 Q 12 -12 16 -2 Q 20 8 6 10 Q -10 13 -16 4 Z" fill="#8e2136" />
      {[[-8, -2], [2, -4], [8, 2], [-2, 4]].map(([dx, dy], i) => (
        <circle key={i} cx={dx} cy={dy} r="4" fill="#b03049" />
      ))}
      <circle cx="-5" cy="-4" r="1.5" fill="#d76b7f" />
      <circle cx="6" cy="0" r="1.5" fill="#d76b7f" />
    </g>
  )
}

function DriedBeef({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[[0, 0, -8], [14, 8, 12]].map(([dx, dy, rot], i) => (
        <g key={i} transform={`translate(${dx} ${dy}) rotate(${rot})`}>
          <path d="M -16 -8 Q 0 -14 16 -8 Q 18 0 16 8 Q 0 13 -16 8 Q -18 0 -16 -8 Z" fill="#7c2430" />
          <path d="M -12 -4 Q 0 -8 12 -4 M -12 3 Q 0 0 12 3" stroke="#a34a52" strokeWidth="1.6" fill="none" />
        </g>
      ))}
    </g>
  )
}

function renderAccent(accent: string) {
  switch (accent) {
    case "garlic":
      return (
        <g>
          <Garlic x={296} y={188} />
          <Garlic x={318} y={176} />
        </g>
      )
    case "pepper":
      return <Peperoncini x={300} y={182} />
    case "mushroom":
      return <Mushrooms x={302} y={182} />
    case "bacon":
      return (
        <g>
          <BaconBits x={298} y={182} />
          <OnionRings x={104} y={190} />
        </g>
      )
    case "beef":
      return <DriedBeef x={300} y={184} />
    case "tomato":
      return (
        <g>
          <TomatoSlice x={302} y={184} r={14} />
          <TomatoSlice x={324} y={172} r={11} />
        </g>
      )
    case "rucola":
      return (
        <g>
          <Arugula x={300} y={186} />
          <Arugula x={110} y={192} />
        </g>
      )
    case "cranberry":
      return <Cranberries x={302} y={184} />
    case "veal":
      return (
        <g>
          <Parsley x={300} y={184} s={1.2} />
          <LemonWedge x={116} y={192} />
        </g>
      )
    case "veg":
      return (
        <g>
          <CherryTomatoes pts={[[304, 184], [110, 190]]} />
          <Parsley x={322} y={172} />
        </g>
      )
    default:
      return <CherryTomatoes pts={[[304, 184]]} />
  }
}

function Rice({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="0" rx="46" ry="24" fill="#f6efdd" />
      <ellipse cx="0" cy="-6" rx="38" ry="18" fill="#fdf9ef" />
      {[[-24, -8], [-10, -14], [6, -12], [20, -6], [-18, 0], [2, -2], [16, 2], [-4, 6]].map(([dx, dy], i) => (
        <ellipse key={i} cx={dx} cy={dy} rx="4" ry="1.8" fill="#e8dcbd" transform={`rotate(${i * 25} ${dx} ${dy})`} />
      ))}
    </g>
  )
}

function Noodles({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none" strokeLinecap="round">
      <ellipse cx="0" cy="2" rx="48" ry="24" fill="#f0d98a" />
      {[[-30, -6, 30, 4], [-16, -14, 26, -2], [0, -10, 30, 8], [-36, 2, 20, 12], [-8, -2, 36, 2]].map(
        ([x1, y1, x2, y2], i) => (
          <path
            key={i}
            d={`M ${x1} ${y1} Q ${(x1 + x2) / 2} ${y1 - 14} ${x2} ${y2}`}
            stroke={i % 2 ? "#e3c260" : "#f4e096"}
            strokeWidth="5"
          />
        )
      )}
    </g>
  )
}

function Steam({ x, y }: { x: number; y: number }) {
  return (
    <g stroke="#ffffff" strokeWidth="4" opacity="0.5" fill="none" strokeLinecap="round">
      <path d={`M ${x - 20} ${y} q -6 -14 2 -26 q 7 -11 1 -22`} />
      <path d={`M ${x + 6} ${y - 4} q -6 -13 2 -24 q 6 -10 1 -19`} />
      <path d={`M ${x + 30} ${y} q -5 -12 3 -23`} />
    </g>
  )
}

function Food({ art, p }: { art: string; p: string }) {
  switch (art) {
    case "soup":
      return (
        <g>
          <Bowl p={p} fill={`url(#${p}-soup)`} />
          <path d="M 150 138 Q 200 122 252 140" stroke="#e8b752" strokeWidth="7" fill="none" opacity="0.7" strokeLinecap="round" />
          <path d="M 165 152 Q 205 164 240 150" stroke="#c98f2e" strokeWidth="5" fill="none" opacity="0.5" strokeLinecap="round" />
          <path d="M 176 140 q 10 -4 20 0 q 10 4 20 0" stroke="#fdf3d8" strokeWidth="4" fill="none" opacity="0.8" strokeLinecap="round" />
          <Parsley x={222} y={136} />
          <Parsley x={182} y={150} s={0.8} />
          <Steam x={200} y={92} />
        </g>
      )
    case "bouillon":
      return (
        <g>
          <Bowl p={p} fill={`url(#${p}-broth)`} />
          {[[-40, -4, -15], [-8, 6, 10], [24, -6, 30], [2, -12, -30], [40, 4, 5]].map(([dx, dy, rot], i) => (
            <rect
              key={i}
              x={160 + dx}
              y={140 + dy}
              width="34"
              height="7"
              rx="3.5"
              fill="#f2d98c"
              stroke="#d9b054"
              strokeWidth="1"
              transform={`rotate(${rot} ${177 + dx} ${143 + dy})`}
            />
          ))}
          <Parsley x={240} y={130} s={0.9} />
          <Steam x={200} y={92} />
        </g>
      )
    case "salad":
      return (
        <g>
          <SaladBed />
          <CherryTomatoes pts={[[150, 130], [252, 142], [196, 176], [232, 116]]} />
          {[[168, 158], [220, 128]].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="10" fill="#f2e8cf" stroke="#d8c9a3" strokeWidth="1.5" />
              <circle cx={x} cy={y} r="4" fill="#e8d9a8" />
            </g>
          ))}
          {[[128, 148, -20], [270, 128, 25]].map(([x, y, rot], i) => (
            <ellipse key={i} cx={x} cy={y} rx="16" ry="7" fill="#f0a03c" transform={`rotate(${rot} ${x} ${y})`} />
          ))}
        </g>
      )
    case "spaetzle":
      return (
        <g>
          <g fill="#f0c25c">
            {[[-60, -6, -20], [-30, -18, 15], [0, -22, -10], [30, -16, 25], [55, -4, -18],
              [-45, 6, 30], [-12, 0, -25], [18, 4, 12], [45, 10, -8], [-70, 12, 10],
              [8, 16, 30], [-28, 20, -12], [38, 22, 18], [65, 14, -25]].map(([dx, dy, rot], i) => (
              <path
                key={i}
                d={`M ${196 + dx} ${142 + dy} q 8 -6 18 -2 q 6 3 2 8 q -8 5 -16 2 q -8 -3 -4 -8 Z`}
                fill={i % 3 === 0 ? "#eab545" : i % 3 === 1 ? "#f4cd6e" : "#e0a637"}
                transform={`rotate(${rot} ${205 + dx} ${146 + dy})`}
              />
            ))}
          </g>
          {/* melted cheese strands */}
          <path d="M 140 130 Q 175 118 210 128 Q 245 138 262 128" stroke={`url(#${p}-cheese)`} strokeWidth="9" fill="none" strokeLinecap="round" opacity="0.95" />
          <path d="M 155 150 Q 190 140 228 150 Q 250 156 258 148" stroke="#f5c94e" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.85" />
          {/* roasted onions */}
          {[[168, 116], [226, 112], [200, 168]].map(([x, y], i) => (
            <path key={i} d={`M ${x - 10} ${y} q 5 -7 12 -4 q 8 3 6 8`} stroke="#b06a22" strokeWidth="4" fill="none" strokeLinecap="round" />
          ))}
          {/* apple sauce ramekin */}
          <g transform="translate(316 108)">
            <ellipse cx="0" cy="10" rx="30" ry="12" fill="#e2d7c0" />
            <ellipse cx="0" cy="6" rx="30" ry="12" fill="#f6f1e6" />
            <ellipse cx="0" cy="6" rx="22" ry="8" fill="#e8c46a" />
            <ellipse cx="-6" cy="4" rx="8" ry="3" fill="#f4dc94" />
          </g>
          <Parsley x={148} y={166} s={0.9} />
        </g>
      )
    case "wurstsalat":
    case "wurstsalat-garniert": {
      const garnished = art === "wurstsalat-garniert"
      return (
        <g>
          {garnished && <SaladBed cx={200} cy={150} />}
          {/* sausage strips pile */}
          {[[-48, -8, -25], [-22, -18, 10], [6, -20, -12], [32, -14, 28], [52, -2, -8],
            [-36, 2, 18], [-6, -4, -30], [22, 0, 8], [-18, 10, 25], [10, 12, -18], [40, 12, 15]].map(
            ([dx, dy, rot], i) => (
              <g key={i} transform={`translate(${198 + dx} ${142 + dy}) rotate(${rot})`}>
                <rect x="-22" y="-6" width="44" height="12" rx="6" fill={i % 2 ? "#e89a92" : "#dd867d"} />
                <rect x="-22" y="-6" width="44" height="5" rx="2.5" fill="#f3b5ad" opacity="0.8" />
              </g>
            )
          )}
          <OnionRings x={160} y={168} />
          <OnionRings x={250} y={122} />
          {garnished ? (
            <CherryTomatoes pts={[[132, 130], [272, 156]]} />
          ) : (
            <g>
              {/* pickle slices */}
              {[[140, 132], [262, 158]].map(([x, y], i) => (
                <g key={i}>
                  <circle cx={x} cy={y} r="9" fill="#5c8a34" />
                  <circle cx={x} cy={y} r="6.5" fill="#8ab55c" />
                </g>
              ))}
            </g>
          )}
          <Parsley x={222} y={168} s={0.9} />
        </g>
      )
    }
    case "ravioli":
      return (
        <g>
          {[[-52, -8, -12], [-6, -20, 8], [42, -10, -6], [-30, 12, 6], [20, 10, -10], [58, 16, 14]].map(
            ([dx, dy, rot], i) => (
              <g key={i} transform={`translate(${196 + dx} ${142 + dy}) rotate(${rot})`}>
                <rect x="-24" y="-18" width="48" height="36" rx="7" fill="#f2d98c" stroke="#d9b054" strokeWidth="2" />
                <rect x="-17" y="-11" width="34" height="22" rx="5" fill="none" stroke="#c99f3e" strokeWidth="2" strokeDasharray="4 4" />
                <ellipse cx="0" cy="0" rx="10" ry="7" fill="#e8b752" opacity="0.6" />
              </g>
            )
          )}
          {/* sage butter drizzle */}
          <path d="M 130 128 Q 180 116 236 128 Q 268 136 282 128" stroke="#d9c26e" strokeWidth="5" fill="none" opacity="0.7" strokeLinecap="round" />
          {/* sage leaves */}
          {[[158, 116, -30], [242, 112, 20], [200, 172, 60]].map(([x, y, rot], i) => (
            <ellipse key={i} cx={x} cy={y} rx="12" ry="5" fill="#7a9a5c" transform={`rotate(${rot} ${x} ${y})`} />
          ))}
          {/* parmesan shavings */}
          {[[176, 136], [222, 148], [196, 120]].map(([x, y], i) => (
            <path key={i} d={`M ${x} ${y} l 14 -4 l 2 5 l -14 4 Z`} fill="#f7ecc8" stroke="#e3d3a0" strokeWidth="0.8" />
          ))}
          <CherryTomatoes pts={[[136, 164], [268, 158]]} />
        </g>
      )
    case "sausage":
      return (
        <g>
          <Fries x={268} y={148} s={0.95} p={p} />
          {/* onion sauce pool */}
          <ellipse cx="162" cy="158" rx="72" ry="30" fill={`url(#${p}-sauce)`} />
          <ellipse cx="150" cy="152" rx="30" ry="10" fill="#d9b078" opacity="0.6" />
          {/* bratwurst */}
          <g transform="translate(158 138) rotate(-14)">
            <rect x="-62" y="-15" width="124" height="30" rx="15" fill="#d99a55" />
            <rect x="-62" y="-15" width="124" height="12" rx="6" fill="#eab873" opacity="0.8" />
            {[-38, -12, 14, 40].map((dx) => (
              <path key={dx} d={`M ${dx} -14 Q ${dx + 3} 0 ${dx} 14`} stroke="#b0702c" strokeWidth="2.5" fill="none" />
            ))}
          </g>
          {/* sauce onions */}
          {[[130, 158], [186, 166], [158, 172]].map(([x, y], i) => (
            <path key={i} d={`M ${x - 9} ${y} q 5 -6 11 -3 q 6 3 4 7`} stroke="#8a5a28" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          ))}
          <Parsley x={218} y={124} s={0.9} />
          <CherryTomatoes pts={[[118, 122]]} />
        </g>
      )
    case "schnitzel-sauce":
      return (
        <g>
          <Cutlet x={172} y={138} w={150} h={82} rot={-8} p={p} />
          {/* mushroom cream sauce ribbon */}
          <path
            d="M 108 132 Q 140 116 178 128 Q 216 140 244 128 Q 258 122 264 130 Q 250 146 214 150 Q 170 154 134 146 Q 108 140 108 132 Z"
            fill="#e8d3ae"
          />
          <path d="M 120 134 Q 160 124 200 134 Q 236 142 252 134" stroke="#d4b98a" strokeWidth="3" fill="none" opacity="0.7" />
          <Mushrooms x={196} y={126} />
          {/* roasted onions on top */}
          {[[150, 128], [236, 136]].map(([x, y], i) => (
            <path key={i} d={`M ${x - 10} ${y} q 5 -7 12 -4 q 8 3 6 8`} stroke="#a8641e" strokeWidth="4" fill="none" strokeLinecap="round" />
          ))}
          <Fries x={290} y={168} s={0.85} p={p} />
          <Parsley x={122} y={178} />
          <CherryTomatoes pts={[[108, 108]]} />
        </g>
      )
    case "schnitzel":
      return (
        <g>
          <Cutlet x={168} y={140} w={155} h={85} rot={-7} p={p} />
          <LemonWedge x={150} y={128} />
          <Fries x={288} y={162} s={0.95} p={p} />
          <Parsley x={236} y={110} />
          <CherryTomatoes pts={[[116, 178]]} />
        </g>
      )
    case "geschnetzeltes":
      return (
        <g>
          <Rice x={286} y={148} />
          {/* creamy paprika sauce pool */}
          <ellipse cx="158" cy="148" rx="80" ry="36" fill="#c96f35" />
          <ellipse cx="150" cy="142" rx="60" ry="24" fill="#d98547" />
          {/* pork strips */}
          {[[-30, -8, -20], [-5, -14, 10], [20, -6, -8], [-20, 4, 15], [8, 2, -25], [30, 6, 8]].map(
            ([dx, dy, rot], i) => (
              <rect
                key={i}
                x={148 + dx - 16}
                y={144 + dy - 6}
                width="32"
                height="12"
                rx="6"
                fill={i % 2 ? "#9c5a30" : "#8a4c26"}
                transform={`rotate(${rot} ${148 + dx} ${144 + dy})`}
              />
            )
          )}
          {/* pepper strips */}
          {[[-34, 10, 30, "#d8402c"], [12, 14, -15, "#e8a02c"], [34, -12, 20, "#d8402c"]].map(
            ([dx, dy, rot, c], i) => (
              <rect
                key={i}
                x={150 + (dx as number) - 13}
                y={146 + (dy as number) - 3.5}
                width="26"
                height="7"
                rx="3.5"
                fill={c as string}
                transform={`rotate(${rot} ${150 + (dx as number)} ${146 + (dy as number)})`}
              />
            )
          )}
          <OnionRings x={186} y={124} />
          <Parsley x={286} y={128} s={0.9} />
        </g>
      )
    case "skewer":
      return (
        <g>
          <CountryCuts x={296} y={160} s={1.05} />
          {/* skewer */}
          <g transform="translate(170 140) rotate(-10)">
            <rect x="-95" y="-2.5" width="200" height="5" rx="2.5" fill="#c8c2b4" />
            <circle cx="-98" cy="0" r="6" fill="#a8a294" />
            {[[-70, "#8a4c26"], [-38, "#6f3520"], [-6, "#e0955c"], [26, "#8a4c26"], [58, "#6f3520"]].map(
              ([dx, c], i) => (
                <g key={i}>
                  <rect x={(dx as number) - 15} y="-17" width="30" height="34" rx="8" fill={c as string} />
                  <rect x={(dx as number) - 15} y="-17" width="30" height="12" rx="6" fill="#ffffff" opacity="0.18" />
                </g>
              )
            )}
            {/* pepper + onion between chunks */}
            {[-54, -22, 10, 42].map((dx, i) => (
              <rect key={i} x={dx - 4} y="-14" width="8" height="28" rx="3" fill={i % 2 ? "#d8402c" : "#f2e3c0"} />
            ))}
          </g>
          {/* herb butter medallion */}
          <g transform="translate(150 182)">
            <circle cx="0" cy="0" r="13" fill="#f2e8b8" />
            <circle cx="0" cy="-2" r="10" fill="#f8f2d2" />
            {[[-4, -3], [3, 1], [-1, 4]].map(([dx, dy], i) => (
              <circle key={i} cx={dx} cy={dy} r="1.6" fill="#5c8a34" />
            ))}
          </g>
          <Parsley x={112} y={128} />
          <CherryTomatoes pts={[[236, 186]]} />
        </g>
      )
    case "steak":
      return (
        <g>
          <Noodles x={282} y={150} />
          {/* entrecôte */}
          <g transform="translate(154 138) rotate(-6)">
            <path
              d="M -66 -10 Q -60 -36 -18 -34 Q 30 -34 52 -20 Q 68 -8 58 12 Q 44 32 -6 32 Q -56 32 -66 10 Z"
              fill={`url(#${p}-meat)`}
            />
            <path d="M -66 -10 Q -60 -36 -18 -34 Q 30 -34 52 -20" stroke="#a86038" strokeWidth="5" fill="none" opacity="0.7" />
            {/* grill marks */}
            {[-40, -16, 8, 32].map((dx) => (
              <path key={dx} d={`M ${dx} -26 L ${dx - 14} 24`} stroke="#3a1a10" strokeWidth="5" opacity="0.55" strokeLinecap="round" />
            ))}
            {/* fat edge */}
            <path d="M -66 -8 Q -62 -32 -20 -32" stroke="#e8cba0" strokeWidth="4" fill="none" opacity="0.8" />
          </g>
          {/* pepper cream sauce */}
          <path d="M 108 168 Q 150 156 196 166 Q 216 172 208 180 Q 160 188 118 178 Q 104 174 108 168 Z" fill="#e8d3ae" />
          {[[136, 172], [168, 170], [190, 174]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.2" fill="#3a2a18" />
          ))}
          {/* herb butter */}
          <circle cx="158" cy="112" r="11" fill="#f2e8b8" />
          <circle cx="158" cy="110" r="8" fill="#f8f2d2" />
          <Parsley x={230} y={110} s={0.9} />
        </g>
      )
    case "fit-fish":
      return (
        <g>
          <SaladBed />
          {[[-34, -10, -15], [4, -16, 10], [38, -8, -8], [-12, 4, 20], [24, 6, -20]].map(([dx, dy, rot], i) => (
            <g key={i} transform={`translate(${196 + dx} ${140 + dy}) rotate(${rot})`}>
              <ellipse cx="0" cy="0" rx="22" ry="11" fill={`url(#${p}-bread)`} />
              <ellipse cx="-3" cy="-3" rx="14" ry="6" fill="#f3c063" opacity="0.6" />
              {SPECKLES.slice(0, 6).map(([sx, sy], j) => (
                <circle key={j} cx={(sx / 110) * 36 - 18} cy={((sy - 8) / 16) * 12} r="1.2" fill="#8a4d10" opacity="0.8" />
              ))}
            </g>
          ))}
          <LemonWedge x={276} y={168} />
          <CherryTomatoes pts={[[130, 168], [260, 118]]} />
        </g>
      )
    case "fit-schnitzel":
      return (
        <g>
          <SaladBed />
          <Cutlet x={200} y={136} w={130} h={70} rot={-6} p={p} />
          <LemonWedge x={186} y={122} />
          <CherryTomatoes pts={[[128, 168], [268, 160]]} />
        </g>
      )
    case "fit-beef":
      return (
        <g>
          <SaladBed />
          <g transform="translate(196 134) rotate(-6)">
            <path
              d="M -52 -8 Q -46 -28 -12 -27 Q 26 -27 42 -15 Q 54 -5 46 10 Q 34 26 -6 26 Q -44 26 -52 8 Z"
              fill={`url(#${p}-meat)`}
            />
            {[-28, -6, 16].map((dx) => (
              <path key={dx} d={`M ${dx} -20 L ${dx - 10} 18`} stroke="#3a1a10" strokeWidth="4.5" opacity="0.55" strokeLinecap="round" />
            ))}
          </g>
          <circle cx="196" cy="112" r="11" fill="#f2e8b8" />
          <circle cx="196" cy="110" r="8" fill="#f8f2d2" />
          {[[-4, -3], [3, 1]].map(([dx, dy], i) => (
            <circle key={i} cx={196 + dx} cy={110 + dy} r="1.6" fill="#5c8a34" />
          ))}
          <CherryTomatoes pts={[[130, 168], [268, 158]]} />
        </g>
      )
    case "fit-chicken":
      return (
        <g>
          <SaladBed />
          <g transform="translate(196 134) rotate(-8)">
            <path
              d="M -54 6 Q -58 -16 -30 -24 Q 8 -34 38 -20 Q 58 -10 50 8 Q 40 24 2 26 Q -40 28 -54 6 Z"
              fill="#e0a35c"
            />
            <path d="M -48 0 Q -50 -14 -28 -21 Q 6 -30 34 -18" stroke="#f0c489" strokeWidth="6" fill="none" opacity="0.8" />
            {[-24, 0, 22].map((dx) => (
              <path key={dx} d={`M ${dx} -18 L ${dx - 8} 16`} stroke="#a8641e" strokeWidth="4" opacity="0.5" strokeLinecap="round" />
            ))}
          </g>
          <circle cx="196" cy="108" r="11" fill="#f2e8b8" />
          <circle cx="196" cy="106" r="8" fill="#f8f2d2" />
          {[[-4, -3], [3, 1]].map(([dx, dy], i) => (
            <circle key={i} cx={196 + dx} cy={106 + dy} r="1.6" fill="#5c8a34" />
          ))}
          <CherryTomatoes pts={[[130, 166], [266, 158]]} />
        </g>
      )
    case "fit-salad":
      return (
        <g>
          <SaladBed />
          <CherryTomatoes pts={[[148, 126], [250, 148], [190, 172]]} />
          {[[164, 152, -20], [232, 122, 25]].map(([x, y, rot], i) => (
            <ellipse key={i} cx={x} cy={y} rx="15" ry="6.5" fill="#f0a03c" transform={`rotate(${rot} ${x} ${y})`} />
          ))}
          {[[210, 142], [176, 118]].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="9" fill="#f2e8cf" stroke="#d8c9a3" strokeWidth="1.5" />
              <circle cx={x} cy={y} r="3.5" fill="#e8d9a8" />
            </g>
          ))}
          <ellipse cx="258" cy="176" rx="14" ry="8" fill="#8e5c9e" opacity="0.85" />
        </g>
      )
    case "fries":
      return (
        <g>
          <Fries x={200} y={140} s={1.7} p={p} />
          <Parsley x={286} y={176} s={0.9} />
        </g>
      )
    case "countrycuts":
      return (
        <g>
          <CountryCuts x={200} y={142} s={1.8} />
          {/* dip */}
          <g transform="translate(310 168)">
            <ellipse cx="0" cy="4" rx="24" ry="10" fill="#e2d7c0" />
            <ellipse cx="0" cy="1" rx="24" ry="10" fill="#f6f1e6" />
            <ellipse cx="0" cy="1" rx="17" ry="6.5" fill="#f0f0e2" />
          </g>
          <Parsley x={104} y={172} s={0.9} />
        </g>
      )
    case "vegplate":
      return (
        <g>
          {/* broccoli */}
          {[[142, 128], [166, 116]].map(([x, y], i) => (
            <g key={i}>
              <rect x={x - 4} y={y} width="8" height="14" rx="3" fill="#8ab55c" />
              {[[-8, -4], [0, -9], [8, -4], [-4, 2], [5, 1]].map(([dx, dy], j) => (
                <circle key={j} cx={x + dx} cy={y + dy} r="7" fill={j % 2 ? "#3f7a2a" : "#4f8a30"} />
              ))}
            </g>
          ))}
          {/* carrots */}
          {[[220, 124, -15], [244, 132, 10], [232, 146, -30]].map(([x, y, rot], i) => (
            <g key={i} transform={`rotate(${rot} ${x} ${y})`}>
              <rect x={x - 18} y={y - 5} width="36" height="10" rx="5" fill="#f0872c" />
              <rect x={x - 18} y={y - 5} width="36" height="4" rx="2" fill="#f7a659" opacity="0.9" />
            </g>
          ))}
          {/* green beans */}
          {[[168, 164, 20], [192, 170, -10], [214, 164, 30]].map(([x, y, rot], i) => (
            <path
              key={i}
              d={`M ${x - 20} ${y} Q ${x} ${y - 10} ${x + 20} ${y}`}
              stroke="#4f8a30"
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
              transform={`rotate(${rot} ${x} ${y})`}
            />
          ))}
          {/* cauliflower */}
          <g>
            {[[268, 158], [282, 148]].map(([x, y], i) => (
              <g key={i}>
                {[[-7, -3], [0, -7], [7, -3], [0, 1]].map(([dx, dy], j) => (
                  <circle key={j} cx={x + dx} cy={y + dy} r="6.5" fill={j % 2 ? "#f2ecdc" : "#e8e0c8"} />
                ))}
              </g>
            ))}
          </g>
          <CherryTomatoes pts={[[126, 160], [286, 122]]} />
          <Parsley x={200} y={122} />
        </g>
      )
    case "cb-standard":
      return <CordonBleu p={p} accent="veg" />
    case "cb-vampir":
      return <CordonBleu p={p} accent="garlic" />
    case "cb-pepper":
      return <CordonBleu p={p} accent="pepper" />
    case "cb-mushroom":
      return <CordonBleu p={p} accent="mushroom" />
    case "cb-bacon":
      return <CordonBleu p={p} accent="bacon" />
    case "cb-appenzeller":
      return <CordonBleu p={p} accent="beef" />
    case "cb-tomato":
      return <CordonBleu p={p} accent="tomato" />
    case "cb-rucola":
      return <CordonBleu p={p} accent="rucola" />
    case "cb-veal":
      return <CordonBleu p={p} accent="veal" />
    case "cb-cranberry":
      return <CordonBleu p={p} accent="cranberry" />
    case "cb-small":
      return (
        <g transform="translate(30 22) scale(0.85)">
          <CordonBleu p={p} accent="veg" />
        </g>
      )
    default:
      return <CordonBleu p={p} accent="veg" />
  }
}

export function DishArt({
  art,
  uid = "m",
  className,
}: {
  art: string
  uid?: string
  className?: string
}) {
  const p = `${uid}-${art}`
  return (
    <svg
      viewBox="0 0 400 260"
      className={className}
      role="img"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <Defs p={p} />
      <Table p={p} />
      <Plate p={p} />
      <Food art={art} p={p} />
    </svg>
  )
}
