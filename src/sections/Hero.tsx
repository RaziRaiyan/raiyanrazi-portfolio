import { motion } from 'framer-motion'
import { Mail, Link as LinkedinIcon, Code2, Download, ArrowDown, Phone } from 'lucide-react'
import { personal } from '../data/portfolio'

// Animated grid background
function GridBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(rgb(var(--color-accent-soft) / 0.35) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--color-accent-soft) / 0.35) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 35%, transparent 75%)',
        }}
      />
      {/* Warm gradient orbs (Claude clay / amber) */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl"
        style={{ background: 'rgb(var(--color-accent-soft) / 0.14)' }}
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 14, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl"
        style={{ background: 'rgb(224 164 88 / 0.12)' }}
        animate={{ x: [0, -25, 0], y: [0, 25, 0] }}
        transition={{ repeat: Infinity, duration: 18, ease: 'easeInOut' }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl" style={{ background: 'rgb(var(--color-accent) / 0.06)' }} />
    </div>
  )
}

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
}
const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 text-center"
    >
      <GridBackground />

      <motion.div
        className="relative z-10 max-w-4xl mx-auto"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={item} className="inline-flex items-center gap-2 mb-6">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-accent/10 text-accent border border-accent/20 tracking-wide">
            Available for new opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={item}
          className="text-5xl sm:text-7xl font-extrabold tracking-tight mb-4 leading-[1.05]"
        >
          {personal.name.split(' ')[0]}{' '}
          <span className="gradient-text">{personal.name.split(' ')[1]}</span>
        </motion.h1>

        {/* Title */}
        <motion.p
          variants={item}
          className="text-lg sm:text-xl font-medium text-accent mb-4 tracking-wide"
        >
          {personal.title}
        </motion.p>

        {/* Tagline */}
        <motion.p
          variants={item}
          className="text-base sm:text-lg text-muted max-w-2xl mx-auto leading-relaxed mb-4"
        >
          {personal.tagline}
        </motion.p>

        {/* Intro */}
        <motion.p
          variants={item}
          className="text-sm sm:text-base text-muted/80 max-w-xl mx-auto leading-relaxed mb-10"
        >
          {personal.intro}
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={item}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href={`mailto:${personal.email}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-white text-sm font-semibold hover:bg-accent/90 transition-all hover:scale-[1.03] active:scale-[0.98] shadow-lg shadow-accent/20"
          >
            <Mail size={16} />
            Email me
          </a>

          <a
            href={`tel:${personal.phone}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg glass text-sm font-semibold hover:border-accent/30 transition-all hover:scale-[1.03] active:scale-[0.98]"
          >
            <Phone size={16} className="text-accent" />
            {personal.phone}
          </a>

          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg glass text-sm font-semibold hover:border-accent/30 transition-all hover:scale-[1.03] active:scale-[0.98]"
          >
            <LinkedinIcon size={16} className="text-accent" />
            LinkedIn
          </a>

          <a
            href={personal.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg glass text-sm font-semibold hover:border-accent/30 transition-all hover:scale-[1.03] active:scale-[0.98]"
          >
            <Code2 size={16} className="text-accent" />
            LeetCode
            <span className="text-xs text-muted">{personal.leetcodeStats}</span>
          </a>

          <a
            href={personal.resumeUrl}
            download
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg glass text-sm font-semibold hover:border-accent/30 transition-all hover:scale-[1.03] active:scale-[0.98]"
          >
            <Download size={16} className="text-accent" />
            Resume
          </a>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          variants={item}
          className="mt-20 flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          >
            <ArrowDown size={20} className="text-muted/40" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
