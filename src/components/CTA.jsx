import { useNavigate } from 'react-router-dom'
import { BookOpen, CalendarCheck } from 'lucide-react'

export default function CTA() {
  const navigate = useNavigate()
  return (
    <div style={{ background: 'linear-gradient(135deg,#0f2044 0%,#1a3c6e 50%,#1e5ba8 100%)', padding: '50px 24px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '24px' }}>
        <div>
          <h2 style={{ fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, color: '#fff', marginBottom: '10px' }}>Ready to Transform Your Career?</h2>
          <p style={{ color: 'rgba(255,255,255,.8)', fontSize: '15px' }}>Join 5000+ students who chose ITQHub. Book a FREE demo class today.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button onClick={() => navigate('/courses')} className="btn-anim" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#1a3c6e', color: '#fff', border: '2px solid #fff', padding: '12px 24px', borderRadius: '30px', fontWeight: 700, fontSize: '14px', cursor: 'pointer' }}>
            <BookOpen size={16} /> Browse Courses
          </button>
          <button onClick={() => navigate('/demo')} className="btn-anim" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'transparent', color: '#fff', border: '2px solid rgba(255,255,255,.6)', padding: '12px 24px', borderRadius: '30px', fontWeight: 700, fontSize: '14px', cursor: 'pointer' }}>
            <CalendarCheck size={16} /> Book Free Demo
          </button>
        </div>
      </div>
    </div>
  )
}