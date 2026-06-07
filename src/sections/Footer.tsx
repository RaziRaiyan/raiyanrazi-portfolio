import { Mail, Link as LinkedinIcon, Code2, Phone, ArrowUp } from 'lucide-react'
import { personal } from '../data/portfolio'

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="border-t border-subtle py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-5">
        {/* Branding */}
        <div>
          <p className="font-bold text-base gradient-text">{personal.name}</p>
          <p className="text-sm text-muted mt-0.5">{personal.title}</p>
        </div>

        {/* Links */}
        <div className="flex items-center gap-4">
          <a
            href={`mailto:${personal.email}`}
            aria-label="Email"
            className="p-2 rounded-md glass text-muted hover:text-accent transition-colors"
          >
            <Mail size={18} />
          </a>
          <a
            href={`tel:${personal.phone}`}
            aria-label="Phone"
            className="p-2 rounded-md glass text-muted hover:text-accent transition-colors"
          >
            <Phone size={18} />
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-md glass text-muted hover:text-accent transition-colors"
          >
            <LinkedinIcon size={18} />
          </a>
          <a
            href={personal.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
            className="p-2 rounded-md glass text-muted hover:text-accent transition-colors"
          >
            <Code2 size={18} />
          </a>
        </div>

        {/* Back to top */}
        <button
          onClick={scrollTop}
          aria-label="Back to top"
          className="p-2 rounded-md glass text-muted hover:text-accent transition-colors"
        >
          <ArrowUp size={18} />
        </button>
      </div>

      <p className="text-center text-xs text-muted/40 mt-6">
        Built with React + Vite + Tailwind CSS + Framer Motion
      </p>
    </footer>
  )
}
