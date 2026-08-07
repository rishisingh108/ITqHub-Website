// Deterministic color palette so the same name always gets the same color
const PALETTE = [
  { bg: '#eef2ff', fg: '#4f46e5' },
  { bg: '#ecfdf5', fg: '#10b981' },
  { bg: '#fffbeb', fg: '#f59e0b' },
  { bg: '#fef2f2', fg: '#ef4444' },
  { bg: '#f5f3ff', fg: '#8b5cf6' },
  { bg: '#eff6ff', fg: '#3b82f6' },
]

function colorFor(name) {
  let hash = 0
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash)
  return PALETTE[Math.abs(hash) % PALETTE.length]
}

function initialsFor(name) {
  const parts = name.trim().split(/\s+/)
  return ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase()
}

/**
 * Initials avatar — used instead of stock/real photos across the site.
 * size in px, controls diameter + font-size proportionally.
 */
export default function Avatar({ name, size = 44, ring = false, className = '' }) {
  const { bg, fg } = colorFor(name)
  return (
    <div
      className={className}
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: bg,
        color: fg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 700,
        fontSize: size * 0.38,
        fontFamily: 'var(--font-display)',
        flexShrink: 0,
        border: ring ? '2px solid rgba(255,255,255,.4)' : 'none',
      }}
    >
      {initialsFor(name)}
    </div>
  )
}
