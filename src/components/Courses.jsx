import { useNavigate } from 'react-router-dom'
import { courses } from '../courseData'

export default function Courses() {
  const navigate = useNavigate()

  return (
    <section style={{ padding: '80px 60px', background: '#f8fafc' }} id="courses">
      <div style={{ textAlign: 'center' }}>
        <div style={{ display: 'inline-block', background: '#e8f0fe', color: '#1a3c6e', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '16px' }}>OUR PROGRAMS</div>
        <h2 style={{ fontSize: '42px', fontWeight: 800, color: '#0f2044', marginBottom: '14px' }}>Explore Our Top Courses</h2>
        <p style={{ fontSize: '16px', color: '#64748b', maxWidth: '600px', margin: '0 auto 50px', lineHeight: 1.7 }}>Industry-designed curriculum with hands-on projects, live sessions, and dedicated placement support.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '24px', marginBottom: '40px' }}>
        {courses.map(c => (
          <div key={c.id} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,.04)', transition: 'transform .2s, box-shadow .2s' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,.12)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,.04)' }}>

            <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
              <img src={c.img} alt={c.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.3)' }} />
              <span style={{ position: 'absolute', top: '14px', left: '14px', background: '#1a3c6e', color: '#fff', padding: '4px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: 700 }}>{c.off} OFF</span>
              <span style={{ position: 'absolute', top: '14px', right: '14px', background: 'rgba(0,0,0,.6)', color: '#fff', padding: '4px 12px', borderRadius: '6px', fontSize: '12px' }}>{c.mode}</span>
            </div>

            <div style={{ padding: '22px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#1a3c6e', textTransform: 'uppercase', letterSpacing: '1px' }}>{c.category}</span>
                <span style={{ fontSize: '11px', fontWeight: 600, padding: '3px 10px', borderRadius: '10px', color: c.levelColor, background: c.levelBg }}>{c.level}</span>
              </div>
              <div style={{ fontSize: '18px', fontWeight: 700, color: '#0f2044', marginBottom: '8px', lineHeight: 1.3 }}>{c.title}</div>
              <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px', lineHeight: 1.6 }}>{c.desc.substring(0, 80)}...</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
                {c.tags.slice(0, 3).map(t => <span key={t} style={{ fontSize: '12px', color: '#1a3c6e', background: '#e8f0fe', padding: '4px 10px', borderRadius: '6px' }}>✓ {t}</span>)}
              </div>
              <div style={{ display: 'flex', gap: '16px', fontSize: '13px', color: '#64748b', marginBottom: '16px' }}>
                <span><span style={{ color: '#1a3c6e' }}>★</span> {c.rating}</span>
                <span>👥 {c.students}</span>
                <span>⏱ {c.duration}</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                <div>
                  <span style={{ fontSize: '22px', fontWeight: 800, color: '#0f2044' }}>{c.price}</span>
                  <span style={{ fontSize: '14px', color: '#94a3b8', textDecoration: 'line-through', marginLeft: '6px' }}>{c.oldPrice}</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  onClick={() => navigate(`/course/${c.id}`)}
                  style={{ flex: 1, background: '#fff', color: '#1a3c6e', border: '2px solid #1a3c6e', padding: '10px 8px', borderRadius: '24px', fontWeight: 700, fontSize: '13px', cursor: 'pointer', transition: '.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#1a3c6e'; e.currentTarget.style.color = '#fff' }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = '#1a3c6e' }}>
                  📋 Course Structure
                </button>
                <button
                  onClick={() => navigate('/demo')}
                  style={{ flex: 1, background: '#1a3c6e', color: '#fff', border: '2px solid #1a3c6e', padding: '10px 8px', borderRadius: '24px', fontWeight: 700, fontSize: '13px', cursor: 'pointer', transition: '.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#0f2044' }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#1a3c6e' }}>
                  Enroll Now →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center' }}>
        <button
          onClick={() => navigate('/courses')}
          style={{ border: '2px solid #1a3c6e', color: '#1a3c6e', background: 'transparent', padding: '14px 32px', borderRadius: '30px', fontWeight: 700, fontSize: '15px', cursor: 'pointer' }}>
          View All Courses →
        </button>
      </div>
    </section>
  )
}