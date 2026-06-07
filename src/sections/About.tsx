import FadeIn from '../components/FadeIn'
import SectionHeader from '../components/SectionHeader'

const stats = [
  { value: '5+', label: 'Years experience' },
  { value: '600+', label: 'LeetCode problems' },
  { value: '10K+', label: 'Customer migrations' },
  { value: '600K', label: 'Intract Rewind users' },
]

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader eyebrow="About" title="Who I Am" />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Text */}
          <div className="space-y-5">
            <FadeIn delay={0.1}>
              <p className="text-base sm:text-lg leading-relaxed text-muted">
                I'm a <span className="text-[rgb(var(--color-text))] font-medium">Senior Fullstack Engineer</span> with
                5+ years building products people rely on. My work spans the full stack — from React UIs optimized for
                Core Web Vitals to distributed backend systems that handle thousands of concurrent tenants on AWS.
              </p>
            </FadeIn>
            <FadeIn delay={0.15}>
              <p className="text-base sm:text-lg leading-relaxed text-muted">
                I care deeply about <span className="text-[rgb(var(--color-text))] font-medium">correctness and ownership</span>.
                When I joined Richpanel as a founding engineer, I wore every hat — product, architecture, and ops. That
                experience gave me a bias for first-principles thinking and shipping things that actually work under load.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-base sm:text-lg leading-relaxed text-muted">
                Lately I've been deep in <span className="text-[rgb(var(--color-text))] font-medium">distributed systems</span>:
                transactional outbox patterns, change-stream relays, idempotent Lambda consumers, and multi-tenant task
                schedulers. Off the backend, I obsess over web performance — cutting LCP in half and watching
                Lighthouse scores climb is genuinely satisfying.
              </p>
            </FadeIn>
          </div>

          {/* Stats grid */}
          <FadeIn delay={0.25} direction="right">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass rounded-xl p-6 hover:border-accent/30 transition-all group"
                >
                  <p className="text-3xl font-extrabold gradient-text mb-1 group-hover:scale-105 transition-transform origin-left">
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
