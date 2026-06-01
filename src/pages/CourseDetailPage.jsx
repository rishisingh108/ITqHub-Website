import { useParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { courses } from '../courseData'

export default function CourseDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const course = courses.find(c => c.id === id)
  const [openModule, setOpenModule] = useState(0)

  if (!course) return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <h2 style={{ color: '#0f2044', marginBottom: '16px' }}>Course not found!</h2>
        <button onClick={() => navigate('/courses')}
          style={{ background: '#1a3c6e', color: '#fff', border: 'none', padding: '12px 28px', borderRadius: '24px', fontWeight: 700, cursor: 'pointer' }}>
          Back to Courses
        </button>
      </div>
    </div>
  )

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh' }}>

      {/* HERO BANNER */}
      <div style={{ background: course.bg || 'linear-gradient(135deg,#0f2044,#1a3c6e)', padding: '60px', color: '#fff' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '16px', flexWrap: 'wrap' }}>
            <span style={{ background: '#1a3c6e', color: '#fff', padding: '4px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: 700 }}>
              {course.category}
            </span>
            <span style={{ background: course.levelBg, color: course.levelColor, padding: '4px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: 700 }}>
              {course.level}
            </span>
            <span style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', padding: '4px 14px', borderRadius: '20px', fontSize: '12px' }}>
              {course.mode}
            </span>
          </div>

          <h1 style={{ fontSize: '42px', fontWeight: 900, marginBottom: '16px', lineHeight: 1.2 }}>
            {course.title}
          </h1>
          <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.85)', lineHeight: 1.7, marginBottom: '24px', maxWidth: '650px' }}>
            {course.desc}
          </p>

          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', marginBottom: '32px', fontSize: '14px', color: 'rgba(255,255,255,0.8)' }}>
            <span>⏱ {course.duration}</span>
            <span>⭐ {course.rating} Rating</span>
            <span>👥 {course.students}+ Students</span>
            <span>📚 {course.modules?.length} Modules</span>
          </div>

          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <button onClick={() => navigate('/demo')}
              style={{ background: '#fff', color: '#1a3c6e', border: 'none', padding: '14px 32px', borderRadius: '30px', fontWeight: 700, fontSize: '15px', cursor: 'pointer' }}>
              📝 Enroll Now
            </button>
            <button onClick={() => navigate('/demo')}
              style={{ background: 'transparent', color: '#fff', border: '2px solid rgba(255,255,255,0.6)', padding: '14px 32px', borderRadius: '30px', fontWeight: 700, fontSize: '15px', cursor: 'pointer' }}>
              ▶ Book Free Demo
            </button>
          </div>
        </div>
      </div>

      {/* PRICE CARD + TAGS */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '24px 60px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {course.tags?.map(t => (
              <span key={t} style={{ background: '#e8f0fe', color: '#1a3c6e', fontSize: '13px', padding: '6px 14px', borderRadius: '8px', fontWeight: 600 }}>
                {t}
              </span>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '28px', fontWeight: 800, color: '#0f2044' }}>{course.price}</span>
            <span style={{ fontSize: '16px', color: '#94a3b8', textDecoration: 'line-through' }}>{course.oldPrice}</span>
            <span style={{ background: '#1a3c6e', color: '#fff', padding: '4px 12px', borderRadius: '6px', fontSize: '13px', fontWeight: 700 }}>
              {course.off} OFF
            </span>
          </div>
        </div>
      </div>

      {/* CURRICULUM ACCORDION */}
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '60px 60px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span style={{ background: '#e8f0fe', color: '#1a3c6e', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', letterSpacing: '1px' }}>
            CURRICULUM
          </span>
          <h2 style={{ fontSize: '36px', fontWeight: 800, color: '#0f2044', marginTop: '12px' }}>
            Course Structure
          </h2>
          <p style={{ color: '#64748b', fontSize: '15px', marginTop: '8px' }}>
            {course.modules?.length} modules · {course.modules?.reduce((a, m) => a + m.topics.length, 0)} topics
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {course.modules?.map((mod, i) => (
            <div key={i} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
              <div
                onClick={() => setOpenModule(openModule === i ? -1 : i)}
                style={{ padding: '18px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', background: openModule === i ? '#e8f0fe' : '#fff' }}>
                <span style={{ fontWeight: 700, color: '#0f2044', fontSize: '15px' }}>{mod.title}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '12px', color: '#64748b' }}>{mod.topics.length} topics</span>
                  <span style={{ color: '#1a3c6e', fontWeight: 700, fontSize: '18px' }}>
                    {openModule === i ? '−' : '+'}
                  </span>
                </div>
              </div>
              {openModule === i && (
                <div style={{ padding: '0 24px 18px', borderTop: '1px solid #f1f5f9' }}>
                  {mod.topics.map((topic, j) => (
                    <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 0', borderBottom: j < mod.topics.length - 1 ? '1px solid #f8fafc' : 'none' }}>
                      <span style={{ color: '#1a3c6e', fontSize: '16px' }}>✓</span>
                      <span style={{ fontSize: '14px', color: '#334155' }}>{topic}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* BOTTOM CTA */}
        <div style={{ marginTop: '60px', background: 'linear-gradient(135deg,#0f2044,#1a3c6e)', borderRadius: '20px', padding: '48px', textAlign: 'center', color: '#fff' }}>
          <h3 style={{ fontSize: '28px', fontWeight: 800, marginBottom: '12px' }}>Ready to get started?</h3>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '28px', fontSize: '15px' }}>
            Join 5000+ students who transformed their careers with ITQHub
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => navigate('/demo')}
              style={{ background: '#fff', color: '#1a3c6e', border: 'none', padding: '14px 32px', borderRadius: '30px', fontWeight: 700, fontSize: '15px', cursor: 'pointer' }}>
              📝 Enroll Now
            </button>
            <button onClick={() => navigate('/courses')}
              style={{ background: 'transparent', color: '#fff', border: '2px solid rgba(255,255,255,0.6)', padding: '14px 32px', borderRadius: '30px', fontWeight: 700, fontSize: '15px', cursor: 'pointer' }}>
              ← Back to Courses
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}