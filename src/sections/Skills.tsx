import { useState } from 'react'
import { motion } from 'framer-motion'
import FadeIn from '../components/FadeIn'
import SectionHeader from '../components/SectionHeader'
import { skillCategories } from '../data/portfolio'

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const displayed = activeCategory
    ? skillCategories.filter(c => c.label === activeCategory)
    : skillCategories

  return (
    <section id="skills" className="py-24 sm:py-32 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader eyebrow="Skills" title="Tech I Work With" />

        {/* Category filter */}
        <FadeIn>
          <div className="flex flex-wrap gap-2 mb-10">
            <button
              onClick={() => setActiveCategory(null)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeCategory === null
                  ? 'bg-accent text-white shadow-lg shadow-accent/20'
                  : 'glass text-muted hover:text-[rgb(var(--color-text))] hover:border-accent/30'
              }`}
            >
              All
            </button>
            {skillCategories.map(cat => (
              <button
                key={cat.label}
                onClick={() => setActiveCategory(cat.label === activeCategory ? null : cat.label)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  activeCategory === cat.label
                    ? 'bg-accent text-white shadow-lg shadow-accent/20'
                    : 'glass text-muted hover:text-[rgb(var(--color-text))] hover:border-accent/30'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Skill groups */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayed.map((cat, i) => (
            <FadeIn key={cat.label} delay={i * 0.08}>
              <div className="glass rounded-2xl p-6 hover:border-accent/30 transition-all h-full">
                <h3 className="text-sm font-semibold text-accent uppercase tracking-widest mb-4">
                  {cat.label}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, j) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: j * 0.04 }}
                      className="px-2.5 py-1 rounded-md text-xs font-medium tint border border-subtle text-muted hover:text-[rgb(var(--color-text))] hover:border-accent/30 hover:bg-accent/5 transition-all cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
