import { lazy, Suspense, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowsClockwise, BatteryCharging, Disc, Funnel, Gear, HandTap, LockKey, type Icon } from '@phosphor-icons/react'
import { Reveal } from '../components/Reveal'
import { Shell } from '../components/Shell'
import type { ExplorerView } from '../three/ExplorerScene'
import { inside } from '../content'

const PART_ICONS: Record<string, Icon> = {
  cassette: Disc,
  knob: ArrowsClockwise,
  drive: Gear,
  chute: Funnel,
  console: HandTap,
  electronics: BatteryCharging,
  bin: LockKey,
}

const ExplorerScene = lazy(() => import('../three/ExplorerScene').then((m) => ({ default: m.ExplorerScene })))

const VIEWS: { id: ExplorerView; label: string }[] = [
  { id: 'assembled', label: 'Assembled' },
  { id: 'exploded', label: 'Exploded' },
  { id: 'travel', label: 'Travel' },
]

export function Explorer() {
  const [active, setActive] = useState('cassette')
  const [view, setView] = useState<ExplorerView>('exploded')

  return (
    <section id="inside" className="home-section" aria-labelledby="inside-heading">
      <div className="home-container">
        <Reveal>
          <h2 id="inside-heading" className="section-heading">
            {inside.heading}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="section-intro">{inside.sub}</p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="min-w-0 lg:col-span-8">
            <Shell innerClassName="bg-paper-2">
              <div className="relative h-[520px] lg:h-[680px]">
                <Suspense fallback={null}>
                  <ExplorerScene active={active} view={view} />
                </Suspense>
                <div className="explode-toggle" role="group" aria-label="View">
                  {VIEWS.map((option) => (
                    <button key={option.id} type="button" aria-pressed={view === option.id} onClick={() => setView(option.id)}>
                      {option.label}
                    </button>
                  ))}
                </div>
                <span className="scene-caption">From the engineering CAD</span>
              </div>
            </Shell>
          </Reveal>

          <div className="min-w-0 lg:col-span-4">
            <div className="flex flex-col">
              {inside.parts.map((part) => {
                const Glyph = PART_ICONS[part.id]
                const isActive = active === part.id
                return (
                  <div key={part.id} className="border-t border-line">
                    <button
                      type="button"
                      aria-expanded={isActive}
                      onClick={() => setActive(part.id)}
                      className="flex w-full cursor-pointer items-center gap-4 py-4 text-left"
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                          isActive ? 'bg-ink text-paper' : 'bg-accent-soft text-accent'
                        }`}
                      >
                        <Glyph size={20} weight="light" />
                      </span>
                      <span className={`text-base font-medium transition-colors duration-300 ${isActive ? 'text-ink' : 'text-ink-2'}`}>{part.title}</span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          key="body"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-[46ch] pb-5 pl-14 text-[15px] leading-relaxed text-muted">{part.body}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
              <div className="border-t border-line" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
