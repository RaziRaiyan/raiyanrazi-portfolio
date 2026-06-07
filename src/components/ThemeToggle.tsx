import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon, Monitor, Palette } from 'lucide-react'
import { useTheme, type ThemePreference } from '../hooks/useTheme'

const OPTIONS: { value: ThemePreference; label: string; Icon: typeof Sun }[] = [
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark', Icon: Moon },
  { value: 'system', label: 'System', Icon: Monitor },
]

export default function ThemeToggle() {
  const { preference, resolved, setTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  // Close on outside click or Escape.
  useEffect(() => {
    if (!open) return
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const TriggerIcon = resolved === 'dark' ? Moon : Sun

  return (
    <div
      ref={ref}
      className="fixed bottom-5 left-5 z-50 flex flex-col-reverse items-start gap-2"
    >
      {/* Trigger button */}
      <motion.button
        type="button"
        onClick={() => setOpen(v => !v)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        aria-label="Theme selector"
        aria-haspopup="menu"
        aria-expanded={open}
        className="glass relative grid h-12 w-12 place-items-center rounded-full shadow-lg shadow-black/10 text-accent transition-colors hover:border-accent/40"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? 'palette' : resolved}
            initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.2 }}
            className="absolute"
          >
            {open ? <Palette size={20} /> : <TriggerIcon size={20} />}
          </motion.span>
        </AnimatePresence>
      </motion.button>

      {/* Popover menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label="Select theme"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="glass w-40 origin-bottom-left rounded-2xl p-1.5 shadow-xl shadow-black/10"
          >
            <p className="px-2.5 pb-1 pt-1.5 text-[10px] font-semibold uppercase tracking-widest text-muted">
              Theme
            </p>
            {OPTIONS.map(({ value, label, Icon }) => {
              const active = preference === value
              return (
                <button
                  key={value}
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => {
                    setTheme(value)
                    setOpen(false)
                  }}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-accent/10 text-accent'
                      : 'text-muted hover-tint hover:text-[rgb(var(--color-text))]'
                  }`}
                >
                  <Icon size={16} />
                  {label}
                  {active && (
                    <motion.span
                      layoutId="theme-active-dot"
                      className="ml-auto h-1.5 w-1.5 rounded-full bg-accent"
                    />
                  )}
                </button>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
