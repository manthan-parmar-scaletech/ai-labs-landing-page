import { motion } from 'framer-motion'

const P      = 'rgb(59,130,246)'
const P20    = 'rgba(59,130,246,0.20)'
const P40    = 'rgba(59,130,246,0.40)'
const P10    = 'rgba(59,130,246,0.10)'
const SLATE  = 'rgb(100,116,139)'

/* ── Neural Network Illustration ─────────────────────────
   Used in: Solution section (left column)
──────────────────────────────────────────────────────── */
const NN_NODES = [
  // Input layer x=45
  { id: 0,  cx: 45,  cy: 65  },
  { id: 1,  cx: 45,  cy: 145 },
  { id: 2,  cx: 45,  cy: 225 },
  // Hidden 1 x=155
  { id: 3,  cx: 155, cy: 30  },
  { id: 4,  cx: 155, cy: 100 },
  { id: 5,  cx: 155, cy: 170 },
  { id: 6,  cx: 155, cy: 245 },
  // Hidden 2 x=265
  { id: 7,  cx: 265, cy: 65  },
  { id: 8,  cx: 265, cy: 145 },
  { id: 9,  cx: 265, cy: 225 },
  // Output x=375
  { id: 10, cx: 375, cy: 105 },
  { id: 11, cx: 375, cy: 185 },
]

const NN_EDGES = [
  [0,3],[0,4],[1,3],[1,4],[1,5],[2,4],[2,5],[2,6],
  [3,7],[4,7],[4,8],[5,8],[5,9],[6,8],[6,9],
  [7,10],[8,10],[8,11],[9,11],
]

const NN_PULSES = [
  { from: 0, to: 3,  dur: 1.3, begin: 0.0  },
  { from: 1, to: 5,  dur: 1.5, begin: 0.5  },
  { from: 2, to: 6,  dur: 1.2, begin: 1.0  },
  { from: 4, to: 8,  dur: 1.4, begin: 0.3  },
  { from: 5, to: 9,  dur: 1.6, begin: 0.8  },
  { from: 7, to: 10, dur: 1.1, begin: 0.15 },
  { from: 8, to: 11, dur: 1.3, begin: 0.65 },
]

export function NeuralNetworkIllustration({ className = '' }) {
  return (
    <motion.svg
      viewBox="0 0 420 275"
      className={`w-full max-w-sm ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <defs>
        <filter id="nn-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="nn-glow-sm" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="1.5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="nn-node-grad" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="rgb(147,197,253)" />
          <stop offset="100%" stopColor={P} />
        </radialGradient>
        <radialGradient id="nn-out-grad" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="rgb(196,224,255)" />
          <stop offset="100%" stopColor="rgb(59,130,246)" />
        </radialGradient>
      </defs>

      {/* Background card */}
      <rect x="8" y="8" width="404" height="259" rx="16"
        fill={P10} stroke={P20} strokeWidth="1" />

      {/* Grid dots */}
      {Array.from({ length: 6 }, (_, row) =>
        Array.from({ length: 10 }, (_, col) => (
          <circle key={`${row}-${col}`}
            cx={30 + col * 38} cy={25 + row * 42} r="1"
            fill={P20} />
        ))
      )}

      {/* Connection lines */}
      {NN_EDGES.map(([a, b], i) => (
        <line key={i}
          x1={NN_NODES[a].cx} y1={NN_NODES[a].cy}
          x2={NN_NODES[b].cx} y2={NN_NODES[b].cy}
          stroke={P20} strokeWidth="1"
        />
      ))}

      {/* Animated signal pulses (native SVG SMIL) */}
      {NN_PULSES.map((p, i) => {
        const na = NN_NODES[p.from]
        const nb = NN_NODES[p.to]
        return (
          <circle key={i} r="3" fill={P} filter="url(#nn-glow-sm)">
            <animate attributeName="cx"
              values={`${na.cx};${nb.cx}`}
              dur={`${p.dur}s`} begin={`${p.begin}s`}
              repeatCount="indefinite" calcMode="linear" />
            <animate attributeName="cy"
              values={`${na.cy};${nb.cy}`}
              dur={`${p.dur}s`} begin={`${p.begin}s`}
              repeatCount="indefinite" calcMode="linear" />
            <animate attributeName="opacity"
              values="0;1;1;0"
              keyTimes="0;0.12;0.88;1"
              dur={`${p.dur}s`} begin={`${p.begin}s`}
              repeatCount="indefinite" />
          </circle>
        )
      })}

      {/* Nodes */}
      {NN_NODES.map((n, i) => {
        const isOutput = n.id >= 10
        const r = isOutput ? 10 : n.id >= 3 ? 7 : 5
        const grad = isOutput ? 'url(#nn-out-grad)' : 'url(#nn-node-grad)'
        const pulseDur = `${2 + i * 0.17}s`
        return (
          <g key={n.id}>
            {/* Halo ring */}
            <circle cx={n.cx} cy={n.cy} r={r + 5}
              fill="none" stroke={P40} strokeWidth="1">
              <animate attributeName="r"
                values={`${r+4};${r+9};${r+4}`}
                dur={pulseDur} repeatCount="indefinite" />
              <animate attributeName="opacity"
                values="0.6;0.1;0.6"
                dur={pulseDur} repeatCount="indefinite" />
            </circle>
            {/* Core */}
            <circle cx={n.cx} cy={n.cy} r={r}
              fill={grad} filter="url(#nn-glow)"
              stroke="rgba(147,197,253,0.5)" strokeWidth="1">
              <animate attributeName="opacity"
                values="0.8;1;0.8"
                dur={`${1.6 + i * 0.11}s`}
                repeatCount="indefinite" />
            </circle>
          </g>
        )
      })}

      {/* Layer labels */}
      <text x="45"  y="260" textAnchor="middle" fill={SLATE} fontSize="8" fontFamily="monospace" letterSpacing="1">INPUT</text>
      <text x="155" y="260" textAnchor="middle" fill={SLATE} fontSize="8" fontFamily="monospace" letterSpacing="1">HIDDEN</text>
      <text x="265" y="260" textAnchor="middle" fill={SLATE} fontSize="8" fontFamily="monospace" letterSpacing="1">HIDDEN</text>
      <text x="375" y="260" textAnchor="middle" fill={SLATE} fontSize="8" fontFamily="monospace" letterSpacing="1">OUTPUT</text>
    </motion.svg>
  )
}

/* ── AI Processing Banner ────────────────────────────────
   Used in: Features section (between header and grid)
   Wide, horizontal layout — 800×160 viewBox
──────────────────────────────────────────────────────── */
const CHIP_CX = 400
const CHIP_CY = 80
const DATA_IN = [
  { y: 35, label: 'Business Data',  delay: 0    },
  { y: 80, label: 'User Queries',   delay: 0.4  },
  { y: 125, label: 'Live Events',   delay: 0.8  },
]
const DATA_OUT = [
  { y: 35,  label: 'Predictions',   delay: 0.2  },
  { y: 80,  label: 'Decisions',     delay: 0.6  },
  { y: 125, label: 'Actions',       delay: 1.0  },
]

export function AIProcessingBanner({ className = '' }) {
  return (
    <motion.svg
      viewBox="0 0 800 160"
      className={`w-full ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <defs>
        <filter id="chip-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="chip-glow-sm" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="chip-bg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(59,130,246,0.25)" />
          <stop offset="100%" stopColor="rgba(59,130,246,0.05)" />
        </radialGradient>
        <linearGradient id="line-in" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(59,130,246,0)" />
          <stop offset="100%" stopColor="rgba(59,130,246,0.5)" />
        </linearGradient>
        <linearGradient id="line-out" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(59,130,246,0.5)" />
          <stop offset="100%" stopColor="rgba(59,130,246,0)" />
        </linearGradient>
      </defs>

      {/* ── Input streams (left side) ── */}
      {DATA_IN.map((d, i) => (
        <g key={`in-${i}`}>
          {/* Static line */}
          <line x1="20" y1={d.y} x2={CHIP_CX - 48} y2={CHIP_CY}
            stroke="url(#line-in)" strokeWidth="1" />
          {/* Label */}
          <text x="18" y={d.y - 5} fill={SLATE} fontSize="9" fontFamily="monospace" textAnchor="start">
            {d.label}
          </text>
          {/* Source node */}
          <circle cx="20" cy={d.y} r="4" fill={P} opacity="0.7" filter="url(#chip-glow-sm)">
            <animate attributeName="opacity" values="0.5;1;0.5"
              dur={`${2 + i * 0.3}s`} repeatCount="indefinite" />
          </circle>
          {/* Traveling data packet */}
          <circle r="3.5" fill={P} filter="url(#chip-glow-sm)">
            <animate attributeName="cx"
              values={`20;${CHIP_CX - 48}`}
              dur="1.6s" begin={`${d.delay}s`} repeatCount="indefinite" calcMode="linear" />
            <animate attributeName="cy"
              values={`${d.y};${CHIP_CY}`}
              dur="1.6s" begin={`${d.delay}s`} repeatCount="indefinite" calcMode="linear" />
            <animate attributeName="opacity"
              values="0;1;1;0" keyTimes="0;0.1;0.9;1"
              dur="1.6s" begin={`${d.delay}s`} repeatCount="indefinite" />
          </circle>
        </g>
      ))}

      {/* ── Output streams (right side) ── */}
      {DATA_OUT.map((d, i) => (
        <g key={`out-${i}`}>
          <line x1={CHIP_CX + 48} y1={CHIP_CY} x2="780" y2={d.y}
            stroke="url(#line-out)" strokeWidth="1" />
          <text x="782" y={d.y - 5} fill={SLATE} fontSize="9" fontFamily="monospace" textAnchor="start">
            {d.label}
          </text>
          <circle cx="780" cy={d.y} r="4" fill={P} opacity="0.7" filter="url(#chip-glow-sm)">
            <animate attributeName="opacity" values="0.5;1;0.5"
              dur={`${2.2 + i * 0.3}s`} repeatCount="indefinite" />
          </circle>
          {/* Traveling packet */}
          <circle r="3.5" fill="rgba(147,197,253,0.9)" filter="url(#chip-glow-sm)">
            <animate attributeName="cx"
              values={`${CHIP_CX + 48};780`}
              dur="1.6s" begin={`${d.delay + 0.8}s`} repeatCount="indefinite" calcMode="linear" />
            <animate attributeName="cy"
              values={`${CHIP_CY};${d.y}`}
              dur="1.6s" begin={`${d.delay + 0.8}s`} repeatCount="indefinite" calcMode="linear" />
            <animate attributeName="opacity"
              values="0;1;1;0" keyTimes="0;0.1;0.9;1"
              dur="1.6s" begin={`${d.delay + 0.8}s`} repeatCount="indefinite" />
          </circle>
        </g>
      ))}

      {/* ── Central AI Chip ── */}
      {/* Outer glow */}
      <circle cx={CHIP_CX} cy={CHIP_CY} r="56"
        fill="url(#chip-bg)" filter="url(#chip-glow)">
        <animate attributeName="r" values="54;60;54" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.7;1;0.7" dur="3s" repeatCount="indefinite" />
      </circle>
      {/* Chip body — hexagon approximated as circle with stroke */}
      <circle cx={CHIP_CX} cy={CHIP_CY} r="44"
        fill="rgba(15,23,42,0.85)" stroke={P} strokeWidth="1.5" />
      {/* Inner ring */}
      <circle cx={CHIP_CX} cy={CHIP_CY} r="34"
        fill="none" stroke={P40} strokeWidth="1" strokeDasharray="4 3">
        <animateTransform attributeName="transform" type="rotate"
          from={`0 ${CHIP_CX} ${CHIP_CY}`} to={`360 ${CHIP_CX} ${CHIP_CY}`}
          dur="12s" repeatCount="indefinite" />
      </circle>
      {/* Core circuit nodes on chip */}
      {[0,60,120,180,240,300].map((angle, i) => {
        const rad = (angle * Math.PI) / 180
        const x = CHIP_CX + 26 * Math.cos(rad)
        const y = CHIP_CY + 26 * Math.sin(rad)
        return (
          <circle key={i} cx={x} cy={y} r="3"
            fill={P} filter="url(#chip-glow-sm)">
            <animate attributeName="opacity"
              values="0.4;1;0.4"
              dur={`${1.5 + i * 0.25}s`}
              repeatCount="indefinite" />
          </circle>
        )
      })}
      {/* Center brain icon — simplified */}
      <text x={CHIP_CX} y={CHIP_CY + 5}
        textAnchor="middle" fontSize="22"
        fill={P} filter="url(#chip-glow)" fontFamily="monospace">
        AI
      </text>
      {/* Chip label */}
      <text x={CHIP_CX} y={CHIP_CY + 60}
        textAnchor="middle" fill={SLATE} fontSize="9" fontFamily="monospace" letterSpacing="2">
        AI LABS ENGINE
      </text>
    </motion.svg>
  )
}

/* ── Floating Nodes Background ───────────────────────────
   Used in: Hero, Problem, or any section as a subtle overlay
──────────────────────────────────────────────────────── */
const BG_NODES = [
  { cx: 8,   cy: 15  }, { cx: 25,  cy: 72  }, { cx: 15,  cy: 45  },
  { cx: 42,  cy: 28  }, { cx: 60,  cy: 62  }, { cx: 35,  cy: 88  },
  { cx: 72,  cy: 18  }, { cx: 85,  cy: 50  }, { cx: 90,  cy: 80  },
  { cx: 55,  cy: 40  }, { cx: 78,  cy: 35  }, { cx: 20,  cy: 92  },
]
const BG_EDGES = [
  [0,2],[2,1],[1,5],[5,11],[2,4],[4,9],[9,7],[7,10],[10,8],[4,6],[6,7],[3,9],[3,6],
]

export function AINodeBackground({ className = '' }) {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      fill="none"
    >
      {BG_EDGES.map(([a, b], i) => (
        <line key={i}
          x1={BG_NODES[a].cx} y1={BG_NODES[a].cy}
          x2={BG_NODES[b].cx} y2={BG_NODES[b].cy}
          stroke="rgba(59,130,246,0.12)" strokeWidth="0.3" />
      ))}
      {BG_NODES.map((n, i) => (
        <circle key={i} cx={n.cx} cy={n.cy} r="0.8"
          fill="rgba(59,130,246,0.35)">
          <animate attributeName="opacity"
            values="0.2;0.7;0.2"
            dur={`${3 + i * 0.4}s`}
            repeatCount="indefinite" />
        </circle>
      ))}
    </svg>
  )
}
