import { useNavigate } from 'react-router-dom'
import { courses } from '../courseData'

export default function Courses() {
  const navigate = useNavigate()

  return (
    <section style={{ padding: '60px 24px', background: '#f8fafc' }} id="courses">
      <div style={{ textAlign: 'center', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'inline-block', background: '#e8f0fe', color: '#1a3c6e', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '16px' }}>OUR PROGRAMS</div>
        <h2 style={{ fontSize: 'clamp(28px, 5vw, 42px)', fontWeight: 800, color: '#0f2044', marginBottom: '14px' }}>Explore Our Top Courses</h2>
        <p style={{ fontSize: '16px', color: '#64748b', maxWidth: '600px', margin: '0 auto 40px', lineHeight: 1.7 }}>Industry-designed curriculum with hands-on projects, live sessions, and dedicated placement support.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', maxWidth: '1200px', margin: '0 auto 40px' }}>
        {courses.map(c => (
          <div key={c.id} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,.04)', transition: 'transform .2s, box-shadow .2s' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,.1)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,.04)' }}>

            <div style={{ position: 'relative', height: '180px', overflow: 'hidden' }}>
              <img src={c.img} alt={c.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.3)' }} />
              <span style={{ position: 'absolute', top: '12px', left: '12px', background: '#1a3c6e', color: '#fff', padding: '3px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 700 }}>{c.off} OFF</span>
              <span style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(0,0,0,.6)', color: '#fff', padding: '3px 10px', borderRadius: '6px', fontSize: '11px' }}>{c.mode}</span>
            </div>

            <div style={{ padding: '18px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#1a3c6e', textTransform: 'uppercase', letterSpacing: '1px' }}>{c.category}</span>
                <span style={{ fontSize: '11px', fontWeight: 600, padding: '2px 8px', borderRadius: '10px', color: c.levelColor, background: c.levelBg }}>{c.level}</span>
              </div>
              <div style={{ fontSize: '16px', fontWeight: 700, color: '#0f2044', marginBottom: '6px', lineHeight: 1.3 }}>{c.title}</div>
              <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '12px', lineHeight: 1.6 }}>{c.desc.substring(0, 80)}...</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                {c.tags.slice(0, 2).map(t => <span key={t} style={{ fontSize: '11px', color: '#1a3c6e', background: '#e8f0fe', padding: '3px 8px', borderRadius: '6px' }}>✓ {t}</span>)}
              </div>
              <div style={{ display: 'flex', gap: '12px', fontSize: '12px', color: '#64748b', marginBottom: '14px' }}>
                <span><span style={{ color: '#1a3c6e' }}>★</span> {c.rating}</span>
                <span>👥 {c.students}</span>
                <span>⏱ {c.duration}</span>
              </div>
              <div style={{ marginBottom: '12px' }}>
                <span style={{ fontSize: '20px', fontWeight: 800, color: '#0f2044' }}>{c.price}</span>
                <span style={{ fontSize: '13px', color: '#94a3b8', textDecoration: 'line-through', marginLeft: '6px' }}>{c.oldPrice}</span>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={() => navigate(`/courses/${c.id}`)} style={{ flex: 1, background: '#fff', color: '#1a3c6e', border: '2px solid #1a3c6e', padding: '9px 4px', borderRadius: '24px', fontWeight: 700, fontSize: '12px', cursor: 'pointer' }}>
                  📋 Course Structure
                </button>
                <button onClick={() => navigate('/demo')} style={{ flex: 1, background: '#1a3c6e', color: '#fff', border: '2px solid #1a3c6e', padding: '9px 4px', borderRadius: '24px', fontWeight: 700, fontSize: '12px', cursor: 'pointer' }}>
                  Enroll Now →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center' }}>
        <button onClick={() => navigate('/courses')} style={{ border: '2px solid #1a3c6e', color: '#1a3c6e', background: 'transparent', padding: '12px 28px', borderRadius: '30px', fontWeight: 700, fontSize: '15px', cursor: 'pointer' }}>
          View All Courses →
        </button>
      </div>
    </section>
  )
}