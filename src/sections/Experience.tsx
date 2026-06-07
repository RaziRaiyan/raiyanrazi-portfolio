import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Briefcase, MapPin, ChevronDown } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import SectionHeader from '../components/SectionHeader'
import { experience } from '../data/portfolio'

function ExperienceCard({ item, index }: { item: typeof experience[0]; index: number }) {
  const [expanded, setExpanded] = useState(index === 0)

  return (
    <FadeIn delay={index * 0.1}>
      <div
        className={`relative glass rounded-2xl overflow-hidden transition-all duration-300 hover:border-accent/30 ${
          expanded ? 'border-accent/20' : ''
        }`}
      >
        {/* Timeline dot */}
        <div className="absolute left-0 top-8 w-px h-full bg-gradient-to-b from-accent/40 to-transparent hidden lg:block" />

        <button
          onClick={() => setExpanded(v => !v)}
          className="w-full text-left px-6 py-5 flex items-start justify-between gap-4"
          aria-expanded={expanded}
        >
          <div className="flex items-start gap-4 min-w-0">
            {/* Icon */}
            <div className="shrink-0 w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mt-0.5">
              <Briefcase size={18} className="text-accent" />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1">
                <h3 className="text-lg font-bold tracking-tight">{item.company}</h3>
                <span className="text-xs px-2 py-0.5 rounded-full bg-accent/10 text-accent font-medium">
                  {item.role}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                <span>{item.period}</span>
                <span className="flex items-center gap-1">
                  <MapPin size={12} />
                  {item.location}
                </span>
              </div>
            </div>
          </div>

          <motion.div
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.25 }}
            className="shrink-0 mt-1"
          >
            <ChevronDown size={18} className="text-muted" />
          </motion.div>
        </button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="px-6 pb-6">
                <ul className="space-y-3 mb-5" role="list">
                  {item.highlights.map((h, i) => (
                    <li key={i} className="flex gap-3 text-sm text-muted leading-relaxed">
                      <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-accent/60 mt-2" />
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {item.stack.map(tech => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-medium tint text-muted border border-subtle hover:border-accent/30 hover:text-accent transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </FadeIn>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeader
          eyebrow="Experience"
          title="Where I've Worked"
          subtitle="Reverse-chronological. Click a card to expand."
        />
        <div className="space-y-4">
          {experience.map((item, i) => (
            <ExperienceCard key={item.company} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
