import { useNavigate } from 'react-router-dom'
import { BookOpen, CalendarCheck } from 'lucide-react'

export default function CTA() {
  const navigate = useNavigate()
  return (
    <div className="section-dark" style={{ background: 'linear-gradient(135deg, var(--ink) 0%, var(--ink-soft) 60%, var(--navy) 130%)', padding: '50px 24px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '24px' }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, color: '#fff', marginBottom: '10px' }}>Ready to Transform Your Career?</h2>
          <p style={{ color: 'rgba(255,255,255,.8)', fontSize: '15px' }}>Join 5000+ students who chose ITQHub. Book a FREE demo class today.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button onClick={() => navigate('/courses')} className="btn btn-on-dark btn-anim">
            <BookOpen size={16} /> Browse Courses
          </button>
          <button onClick={() => navigate('/demo')} className="btn btn-ghost-light btn-anim">
            <CalendarCheck size={16} /> Book Free Demo
          </button>
        </div>
      </div>
    </div>
  )
}