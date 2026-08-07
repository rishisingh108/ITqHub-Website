/**
 * Infinite left-scrolling logo strip. Pass a flat list of { name, logo, showName }.
 * The list is duplicated internally so the loop is seamless, with enough copies
 * that the track comfortably exceeds any viewport width (avoids visible gaps
 * on large/wide screens when the source list is short).
 * speed: seconds for one full loop (lower = faster).
 */
export default function LogoMarquee({ items, speed = 30, logoHeight = 30, direction = 'left' }) {
  // Aim for at least ~20 rendered items per copy-cycle so wide monitors
  // never run out of content before the loop repeats.
  const copies = Math.max(2, Math.ceil(20 / items.length))
  const track = Array.from({ length: copies }, () => items).flat()
  const distance = `${-100 / copies}%`

  return (
    <div className="marquee-viewport" style={{ overflow: 'hidden', maskImage: 'linear-gradient(90deg, transparent 0%, #000 6%, #000 94%, transparent 100%)' }}>
      <div
        className={`marquee-track${direction === 'right' ? ' reverse' : ''}`}
        style={{ animationDuration: `${speed}s`, gap: '44px', '--marquee-distance': distance }}
      >
        {track.map((c, i) => (
          <div key={`${c.name}-${i}`} className="marquee-item" style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
            flexShrink: 0, height: '60px',
          }}>
            {c.logo ? (
              <img
                src={c.logo}
                alt={c.name}
                className="marquee-logo-img"
                style={{ maxHeight: `${logoHeight}px`, maxWidth: '150px', objectFit: 'contain' }}
                loading="eager"
                decoding="sync"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                  const nameEl = e.currentTarget.closest('.marquee-item').querySelector('.marquee-name')
                  if (nameEl) nameEl.style.display = 'block'
                }}
              />
            ) : null}
            <span className="marquee-name" style={{
              display: (c.showName || !c.logo) ? 'block' : 'none',
              fontSize: '19px', fontWeight: 700, color: 'var(--heading, #1e293b)',
              whiteSpace: 'nowrap', letterSpacing: '-0.2px',
            }}>
              {c.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
