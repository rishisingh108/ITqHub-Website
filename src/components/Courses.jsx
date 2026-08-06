import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Star, ArrowRight, ArrowUp, Sparkles } from 'lucide-react'
import { courses } from '../courseData'
import Reveal from './Reveal'

export default function Courses() {
  const navigate = useNavigate()
  const [showAll, setShowAll] = useState(false)

  // Featured order for the homepage teaser (before "View All" is clicked)
  const featuredIds = ['java-fullstack', 'data-science-genai', 'data-analyst', 'data-science-ml']
  const featured = featuredIds
    .map(id => courses.find(c => c.id === id))
    .filter(Boolean)
  const rest = courses.filter(c => !featuredIds.includes(c.id))
  const visibleCourses = showAll ? [...featured, ...rest] : featured

  return (
    <section style={{ padding: '64px 24px', background: 'var(--bg)' }} id="courses">
      <div style={{ textAlign: 'center', maxWidth: '1200px', margin: '0 auto' }}>
        <div className="badge"><Sparkles size={12} style={{ marginRight: '4px' }} /> OUR PROGRAMS</div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 5vw, 42px)', fontWeight: 800, color: 'var(--heading)', marginBottom: '14px' }}>Explore Our Top Courses</h2>
        <p style={{ fontSize: '16px', color: 'var(--muted)', maxWidth: '600px', margin: '0 auto 44px', lineHeight: 1.7 }}>Industry-designed curriculum with hands-on projects, live sessions, and dedicated placement support.</p>
      </div>

      <div className="courses-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', maxWidth: '1280px', margin: '0 auto 44px' }}>
        {visibleCourses.map((c, i) => (
          <Reveal key={c.id} delay={(i % 4) * 90}>
            <div
              className="course-card"
              onClick={() => navigate(`/courses/${c.id}`)}
              style={{
                background: '#fff', borderRadius: '18px', overflow: 'hidden', cursor: 'pointer',
                border: '1px solid var(--border)', boxShadow: '0 2px 10px rgba(15,32,68,.05)',
                transition: 'transform .25s ease, box-shadow .25s ease', display: 'flex', flexDirection: 'column', height: '100%',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(15,32,68,.14)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 2px 10px rgba(15,32,68,.05)' }}
            >
              {/* Image with gradient overlay + floating badges */}
              <div style={{ position: 'relative', height: '170px', overflow: 'hidden' }}>
                <img src={c.img} alt={c.title} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(15,32,68,0) 40%, rgba(15,32,68,.75) 100%)' }} />
                <span style={{ position: 'absolute', top: '12px', left: '12px', background: 'rgba(255,255,255,.95)', color: 'var(--heading)', padding: '4px 10px', borderRadius: '999px', fontSize: '10px', fontWeight: 700, letterSpacing: '.3px' }}>{c.mode}</span>
                <span style={{ position: 'absolute', top: '12px', right: '12px', fontSize: '10px', fontWeight: 700, padding: '4px 10px', borderRadius: '999px', color: c.levelColor, background: '#fff' }}>{c.level}</span>
                <div style={{ position: 'absolute', bottom: '10px', left: '14px', right: '14px', color: '#fff' }}>
                  <span style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.85 }}>{c.category}</span>
                </div>
              </div>

              <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--heading)', marginBottom: '8px', lineHeight: 1.35, minHeight: '44px' }}>{c.title}</div>

                <p style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.6, marginBottom: '14px', minHeight: '60px' }}>
                  {c.desc.length > 90 ? c.desc.slice(0, 90) + '…' : c.desc}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '14px' }}>
                  {c.tags.slice(0, 2).map(t => <span key={t} style={{ fontSize: '11px', fontWeight: 600, color: 'var(--indigo-dark)', background: 'var(--indigo-light)', padding: '4px 9px', borderRadius: '999px' }}>{t}</span>)}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--muted)', marginBottom: '16px', paddingTop: '12px', borderTop: '1px solid var(--bg)' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontWeight: 700, color: 'var(--heading)' }}><Star size={13} fill="var(--amber)" color="var(--amber)" /> {c.rating}</span>
                </div>

                <button
                  onClick={(e) => { e.stopPropagation(); navigate('/enroll') }}
                  className="btn btn-primary btn-anim"
                  style={{ marginTop: 'auto', width: '100%', fontSize: '13px', padding: '10px' }}
                >
                  Enroll Now <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <style>{`
        @media (max-width: 1100px) { .courses-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 600px) { .courses-grid { grid-template-columns: 1fr !important; } }
      `}</style>

      <div style={{ textAlign: 'center' }}>
        {showAll ? (
          <button onClick={() => setShowAll(false)} className="btn btn-secondary">
            Show Less <ArrowUp size={15} />
          </button>
        ) : (
          <button onClick={() => setShowAll(true)} className="btn btn-secondary">
            View All Courses <ArrowRight size={15} />
          </button>
        )}
      </div>
    </section>
  )
}
