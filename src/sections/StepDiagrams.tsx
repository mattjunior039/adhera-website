import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { BellRinging, CheckCircle, LockKey, Warning } from '@phosphor-icons/react'

// Illustrative diagrams for the six "How it works" steps. The carousel geometry follows the CAD:
// 30 index positions at 12 degrees (28 compartments + a 2-position HOME sector), the drop aperture at
// the front (bottom of the top view), and the fill window one step clockwise of it.

const CX = 166
const CY = 148
const R_IN = 42
const R_OUT = 100
const EASE = [0.22, 1, 0.36, 1] as const

const rad = (deg: number) => (deg * Math.PI) / 180
const pt = (deg: number, r: number) => [CX + r * Math.cos(rad(deg)), CY - r * Math.sin(rad(deg))] as const

function sectorPath(centerDeg: number, half = 5.4, rIn = R_IN + 3, rOut = R_OUT - 3) {
  const [x1, y1] = pt(centerDeg + half, rOut)
  const [x2, y2] = pt(centerDeg - half, rOut)
  const [x3, y3] = pt(centerDeg - half, rIn)
  const [x4, y4] = pt(centerDeg + half, rIn)
  return `M${x1} ${y1} A${rOut} ${rOut} 0 0 1 ${x2} ${y2} L${x3} ${y3} A${rIn} ${rIn} 0 0 0 ${x4} ${y4} Z`
}

// Base angle of index i with the rotor at a = 0 (CAD theta_of_index).
const indexAngle = (i: number) => 270 - 12 * i

function Pills({ index, count = 2 }: { index: number; count?: number }) {
  const offsets = [
    [72, -2.5],
    [86, 2.5],
    [62, 3],
  ]
  return (
    <>
      {offsets.slice(0, count).map(([r, d], i) => {
        const [x, y] = pt(indexAngle(index) + d, r)
        return <ellipse key={i} cx={x} cy={y} rx={4.6} ry={2.6} transform={`rotate(${-(indexAngle(index) + d)} ${x} ${y})`} className="dg-pill" />
      })}
    </>
  )
}

type RingProps = { rotorAt: number; filled: (i: number) => boolean; animate?: boolean; children?: React.ReactNode; highlight?: number | null }

function Ring({ rotorAt, filled, animate = false, children, highlight = null }: RingProps) {
  const reduced = useReducedMotion()
  return (
    <motion.g
      initial={false}
      animate={{ rotate: -12 * rotorAt }}
      transition={{ duration: animate && !reduced ? 0.9 : 0, ease: EASE }}
    >
      <circle cx={CX} cy={CY} r={R_OUT + 4} className="dg-tray" />
      {Array.from({ length: 30 }, (_, i) => {
        const home = i === 0 || i === 29
        return <path key={i} d={sectorPath(indexAngle(i))} className={home ? 'dg-home' : highlight === i ? 'dg-cell dg-cell-hot' : 'dg-cell'} />
      })}
      {/* HOME sector spans indices 29 and 0 */}
      <path d={sectorPath(indexAngle(0) + 6, 11.4)} className="dg-home" />
      {Array.from({ length: 28 }, (_, k) => k + 1).map((i) => (filled(i) ? <Pills key={i} index={i} count={i % 3 === 0 ? 2 : 1} /> : null))}
      <circle cx={CX} cy={CY} r={R_IN - 2} className="dg-hub" />
      {children}
    </motion.g>
  )
}

function Aperture({ label = true }: { label?: boolean }) {
  const [x, y] = pt(270, R_OUT + 14)
  return (
    <g>
      <path d={sectorPath(270, 5.4, R_IN + 3, R_OUT - 3)} className="dg-aperture" />
      {label && (
        <text x={x} y={y + 6} className="dg-label" textAnchor="middle">
          CHUTE
        </text>
      )}
    </g>
  )
}

function FillStep() {
  const reduced = useReducedMotion()
  const [count, setCount] = useState(reduced ? 6 : 0)
  useEffect(() => {
    if (reduced) return
    const id = window.setInterval(() => setCount((c) => (c >= 8 ? 0 : c + 1)), 750)
    return () => window.clearInterval(id)
  }, [reduced])
  const k = Math.min(count + 1, 8) // compartment under the window
  const [wx, wy] = pt(282, R_OUT + 16)
  return (
    <svg viewBox="0 0 400 290" className="dg-svg" aria-hidden="true">
      <Ring rotorAt={k + 1} filled={(i) => i < k} animate highlight={k} />
      <path d={sectorPath(282, 6.6, R_IN, R_OUT)} className="dg-window" />
      <text x={wx + 6} y={wy + 4} className="dg-label dg-label-accent">
        FILL WINDOW
      </text>
      <g className="dg-chip" transform="translate(282 112)">
        <rect width="112" height="40" rx="20" />
        <circle cx="20" cy="20" r="5" className="dg-chip-dot" />
        <text x="34" y="17" className="dg-chip-title">
          Cassette docked
        </text>
        <text x="34" y="30" className="dg-chip-sub">
          NFC match
        </text>
      </g>
      <text x="16" y="22" className="dg-mono">
        COMPARTMENT {String(k).padStart(2, '0')} / 28
      </text>
    </svg>
  )
}

function AlertStep() {
  return (
    <svg viewBox="0 0 400 290" className="dg-svg" aria-hidden="true">
      <circle cx={CX} cy={CY} r={R_OUT + 18} className="dg-halo" />
      <Ring rotorAt={4} filled={(i) => i >= 5} highlight={5} />
      <Aperture />
      <g className="dg-screen">
        <rect x={CX - 36} y={CY - 22} width="72" height="44" rx="8" />
        <text x={CX} y={CY - 2} textAnchor="middle" className="dg-screen-time">
          8:00
        </text>
        <text x={CX} y={CY + 12} textAnchor="middle" className="dg-screen-sub">
          MORNING DOSE
        </text>
      </g>
      <g className="dg-sound" transform="translate(316 148)">
        <path d="M0 -14 A18 18 0 0 1 0 14" />
        <path d="M8 -24 A30 30 0 0 1 8 24" />
        <path d="M16 -34 A42 42 0 0 1 16 34" />
      </g>
      <text x="16" y="22" className="dg-mono">
        STAGED ONE STEP BEFORE THE CHUTE
      </text>
    </svg>
  )
}

function PressStep() {
  const reduced = useReducedMotion()
  const [pressed, setPressed] = useState(reduced)
  useEffect(() => {
    if (reduced) return
    let on = false
    const id = window.setInterval(() => {
      on = !on
      setPressed(on)
    }, 1800)
    const first = window.setTimeout(() => setPressed(true), 500)
    return () => {
      window.clearInterval(id)
      window.clearTimeout(first)
    }
  }, [reduced])
  return (
    <svg viewBox="0 0 400 290" className="dg-svg" aria-hidden="true">
      <Ring rotorAt={pressed ? 5 : 4} filled={(i) => (pressed ? i > 5 : i >= 5)} animate highlight={5} />
      <Aperture />
      <g transform="translate(336 196)">
        <circle r="30" className="dg-button-ring" />
        <motion.circle r="22" className="dg-button" animate={{ scale: pressed ? 0.86 : 1 }} transition={{ duration: 0.18 }} />
        <text y="52" textAnchor="middle" className="dg-label dg-label-accent">
          PRESS
        </text>
      </g>
      <text x="16" y="22" className="dg-mono">
        {pressed ? 'FINAL 12° STEP · DOSE RELEASED' : 'WAITING FOR A PRESS'}
      </text>
    </svg>
  )
}

function SenseStep() {
  const reduced = useReducedMotion()
  const beams = [118, 134, 150]
  return (
    <svg viewBox="0 0 400 290" className="dg-svg" aria-hidden="true">
      <path d="M130 40 L270 40 L214 104 L214 170 L186 170 L186 104 Z" className="dg-funnel" />
      {beams.map((y) => (
        <g key={y}>
          <circle cx="170" cy={y} r="4" className="dg-emitter" />
          <circle cx="230" cy={y} r="4" className="dg-emitter" />
          <line x1="176" y1={y} x2="224" y2={y} className="dg-beam" />
        </g>
      ))}
      <motion.ellipse
        cx="200"
        rx="5"
        ry="9"
        className="dg-pill"
        initial={false}
        animate={reduced ? { cy: 134 } : { cy: [52, 92, 134, 176, 214], opacity: [0, 1, 1, 1, 0] }}
        transition={reduced ? { duration: 0 } : { duration: 2.2, repeat: Infinity, repeatDelay: 0.8, ease: 'easeIn' }}
      />
      <path d="M160 206 L240 206 L232 262 L168 262 Z" className="dg-cup" />
      <text x="248" y="122" className="dg-label">
        3 IR BEAMS
      </text>
      <text x="248" y="240" className="dg-label">
        CUP
      </text>
      <g className="dg-chip" transform="translate(252 150)">
        <rect width="128" height="40" rx="20" />
        <circle cx="20" cy="20" r="5" className="dg-chip-dot" />
        <text x="34" y="17" className="dg-chip-title">
          Passage detected
        </text>
        <text x="34" y="30" className="dg-chip-sub">
          not identity or intake
        </text>
      </g>
      <text x="16" y="22" className="dg-mono">
        SECTION THROUGH THE CHUTE
      </text>
    </svg>
  )
}

function ProtectStep() {
  return (
    <svg viewBox="0 0 400 290" className="dg-svg" aria-hidden="true">
      <path d="M176 36 L224 36 L214 92 L186 92 Z" className="dg-funnel" />
      <circle cx="200" cy="112" r="5" className="dg-pivot" />
      <line x1="200" y1="112" x2="236" y2="138" className="dg-flap" />
      <path d="M200 96 L132 176" className="dg-path-muted" />
      <path d="M200 100 L270 176" className="dg-path" />
      <path d="M96 182 L168 182 L160 250 L104 250 Z" className="dg-cup" />
      <rect x="232" y="182" width="96" height="70" rx="6" className="dg-bin" />
      <g transform="translate(266 202)" className="dg-lock">
        <rect x="0" y="12" width="28" height="22" rx="4" />
        <path d="M6 12 V6 A8 8 0 0 1 22 6 V12" />
      </g>
      <text x="132" y="272" textAnchor="middle" className="dg-label">
        CUP
      </text>
      <text x="280" y="272" textAnchor="middle" className="dg-label dg-label-accent">
        LOCKED BIN
      </text>
      <text x="16" y="22" className="dg-mono">
        WINDOW CLOSED · DOSE DIVERTED
      </text>
    </svg>
  )
}

function ReportStep() {
  const items = [
    { icon: CheckCircle, title: 'Morning dose released', meta: '8:04 AM · passage detected', tone: 'ok' },
    { icon: Warning, title: 'Evening dose missed', meta: 'Moved to the locked bin', tone: 'warn' },
    { icon: BellRinging, title: 'Battery at 20%', meta: 'Charge today', tone: 'muted' },
  ]
  return (
    <div className="dg-phone" aria-hidden="true">
      <div className="dg-phone-bar">
        <span>Caregiver app</span>
        <LockKey size={12} />
      </div>
      {items.map(({ icon: Glyph, title, meta, tone }, i) => (
        <motion.div
          key={title}
          className={`dg-notice dg-notice-${tone}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.1 + i * 0.12, ease: EASE }}
        >
          <Glyph size={18} weight="regular" />
          <div>
            <strong>{title}</strong>
            <span>{meta}</span>
          </div>
        </motion.div>
      ))}
      <div className="dg-chain">
        <span />
        <span />
        <span />
        <em>hash-chained log</em>
      </div>
    </div>
  )
}

export function StepDiagram({ step }: { step: string }) {
  switch (step) {
    case 'fill':
      return <FillStep />
    case 'alert':
      return <AlertStep />
    case 'press':
      return <PressStep />
    case 'sense':
      return <SenseStep />
    case 'protect':
      return <ProtectStep />
    default:
      return <ReportStep />
  }
}
