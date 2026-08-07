import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, Star, Users, Clock, FileText, ArrowRight, ArrowUp } from 'lucide-react'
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
    <section style={{ padding: '60px 24px', background: 'var(--bg)' }} id="courses">
      <div style={{ textAlign: 'center', maxWidth: '1200px', margin: '0 auto' }}>
        <div className="badge">OUR PROGRAMS</div>
        <h2 style={{ fontSize: 'clamp(28px, 5vw, 42px)', fontWeight: 800, color: 'var(--heading)', marginBottom: '14px' }}>Explore Our Top Courses</h2>
        <p style={{ fontSize: '16px', color: 'var(--muted)', maxWidth: '600px', margin: '0 auto 40px', lineHeight: 1.7 }}>Industry-designed curriculum with hands-on projects, live sessions, and dedicated placement support.</p>
      </div>

      <div className="courses-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', maxWidth: '1280px', margin: '0 auto 40px' }}>
        {visibleCourses.map((c, i) => (
          <Reveal key={c.id} delay={(i % 4) * 90}>
          <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,.04)', transition: 'transform .2s, box-shadow .2s' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,.1)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,.04)' }}>

            <div style={{ position: 'relative', height: '180px', overflow: 'hidden' }}>
              <img src={c.img} alt={c.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.3)' }} />
              <span style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(0,0,0,.6)', color: '#fff', padding: '3px 10px', borderRadius: '6px', fontSize: '11px' }}>{c.mode}</span>
            </div>

            <div style={{ padding: '18px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--navy)', textTransform: 'uppercase', letterSpacing: '1px' }}>{c.category}</span>
                <span style={{ fontSize: '11px', fontWeight: 600, padding: '2px 8px', borderRadius: '10px', color: c.levelColor, background: c.levelBg }}>{c.level}</span>
              </div>
              <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--heading)', marginBottom: '6px', lineHeight: 1.3 }}>{c.title}</div>
              <div style={{ fontSize: '13px', color: 'var(--muted)', marginBottom: '12px', lineHeight: 1.6 }}>{c.desc.substring(0, 80)}...</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                {c.tags.slice(0, 2).map(t => <span key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--navy)', background: 'var(--indigo-light)', padding: '3px 8px', borderRadius: '6px' }}><Check size={11} /> {t}</span>)}
              </div>
              <div style={{ display: 'flex', gap: '12px', fontSize: '12px', color: 'var(--muted)', marginBottom: '14px' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}><Star size={12} fill="var(--amber)" color="var(--amber)" /> {c.rating}</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}><Users size={12} /> {c.students}</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}><Clock size={12} /> {c.duration}</span>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={() => navigate(`/courses/${c.id}`)} className="btn btn-secondary" style={{ flex: 1, padding: '9px 4px', fontSize: '12px' }}>
                  <FileText size={13} /> Structure
                </button>
                <button onClick={() => navigate('/enroll')} className="btn btn-primary" style={{ flex: 1, padding: '9px 4px', fontSize: '12px' }}>
                  Enroll Now <ArrowRight size={13} />
                </button>
              </div>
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