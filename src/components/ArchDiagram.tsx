import type { SystemDesignCase } from '../data/portfolio'

const NODE_COLORS: Record<string, string> = {
  trigger: 'bg-violet-500/15 border-violet-500/40 text-violet-700 dark:text-violet-300',
  queue: 'bg-amber-500/15 border-amber-500/40 text-amber-700 dark:text-amber-300',
  compute: 'bg-indigo-500/15 border-indigo-500/40 text-indigo-700 dark:text-indigo-300',
  store: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300',
  ui: 'bg-sky-500/15 border-sky-500/40 text-sky-700 dark:text-sky-300',
}

const TYPE_LABELS: Record<string, string> = {
  trigger: 'Trigger',
  queue: 'Queue',
  compute: 'Compute',
  store: 'Storage',
  ui: 'UI / API',
}

interface ArchDiagramProps {
  nodes: SystemDesignCase['nodes']
  edges: SystemDesignCase['edges']
}

export default function ArchDiagram({ nodes, edges }: ArchDiagramProps) {
  return (
    <div className="mt-4 p-4 rounded-xl tint border border-subtle">
      <p className="text-[10px] uppercase tracking-widest text-muted mb-3 font-semibold">Architecture</p>

      {/* Legend */}
      <div className="flex flex-wrap gap-2 mb-4">
        {Object.entries(TYPE_LABELS).map(([key, label]) => (
          <span key={key} className={`px-2 py-0.5 rounded text-[10px] font-medium border ${NODE_COLORS[key]}`}>
            {label}
          </span>
        ))}
      </div>

      {/* Nodes as a flow */}
      <div className="flex flex-wrap gap-2 items-center">
        {nodes.map((node, i) => {
          const edgeFrom = edges.find(e => e.from === node.id)
          return (
            <div key={node.id} className="flex items-center gap-2">
              <div
                className={`px-3 py-2 rounded-lg border text-[11px] font-medium whitespace-pre-line text-center leading-tight ${NODE_COLORS[node.type]}`}
              >
                {node.label}
              </div>
              {edgeFrom && i < nodes.length - 1 && (
                <div className="flex flex-col items-center">
                  <span className="text-[9px] text-muted/60 mb-0.5">{edgeFrom.label ?? ''}</span>
                  <span className="text-muted/40 text-sm">→</span>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
