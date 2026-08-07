import { useNavigate } from 'react-router-dom'
import { Rocket, CheckCircle, Award, Video, BookOpen, ArrowRight, Play } from 'lucide-react'
import Avatar from './Avatar'

const proofNames = ['Rahul Verma', 'Sneha Patel', 'Kiran Babu', 'Divya Nair', 'Pooja Singh']

export default function Hero() {
  const navigate = useNavigate()

  const badges = [
    { icon: <CheckCircle size={13} />, text: '100% Job Assistance' },
    { icon: <Award size={13} />, text: 'Industry Certified' },
    { icon: <Video size={13} />, text: 'Live & Recorded' },
    { icon: <BookOpen size={13} />, text: 'Mentor Support' },
  ]

  return (
    <section style={{ position: 'relative', padding: '56px 24px 60px', overflow: 'hidden', background: 'linear-gradient(180deg, #eef1fb 0%, var(--bg) 100%)' }}>
      {/* Soft light-theme background accents */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        background: `radial-gradient(circle at 85% 10%, rgba(79,70,229,.08) 0%, transparent 45%),
                     radial-gradient(circle at 5% 90%, rgba(79,70,229,.06) 0%, transparent 45%)`,
      }} />

      <div style={{ position: 'relative', zIndex: 2, maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '48px', flexWrap: 'wrap' }}>

        {/* Left Content */}
        <div className="fade-in-up" style={{ flex: 1, minWidth: '280px', maxWidth: '560px' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(30px, 4.5vw, 48px)', fontWeight: 900, color: 'var(--heading)', lineHeight: 1.15, marginBottom: '18px' }}>
            Master In-Demand<br /><span style={{ color: 'var(--indigo)' }}>Tech Skills. Get Hired.</span>
          </h1>
          <p style={{ fontSize: 'clamp(14px, 2vw, 17px)', color: 'var(--muted)', lineHeight: 1.7, marginBottom: '22px' }}>
            Join 5000+ students who transformed their careers with hands-on training, real projects, and 100% placement support.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '26px' }}>
            {badges.map(b => (
              <span key={b.text} className="icon-pop" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: 'var(--indigo-light)', color: 'var(--indigo-dark)', padding: '6px 12px', borderRadius: 'var(--radius-pill)', fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                {b.icon} {b.text}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '26px' }}>
            <button onClick={() => navigate('/courses')} className="btn btn-primary btn-anim">
              Explore Courses <ArrowRight size={16} />
            </button>
            <button onClick={() => navigate('/demo')} className="btn btn-secondary btn-anim">
              <Play size={14} /> Book Free Demo
            </button>
          </div>

          {/* Avatar stack — social proof, no stock/real student photos used here */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ display: 'flex' }}>
              {proofNames.map((n, i) => (
                <div key={n} style={{ marginLeft: i === 0 ? 0 : '-10px', border: '2px solid #fff', borderRadius: '50%' }}>
                  <Avatar name={n} size={34} />
                </div>
              ))}
            </div>
            <span style={{ color: 'var(--muted)', fontSize: '13px' }}>
              <strong style={{ color: 'var(--heading)' }}>5,000+</strong> career transformations
            </span>
          </div>
        </div>

        {/* Right: real photo */}
        <div className="fade-in-up delay-2" style={{ flex: 1, minWidth: '280px', maxWidth: '520px', position: 'relative' }}>
          <div className="card-lift" style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
            <img
              src="https://images.unsplash.com/photo-1758270705518-b61b40527e76?w=1000&auto=format&fit=crop&q=80"
              alt="Students collaborating during a live training session"
              style={{ width: '100%', height: '360px', objectFit: 'cover', display: 'block' }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
