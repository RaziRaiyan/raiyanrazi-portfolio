import FadeIn from '../components/FadeIn'
import SectionHeader from '../components/SectionHeader'
import DiagramPreview from '../components/DiagramPreview'
import { deepDives } from '../data/portfolio'

export default function DeepDives() {
  return (
    <section id="deep-dives" className="py-24 sm:py-32 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          eyebrow="Distributed Systems"
          title="Learning in Public"
          subtitle="Beyond shipping features, I love taking distributed systems apart to understand how they really work. These are interactive whiteboards I build to reason through the internals — click any board to explore it live."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {deepDives.map((d, i) => (
            <FadeIn key={d.href} delay={i * 0.1}>
              <DiagramPreview diagram={d} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
