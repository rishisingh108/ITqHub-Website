import { useNavigate } from 'react-router-dom'
import { Rocket, CheckCircle, Award, Video, BookOpen, ArrowRight, Play, TrendingUp } from 'lucide-react'
import CountUp from './CountUp'

const courses = ['Data Science & ML', 'AWS Cloud', 'Full Stack MERN', 'DevOps & Docker']

export default function Hero() {
  const navigate = useNavigate()

  const badges = [
    { icon: <CheckCircle size={13} />, text: '100% Job Assistance' },
    { icon: <Award size={13} />, text: 'Industry Certified' },
    { icon: <Video size={13} />, text: 'Live + Recorded' },
    { icon: <BookOpen size={13} />, text: 'Mentor Support' },
  ]

  return (
    <>
      <section style={{ position: 'relative', minHeight: '90vh', display: 'flex', alignItems: 'center', padding: '40px 24px', gap: '40px', flexWrap: 'wrap', overflow: 'hidden' }}>
        <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&auto=format&fit=crop&q=80" alt="students" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0 }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg,rgba(10,22,40,0.92) 0%,rgba(15,32,68,0.88) 50%,rgba(26,60,110,0.82) 100%)', zIndex: 1 }} />

        {/* Left Content */}
        <div className="fade-in-up" style={{ flex: 1, minWidth: '280px', maxWidth: '600px', zIndex: 2, position: 'relative' }}>
          <div className="float-anim" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,.12)', border: '1px solid rgba(255,255,255,.2)', color: '#fff', padding: '8px 18px', borderRadius: '30px', fontSize: '13px', fontWeight: 500, marginBottom: '20px' }}>
            <Rocket size={14} /> #1 Leading EdTech Company in Hyderabad
          </div>
          <h1 style={{ fontSize: 'clamp(28px, 5vw, 52px)', fontWeight: 900, color: '#fff', lineHeight: 1.1, marginBottom: '16px' }}>
            Launch Your Tech<br />Career With<br />
            <span style={{ color: '#4f46e5', fontStyle: 'italic' }}>Industry Experts</span>
          </h1>
          <p style={{ fontSize: 'clamp(14px, 2vw, 17px)', color: 'rgba(255,255,255,.85)', lineHeight: 1.7, marginBottom: '24px' }}>
            Join 5000+ students who transformed their careers with hands-on training, real projects, and 100% placement support.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
            {badges.map(b => (
              <span key={b.text} className="icon-pop" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: 'rgba(255,255,255,.1)', border: '1px solid rgba(255,255,255,.2)', color: '#fff', padding: '6px 12px', borderRadius: '20px', fontSize: '12px' }}>
                {b.icon} {b.text}
              </span>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button onClick={() => navigate('/courses')} className="btn-anim" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#1a3c6e', color: '#fff', padding: '12px 24px', borderRadius: '30px', fontWeight: 700, fontSize: '14px', border: 'none', cursor: 'pointer' }}>
              Explore Courses <ArrowRight size={16} />
            </button>
            <button onClick={() => navigate('/demo')} className="btn-anim" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'transparent', color: '#fff', border: '2px solid rgba(255,255,255,.6)', padding: '12px 24px', borderRadius: '30px', fontWeight: 700, fontSize: '14px', cursor: 'pointer' }}>
              <Play size={14} /> Book Free Demo
            </button>
          </div>
        </div>

        {/* Right Card */}
        <div className="fade-in-up delay-2 card-lift" style={{ background: '#fff', borderRadius: '16px', padding: '24px', width: '100%', maxWidth: '440px', boxShadow: '0 20px 60px rgba(0,0,0,.3)', zIndex: 2, position: 'relative' }}>
          <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ color: '#22c55e' }}>●</span>
            <span style={{ color: '#eab308' }}>●</span>
            <span style={{ color: '#ef4444' }}>●</span>
            &nbsp;itqhub.com — Student Success
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: '#e2e8f0', borderRadius: '8px', overflow: 'hidden', marginBottom: '16px' }}>
            {[['5000+', 'Students Placed'], ['98%', 'Placement Rate'], ['200+', 'Hiring Partners'], ['50+', 'Expert Trainers']].map(([n, l]) => (
              <div key={l} style={{ background: '#fff', padding: '14px', textAlign: 'center' }}>
                <div style={{ fontSize: '24px', fontWeight: 800, color: '#1a3c6e' }}><CountUp value={n} /></div>
                <div style={{ fontSize: '11px', color: '#64748b', marginTop: '4px' }}>{l}</div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600, fontSize: '13px', marginBottom: '10px' }}>
            <TrendingUp size={14} color="#ef4444" /> Top Trending Courses
          </div>
          {courses.map(c => (
            <div key={c} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #f1f5f9', fontSize: '13px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><CheckCircle size={13} color="#4f46e5" /> {c}</span>
              <span onClick={() => navigate('/courses')} className="link-anim" style={{ color: '#1a3c6e', fontWeight: 600, fontSize: '12px', cursor: 'pointer' }}>Enroll →</span>
            </div>
          ))}
          <button onClick={() => navigate('/courses')} className="btn-anim" style={{ width: '100%', background: '#1a3c6e', color: '#fff', border: 'none', padding: '12px', borderRadius: '10px', fontWeight: 700, fontSize: '14px', cursor: 'pointer', marginTop: '12px' }}>
            View All Courses
          </button>
        </div>

        {/* Dots */}
        <div style={{ position: 'absolute', bottom: '20px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '8px', zIndex: 2 }}>
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'rgba(255,255,255,.3)' }} />
          <div style={{ width: '28px', height: '10px', borderRadius: '10px', background: '#1a3c6e' }} />
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'rgba(255,255,255,.3)' }} />
        </div>
      </section>
    </>
  )
}