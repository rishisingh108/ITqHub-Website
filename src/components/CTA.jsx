import { useNavigate } from 'react-router-dom'

export default function CTA() {
  const navigate = useNavigate()

  return (
    <div style={{ background: 'linear-gradient(135deg,#0f2044 0%,#1a3c6e 50%,#1e5ba8 100%)', padding: '60px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '30px' }}>
      <div>
        <h2 style={{ fontSize: '36px', fontWeight: 800, color: '#fff', marginBottom: '12px' }}>Ready to Transform Your Career?</h2>
        <p style={{ color: 'rgba(255,255,255,.8)', fontSize: '15px' }}>Join 5000+ students who chose ITQHub. Book a FREE demo class today — no commitment required.</p>
      </div>
      <div style={{ display: 'flex', gap: '14px' }}>
        <button
          onClick={() => navigate('/courses')}
          style={{ background: '#fff', color: '#1a3c6e', border: 'none', padding: '14px 28px', borderRadius: '30px', fontWeight: 700, fontSize: '15px', cursor: 'pointer' }}>
          Browse Courses
        </button>
        <button
          onClick={() => navigate('/demo')}
          style={{ background: 'transparent', color: '#fff', border: '2px solid rgba(255,255,255,.6)', padding: '14px 28px', borderRadius: '30px', fontWeight: 700, fontSize: '15px', cursor: 'pointer' }}>
          Book Free Demo
        </button>
      </div>
    </div>
  )
}