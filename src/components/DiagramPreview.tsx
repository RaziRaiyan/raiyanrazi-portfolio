import { useState } from 'react'
import { ExternalLink, Maximize2, ImageOff } from 'lucide-react'
import type { DiagramPreview as DiagramPreviewData } from '../data/portfolio'

export default function DiagramPreview({ diagram }: { diagram: DiagramPreviewData }) {
  const [errored, setErrored] = useState(false)

  return (
    <a
      href={diagram.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-xl border border-subtle bg-elevated overflow-hidden transition-all hover:border-accent/40 hover:shadow-lg hover:shadow-black/5 focus-visible:border-accent/40"
      aria-label={`Open "${diagram.title}" in Excalidraw (opens in a new tab)`}
    >
      {/* Image */}
      <div className="relative aspect-[16/9] overflow-hidden bg-elevated">
        {errored ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-muted">
            <ImageOff size={22} />
            <span className="text-xs">Preview unavailable — open the board</span>
          </div>
        ) : (
          <img
            src={diagram.image}
            alt={`${diagram.title} architecture whiteboard`}
            loading="lazy"
            decoding="async"
            onError={() => setErrored(true)}
            className="h-full w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}

        {/* Hover overlay */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[rgb(var(--color-bg))]/0 opacity-0 transition-opacity duration-300 group-hover:bg-[rgb(var(--color-bg))]/30 group-hover:opacity-100">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg">
            <Maximize2 size={13} />
            Open interactive board
          </span>
        </div>

        {/* Corner badge */}
        <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-md bg-[rgb(var(--color-surface))]/85 px-2 py-1 text-[10px] font-semibold text-muted backdrop-blur">
          Excalidraw
          <ExternalLink size={11} />
        </span>
      </div>

      {/* Caption */}
      <div className="p-4">
        <h5 className="flex items-center gap-1.5 text-sm font-bold text-[rgb(var(--color-text))]">
          {diagram.title}
          <ExternalLink size={13} className="text-muted transition-colors group-hover:text-accent" />
        </h5>
        {diagram.caption && (
          <p className="mt-1.5 text-xs leading-relaxed text-muted">{diagram.caption}</p>
        )}
      </div>
    </a>
  )
}
