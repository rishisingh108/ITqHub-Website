import { useNavigate } from 'react-router-dom'
import { Rocket, CheckCircle, Award, Video, BookOpen, ArrowRight, Play, GraduationCap, Users } from 'lucide-react'
import CountUp from './CountUp'
import Avatar from './Avatar'

const proofNames = ['Rahul Verma', 'Sneha Patel', 'Kiran Babu', 'Divya Nair', 'Pooja Singh']

const stats = [
  { icon: <GraduationCap size={20} />, num: '5,000+', label: 'Students Placed' },
  { icon: <Rocket size={20} />, num: '98%', label: 'Placement Rate' },
  { icon: <Users size={20} />, num: '200+', label: 'Hiring Partners' },
  { icon: <BookOpen size={20} />, num: '50+', label: 'Expert Trainers' },
]

export default function Hero() {
  const navigate = useNavigate()

  const badges = [
    { icon: <CheckCircle size={13} />, text: '100% Job Assistance' },
    { icon: <Award size={13} />, text: 'Industry Certified' },
    { icon: <Video size={13} />, text: 'Live & Recorded' },
    { icon: <BookOpen size={13} />, text: 'Mentor Support' },
  ]

  return (
    <>
      <section style={{ position: 'relative', padding: '50px 24px 70px', overflow: 'hidden', background: 'var(--ink)' }}>
        {/* Designed background: navy gradient + subtle dot grid — no leftover placeholder content */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 0,
          background: `radial-gradient(circle at 15% 20%, rgba(79,70,229,.3) 0%, transparent 45%),
                       radial-gradient(circle at 90% 80%, rgba(26,60,110,.55) 0%, transparent 55%),
                       linear-gradient(150deg, var(--ink) 0%, var(--ink-soft) 100%)`,
        }} />
        <div style={{
          position: 'absolute', inset: 0, zIndex: 0, opacity: 0.4,
          backgroundImage: 'radial-gradient(rgba(255,255,255,.14) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 35%, #000 40%, transparent 100%)',
        }} />

        <div style={{ position: 'relative', zIndex: 2, maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '48px', flexWrap: 'wrap' }}>

          {/* Left Content */}
          <div className="fade-in-up" style={{ flex: 1, minWidth: '280px', maxWidth: '560px' }}>
            <div className="float-anim" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,.12)', border: '1px solid rgba(255,255,255,.2)', color: '#fff', padding: '8px 18px', borderRadius: 'var(--radius-pill)', fontSize: '13px', fontWeight: 500, marginBottom: '20px' }}>
              <Rocket size={14} /> #1 Leading EdTech Company in Hyderabad
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(30px, 4.5vw, 46px)', fontWeight: 900, color: '#fff', lineHeight: 1.15, marginBottom: '18px' }}>
              Launch Your Tech Career With <span style={{ color: 'var(--indigo)' }}>Industry Experts</span>
            </h1>
            <p style={{ fontSize: 'clamp(14px, 2vw, 17px)', color: 'rgba(255,255,255,.82)', lineHeight: 1.7, marginBottom: '22px' }}>
              Join 5000+ students who transformed their careers with hands-on training, real projects, and 100% placement support.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '22px' }}>
              {badges.map(b => (
                <span key={b.text} className="icon-pop" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: 'rgba(255,255,255,.1)', border: '1px solid rgba(255,255,255,.2)', color: '#fff', padding: '6px 12px', borderRadius: 'var(--radius-pill)', fontSize: '12px', whiteSpace: 'nowrap' }}>
                  {b.icon} {b.text}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '24px' }}>
              <button onClick={() => navigate('/courses')} className="btn btn-primary btn-anim">
                Explore Courses <ArrowRight size={16} />
              </button>
              <button onClick={() => navigate('/demo')} className="btn btn-ghost-light btn-anim">
                <Play size={14} /> Book Free Demo
              </button>
            </div>

            {/* Avatar stack — social proof, no stock/real student photos used here */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ display: 'flex' }}>
                {proofNames.map((n, i) => (
                  <div key={n} style={{ marginLeft: i === 0 ? 0 : '-10px', border: '2px solid var(--ink)', borderRadius: '50%' }}>
                    <Avatar name={n} size={34} />
                  </div>
                ))}
              </div>
              <span style={{ color: 'rgba(255,255,255,.7)', fontSize: '13px' }}>
                <strong style={{ color: '#fff' }}>5,000+</strong> career transformations
              </span>
            </div>
          </div>

          {/* Right: real photo */}
          <div className="fade-in-up delay-2" style={{ flex: 1, minWidth: '280px', maxWidth: '520px', position: 'relative' }}>
            <div className="card-lift" style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', border: '4px solid rgba(255,255,255,.08)' }}>
              <img
                src="https://images.unsplash.com/photo-1758270705518-b61b40527e76?w=1000&auto=format&fit=crop&q=80"
                alt="Students collaborating during a live training session"
                style={{ width: '100%', height: '360px', objectFit: 'cover', display: 'block' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats strip — overlaps the bottom edge of the hero */}
      <div style={{ maxWidth: '1200px', margin: '-36px auto 0', padding: '0 24px', position: 'relative', zIndex: 3 }}>
        <div className="card-lift" style={{ borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', background: 'var(--border)', overflow: 'hidden' }} id="hero-stats-grid">
          {stats.map(s => (
            <div key={s.label} style={{ background: '#fff', padding: '22px 16px', textAlign: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', color: 'var(--indigo)', marginBottom: '6px' }}>
                {s.icon}
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(20px, 3vw, 28px)', fontWeight: 800, color: 'var(--heading)' }}>
                <CountUp value={s.num} />
              </div>
              <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '2px' }}>{s.label}</div>
            </div>
          ))}
        </div>
        <style>{`
          @media (max-width: 640px) {
            #hero-stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          }
        `}</style>
      </div>
    </>
  )
}
