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
        <button onClick={() => navigate('/courses')} style={{ background: '#1a3c6e', color: '#fff', border: 'none', padding: '12px 28px', borderRadius: '24px', fontWeight: 700, cursor: 'pointer' }}>Back to Courses</button>
      </div>
    </div>
  )

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh' }}>

      {/* Hero Banner */}
      <div style={{ position: 'relative', height: '320px', overflow: 'hidden' }}>
        <img src={course.img} alt={course.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg,rgba(15,32,68,0.92) 0%,rgba(26,60,110,0.80) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', padding: '0 24px' }}>
          <div style={{ maxWidth: '700px' }}>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '14px', flexWrap: 'wrap' }}>
              <span style={{ background: '#1a3c6e', color: '#fff', padding: '4px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: 700 }}>{course.category}</span>
              <span style={{ background: course.levelBg, color: course.levelColor, padding: '4px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: 700 }}>{course.level}</span>
              <span style={{ background: 'rgba(255,255,255,.15)', color: '#fff', padding: '4px 14px', borderRadius: '20px', fontSize: '12px' }}>{course.mode}</span>
            </div>
            <h1 style={{ fontSize: 'clamp(22px, 4vw, 38px)', fontWeight: 900, color: '#fff', marginBottom: '12px', lineHeight: 1.2 }}>{course.title}</h1>
            <p style={{ color: 'rgba(255,255,255,.85)', fontSize: '14px', lineHeight: 1.7, marginBottom: '16px' }}>{course.desc}</p>
            <div style={{ display: 'flex', gap: '20px', color: 'rgba(255,255,255,.8)', fontSize: '13px', flexWrap: 'wrap' }}>
              <span>⭐ {course.rating} Rating</span>
              <span>👥 {course.students} Students</span>
              <span>⏱ {course.duration}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', alignItems: 'start' }}>

        {/* Left — Curriculum */}
        <div style={{ gridColumn: 'span 1' }}>
          {/* What You'll Learn */}
          <div style={{ background: '#fff', borderRadius: '16px', padding: '24px', marginBottom: '20px', border: '1px solid #e2e8f0' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f2044', marginBottom: '16px' }}>✅ What You'll Learn</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}>
              {course.tags.map(t => (
                <div key={t} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#1e293b' }}>
                  <span style={{ color: '#1a3c6e', fontWeight: 700 }}>✓</span> {t}
                </div>
              ))}
            </div>
          </div>

          {/* Course Curriculum */}
          <div style={{ background: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f2044', marginBottom: '6px' }}>📚 Course Curriculum</h3>
            <p style={{ color: '#64748b', fontSize: '13px', marginBottom: '18px' }}>{course.modules.length} Modules • {course.duration}</p>

            {course.modules.map((mod, i) => (
              <div key={i} style={{ border: '1px solid #e2e8f0', borderRadius: '12px', marginBottom: '10px', overflow: 'hidden' }}>
                <div
                  onClick={() => setOpenModule(openModule === i ? -1 : i)}
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', cursor: 'pointer', background: openModule === i ? '#e8f0fe' : '#fff', borderLeft: openModule === i ? '4px solid #1a3c6e' : '4px solid transparent', transition: '.2s' }}>
                  <span style={{ fontWeight: 600, fontSize: '14px', color: openModule === i ? '#1a3c6e' : '#0f2044', paddingRight: '8px' }}>{mod.title}</span>
                  <span style={{ color: '#1a3c6e', fontSize: '20px', transform: openModule === i ? 'rotate(45deg)' : 'none', transition: '.3s', display: 'inline-block', flexShrink: 0 }}>+</span>
                </div>
                {openModule === i && (
                  <div style={{ padding: '14px 18px', background: '#fafafa', borderTop: '1px solid #f1f5f9' }}>
                    {mod.topics.map((topic, j) => (
                      <div key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', padding: '7px 0', borderBottom: j < mod.topics.length - 1 ? '1px solid #f1f5f9' : 'none' }}>
                        <span style={{ color: '#1a3c6e', fontSize: '11px', marginTop: '4px', flexShrink: 0 }}>▶</span>
                        <span style={{ fontSize: '13px', color: '#475569' }}>{topic}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right — Enroll Card */}
        <div style={{ position: 'sticky', top: '80px' }}>
          <div style={{ background: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0', boxShadow: '0 8px 30px rgba(0,0,0,.08)' }}>
            <div style={{ marginBottom: '18px' }}>
              <span style={{ fontSize: '28px', fontWeight: 900, color: '#0f2044' }}>{course.price}</span>
              <span style={{ fontSize: '14px', color: '#94a3b8', textDecoration: 'line-through', marginLeft: '8px' }}>{course.oldPrice}</span>
              <span style={{ background: '#e8f0fe', color: '#1a3c6e', fontSize: '12px', fontWeight: 700, padding: '3px 10px', borderRadius: '6px', marginLeft: '8px' }}>{course.off} OFF</span>
            </div>

            <button onClick={() => navigate('/demo')} style={{ width: '100%', background: '#1a3c6e', color: '#fff', border: 'none', padding: '14px', borderRadius: '30px', fontWeight: 700, fontSize: '15px', cursor: 'pointer', marginBottom: '10px' }}>
              Enroll Now
            </button>
            <button onClick={() => navigate('/demo')} style={{ width: '100%', background: 'transparent', color: '#1a3c6e', border: '2px solid #1a3c6e', padding: '12px', borderRadius: '30px', fontWeight: 700, fontSize: '14px', cursor: 'pointer', marginBottom: '20px' }}>
              Book Free Demo
            </button>

            <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '18px' }}>
              {[['⏱', 'Duration', course.duration], ['📊', 'Level', course.level], ['🖥', 'Mode', course.mode], ['⭐', 'Rating', `${course.rating} / 5`], ['👥', 'Students', course.students], ['🎓', 'Certificate', 'Yes, Included'], ['♾️', 'Access', 'Lifetime']].map(([icon, label, val]) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderBottom: '1px solid #f8fafc', fontSize: '13px' }}>
                  <span style={{ color: '#64748b' }}>{icon} {label}</span>
                  <span style={{ fontWeight: 600, color: '#0f2044' }}>{val}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '16px', background: '#e8f0fe', borderRadius: '12px', padding: '14px', textAlign: 'center' }}>
              <div style={{ fontSize: '13px', color: '#1a3c6e', fontWeight: 600 }}>✅ 100% Placement Assistance</div>
              <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>200+ Hiring Partners</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}