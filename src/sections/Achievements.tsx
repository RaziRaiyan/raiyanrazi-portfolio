import { Trophy, Star, Zap, Award } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import SectionHeader from '../components/SectionHeader'
import { achievements } from '../data/portfolio'
import type { Achievement } from '../data/portfolio'

const ICON_MAP = {
  trophy: Trophy,
  star: Star,
  zap: Zap,
  award: Award,
}

const ICON_COLORS: Record<Achievement['icon'], string> = {
  trophy: 'text-amber-600 dark:text-amber-400 bg-amber-500/10',
  star: 'text-violet-600 dark:text-violet-400 bg-violet-500/10',
  zap: 'text-sky-600 dark:text-sky-400 bg-sky-500/10',
  award: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10',
}

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 sm:py-32 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader eyebrow="Achievements" title="Highlights" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {achievements.map((a, i) => {
            const Icon = ICON_MAP[a.icon]
            return (
              <FadeIn key={a.title} delay={i * 0.1}>
                <div className="glass rounded-2xl p-6 hover:border-accent/30 transition-all group h-full flex flex-col gap-4">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${ICON_COLORS[a.icon]}`}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-base mb-1.5 group-hover:text-accent transition-colors">
                      {a.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">{a.description}</p>
                  </div>
                </div>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
