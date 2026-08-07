import { useNavigate } from 'react-router-dom'
import { courses } from '../courseData'

export default function CoursesPage() {
  const navigate = useNavigate()

  return (
    <section style={{ padding: '60px 16px', background: '#f8fafc', minHeight: '80vh' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div style={{ display: 'inline-block', background: '#e8f0fe', color: '#1a3c6e', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', marginBottom: '16px' }}>ALL COURSES</div>
        <h2 style={{ fontSize: 'clamp(24px, 5vw, 42px)', fontWeight: 800, color: '#0f2044', marginBottom: '14px' }}>Explore All Courses</h2>
        <p style={{ fontSize: '16px', color: '#64748b', maxWidth: '600px', margin: '0 auto' }}>Industry-designed curriculum with hands-on projects, live sessions, and dedicated placement support.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', maxWidth: '1200px', margin: '0 auto' }}>
        {courses.map(c => (
          <div key={c.id} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,.04)', transition: '.3s', cursor: 'pointer' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-6px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'none'}
          >
            <div style={{ position: 'relative', height: '180px', overflow: 'hidden' }}>
              <img src={c.img} alt={c.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.3)' }} />
              <span style={{ position: 'absolute', top: '14px', right: '14px', background: 'rgba(0,0,0,.6)', color: '#fff', padding: '4px 12px', borderRadius: '6px', fontSize: '12px' }}>{c.mode}</span>
            </div>

            <div style={{ padding: '18px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#1a3c6e', textTransform: 'uppercase' }}>{c.category}</span>
                <span style={{ fontSize: '11px', fontWeight: 600, padding: '3px 10px', borderRadius: '10px', color: c.levelColor, background: c.levelBg }}>{c.level}</span>
              </div>
              <div style={{ fontSize: '17px', fontWeight: 700, color: '#0f2044', marginBottom: '8px' }}>{c.title}</div>
              <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '12px', lineHeight: 1.6 }}>{c.desc.substring(0, 90)}...</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                {c.tags.slice(0, 3).map(t => <span key={t} style={{ fontSize: '11px', color: '#1a3c6e', background: '#e8f0fe', padding: '3px 8px', borderRadius: '6px' }}>✓ {t}</span>)}
              </div>
              <div style={{ display: 'flex', gap: '16px', fontSize: '12px', color: '#64748b', marginBottom: '16px' }}>
                <span><span style={{ color: '#f59e0b' }}>★</span> {c.rating}</span>
                <span>👥 {c.students}</span>
                <span>⏱ {c.duration}</span>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => navigate(`/courses/${c.id}`)}
                  style={{ flex: 1, background: '#fff', color: '#1a3c6e', border: '2px solid #1a3c6e', padding: '9px 4px', borderRadius: '24px', fontWeight: 700, fontSize: '12px', cursor: 'pointer' }}>
                  📋 Course Details
                </button>
                <button
                  onClick={() => navigate('/enroll')}
                  style={{ flex: 1, background: '#1a3c6e', color: '#fff', border: 'none', padding: '10px 4px', borderRadius: '24px', fontWeight: 700, fontSize: '12px', cursor: 'pointer' }}>
                  Enroll Now →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}