import FadeIn from './FadeIn'

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  subtitle?: string
}

export default function SectionHeader({ eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-12 sm:mb-16">
      <FadeIn>
        {eyebrow && (
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-2">{eyebrow}</p>
        )}
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">{title}</h2>
        {subtitle && (
          <p className="mt-3 text-muted max-w-2xl leading-relaxed">{subtitle}</p>
        )}
        <div className="mt-4 h-px w-16 bg-accent/50 rounded-full" />
      </FadeIn>
    </div>
  )
}
