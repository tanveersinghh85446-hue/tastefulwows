// Tasteful Wows — code-drawn animated logo (SVG)
// Props:
//   size      -> width in px (height auto)
//   showText  -> false karoge to sirf icon (navbar ke liye)
//   animated  -> false karoge to animation band
//   onDark    -> true = "TASTEFUL" ivory color me (dark background pe)
let uid = 0

const Leaf = ({ x, y, r, s = 1, delay = 0, fill }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g className="lg-leaf" style={{ animationDelay: `${delay}s` }}>
      <path d="M0 0 C16 -22 16 -58 0 -86 C-16 -58 -16 -22 0 0Z" fill={fill} />
      <path d="M0 -4 C1 -30 1 -55 0 -80" stroke="#7a5a12" strokeWidth="1" fill="none" opacity=".55" />
    </g>
  </g>
)

export default function Logo({ size = 260, showText = true, animated = true, onDark = false, className = '' }) {
  const id = `lg${++uid}`
  const g1 = `${id}-g1`
  const g2 = `${id}-g2`
  const g3 = `${id}-g3`
  const vbH = showText ? 482 : 320
  const mainText = onDark ? '#faf3e3' : '#10211f'

  return (
    <svg
      viewBox={`0 0 400 ${vbH}`}
      width={size}
      className={`${animated ? '' : 'lg-static'} ${className}`}
      role="img"
      aria-label="Tasteful Wows Catering Service logo"
      style={{ display: 'block', height: 'auto' }}
    >
      <defs>
        <linearGradient id={g1} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f7e3a1" />
          <stop offset=".35" stopColor="#d4a72c" />
          <stop offset=".65" stopColor="#f3dc9a" />
          <stop offset="1" stopColor="#a97c18" />
        </linearGradient>
        <linearGradient id={g2} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff1bd" />
          <stop offset=".45" stopColor="#e0b533" />
          <stop offset="1" stopColor="#8f6514" />
        </linearGradient>
        <linearGradient id={g3} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a97c18" />
          <stop offset=".5" stopColor="#f3dc9a" />
          <stop offset="1" stopColor="#a97c18" />
        </linearGradient>
      </defs>

      {/* big arc */}
      <circle className="lg-arc" cx="205" cy="165" r="142" pathLength="100" fill="none" stroke={`url(#${g1})`} strokeWidth="3.2" strokeLinecap="round" transform="rotate(-152 205 165)" />

      {/* leaves + stem */}
      <path d="M112 262 C100 215 102 165 122 108" stroke={`url(#${g2})`} strokeWidth="2" fill="none" className="lg-leaf" style={{ animationDelay: '.7s' }} />
      <Leaf x={106} y={236} r={-62} s={.62} delay={0.9} fill={`url(#${g2})`} />
      <Leaf x={110} y={214} r={42} s={.78} delay={1.0} fill={`url(#${g2})`} />
      <Leaf x={106} y={188} r={-28} s={.82} delay={1.1} fill={`url(#${g2})`} />
      <Leaf x={116} y={160} r={26} s={.8} delay={1.2} fill={`url(#${g2})`} />
      <Leaf x={120} y={132} r={-12} s={.7} delay={1.3} fill={`url(#${g2})`} />

      {/* hand + cuff */}
      <g className="lg-hand">
        <path d="M132 258 L158 236 C186 228 216 216 252 206 C263 203 270 209 262 215 C249 224 230 229 214 233 C232 235 248 232 262 227 C271 225 274 232 265 237 C246 248 216 252 186 256 L156 280 Z" fill={`url(#${g1})`} />
        <path d="M114 262 L144 238 L170 270 L140 296 Z" fill={`url(#${g2})`} />
        <circle cx="146" cy="276" r="3" fill="#10211f" opacity=".7" />
      </g>

      {/* plate */}
      <ellipse className="lg-cloche" cx="218" cy="205" rx="112" ry="4.5" fill={`url(#${g3})`} />

      {/* cloche */}
      <g className="lg-cloche"><g className="lg-gleam">
        <path d="M150 190 C150 128 188 102 218 102 C248 102 286 128 286 190 Z" fill={`url(#${g2})`} />
        <path d="M164 186 C166 140 190 116 214 112 C190 124 178 150 178 186 Z" fill="#fff6cf" opacity=".5" />
        <ellipse cx="218" cy="190" rx="76" ry="9" fill={`url(#${g1})`} />
        <rect x="212" y="90" width="12" height="14" rx="3" fill={`url(#${g2})`} />
        <circle cx="218" cy="86" r="7" fill={`url(#${g1})`} />
      </g></g>

      {/* steam */}
      <g fill="none" stroke={`url(#${g1})`} strokeLinecap="round">
        <path className="lg-steam" pathLength="100" strokeWidth="5" d="M205 70 C186 54 232 46 214 30 C204 18 190 24 200 10" />
        <path className="lg-steam" pathLength="100" strokeWidth="3.2" style={{ animationDelay: '2.7s, 4.4s' }} d="M232 68 C218 56 248 48 238 36" />
      </g>

      {showText && (
        <g>
          <g className="lg-text" style={{ animationDelay: '2.4s' }}>
            <line x1="40" y1="318" x2="178" y2="318" stroke={`url(#${g3})`} strokeWidth="1.4" />
            <line x1="232" y1="318" x2="370" y2="318" stroke={`url(#${g3})`} strokeWidth="1.4" />
            <path d="M205 322 C198 314 192 312 188 316 C194 318 198 320 205 322 C212 320 216 318 222 316 C218 312 212 314 205 322Z M205 322 C205 310 205 306 205 302 C201 308 201 316 205 322 C209 316 209 308 205 302" fill={`url(#${g1})`} />
          </g>
          <text className="lg-text" style={{ animationDelay: '2.6s' }} x="200" y="388" textAnchor="middle" fontFamily="Cinzel, serif" fontWeight="500" fontSize="62" fill={mainText} textLength="372" lengthAdjust="spacing">TASTEFUL</text>
          <text className="lg-text" style={{ animationDelay: '3s' }} x="200" y="438" textAnchor="middle" fontFamily="Cinzel, serif" fontWeight="500" fontSize="50" fill={`url(#${g1})`} textLength="190" lengthAdjust="spacing">WOWS</text>
          <line className="lg-text" style={{ animationDelay: '3.1s' }} x1="40" y1="424" x2="82" y2="424" stroke={`url(#${g3})`} strokeWidth="1.2" />
          <line className="lg-text" style={{ animationDelay: '3.1s' }} x1="318" y1="424" x2="360" y2="424" stroke={`url(#${g3})`} strokeWidth="1.2" />
          <text className="lg-text" style={{ animationDelay: '3.3s' }} x="200" y="466" textAnchor="middle" fontFamily="Cinzel, serif" fontSize="13" letterSpacing="4" fill={onDark ? '#e6c260' : '#10211f'}>• CATERING SERVICE •</text>
        </g>
      )}
    </svg>
  )
}
