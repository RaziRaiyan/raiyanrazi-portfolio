import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Building2 } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import SectionHeader from '../components/SectionHeader'
import ArchDiagram from '../components/ArchDiagram'
import { systemDesignCases } from '../data/portfolio'

function CaseCard({ c, index }: { c: typeof systemDesignCases[0]; index: number }) {
  const [open, setOpen] = useState(false)

  return (
    <FadeIn delay={index * 0.1}>
      <div className="glass rounded-2xl overflow-hidden hover:border-accent/30 transition-all">
        <button
          className="w-full text-left px-6 py-5 flex items-start justify-between gap-4"
          onClick={() => setOpen(v => !v)}
          aria-expanded={open}
        >
          <div className="flex items-start gap-4 min-w-0">
            <div className="shrink-0 w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mt-0.5">
              <Building2 size={18} className="text-accent" />
            </div>
            <div>
              <p className="text-xs text-accent font-semibold uppercase tracking-widest mb-1">{c.company}</p>
              <h3 className="text-lg font-bold">{c.title}</h3>
            </div>
          </div>
          <motion.div
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.25 }}
            className="shrink-0 mt-1"
          >
            <ChevronDown size={18} className="text-muted" />
          </motion.div>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="px-6 pb-6 space-y-5">
                {/* Three-column info */}
                <div className="grid sm:grid-cols-3 gap-4">
                  {[
                    { label: 'Problem', text: c.problem },
                    { label: 'Approach', text: c.approach },
                    { label: 'Outcome', text: c.outcome },
                  ].map(({ label, text }) => (
                    <div key={label} className="rounded-xl tint border border-subtle p-4">
                      <p className="text-[10px] uppercase tracking-widest text-accent font-semibold mb-2">{label}</p>
                      <p className="text-sm text-muted leading-relaxed">{text}</p>
                    </div>
                  ))}
                </div>

                {/* Tech chips */}
                <div className="flex flex-wrap gap-2">
                  {c.tech.map(t => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-accent/5 border border-accent/20 text-accent/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Architecture diagram */}
                <ArchDiagram nodes={c.nodes} edges={c.edges} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </FadeIn>
  )
}

export default function SystemDesign() {
  return (
    <section id="system-design" className="py-24 sm:py-32 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          eyebrow="System Design"
          title="Architecture Highlights"
          subtitle="Real problems I've solved — problem, approach, outcome, and a lightweight architecture diagram."
        />
        <div className="space-y-4">
          {systemDesignCases.map((c, i) => (
            <CaseCard key={c.id} c={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
