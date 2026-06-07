import { GraduationCap, MapPin, Calendar } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import SectionHeader from '../components/SectionHeader'
import { education } from '../data/portfolio'

export default function Education() {
  return (
    <section id="education" className="py-24 sm:py-32 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeader eyebrow="Education" title="Academic Background" />

        <FadeIn>
          <div className="glass rounded-2xl p-8 hover:border-accent/30 transition-all max-w-2xl">
            <div className="flex items-start gap-5">
              <div className="shrink-0 w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <GraduationCap size={22} className="text-accent" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">{education.institution}</h3>
                <p className="text-accent font-semibold mb-3">{education.degree}</p>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={13} />
                    {education.period}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin size={13} />
                    {education.location}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-semibold">
                    CGPA {education.cgpa}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
