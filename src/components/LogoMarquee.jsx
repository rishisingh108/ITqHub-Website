/**
 * Infinite left-scrolling logo strip. Pass a flat list of { name, logo }.
 * The list is duplicated once internally so the loop is seamless —
 * always pass a reasonably long list (12+) so the repeat isn't obvious.
 * speed: seconds for one full loop (lower = faster).
 */
export default function LogoMarquee({ items, speed = 32, logoHeight = 30, direction = 'left' }) {
  const track = [...items, ...items]

  return (
    <div className="marquee-viewport" style={{ overflow: 'hidden', maskImage: 'linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%)' }}>
      <div className={`marquee-track${direction === 'right' ? ' reverse' : ''}`} style={{ animationDuration: `${speed}s`, gap: '52px' }}>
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
