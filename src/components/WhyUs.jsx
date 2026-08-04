import { Trophy, Briefcase, Wrench, Calendar, Target, Handshake, GraduationCap, Star } from 'lucide-react'

const features = [
  { icon: <Trophy size={26} />, title: 'Industry Expert Trainers', desc: 'All our trainers are currently working professionals from top MNC companies with 8+ years of real-world experience from TCS, Infosys, Amazon, and more.' },
  { icon: <Briefcase size={26} />, title: '100% Job Assistance', desc: 'Dedicated placement team connects you with 200+ hiring partners. Resume building, mock interviews, and referrals included.' },
  { icon: <Wrench size={26} />, title: 'Project-Based Learning', desc: 'Every course includes 3-5 real-world projects. Build a portfolio that impresses employers from day one.' },
  { icon: <Calendar size={26} />, title: 'Flexible Batch Timings', desc: 'Weekend, weekday, morning, and evening batches. Learn at your pace without disrupting your current schedule.' },
  { icon: <Target size={26} />, title: 'Certification Programs', desc: 'Get industry-recognized certifications that validate your skills and boost your profile in the job market.' },
  { icon: <Handshake size={26} />, title: 'Dedicated Placement Support', desc: 'Our placement team works with 200+ hiring partners to connect 5000+ Working Professionals, Students, and Job Seekers with their dream jobs.' },
]

const bannerStats = [
  { icon: <GraduationCap size={16} />, text: '5000+ Working Professionals, Students & Job Seekers Trained' },
  { icon: <Handshake size={16} />, text: '200+ Hiring Partners' },
  { icon: <Trophy size={16} />, text: '98% Placement Rate' },
  { icon: <Star size={16} />, text: '4.8 / 5 Student Rating' },
]

export default function WhyUs() {
  return (
    <section style={{ padding: '60px 24px', background: '#fff' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ display: 'inline-block', background: 'var(--indigo-light)', color: 'var(--navy)', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', marginBottom: '16px' }}>WHY CHOOSE US</div>
          <h2 style={{ fontSize: 'clamp(28px, 5vw, 42px)', fontWeight: 800, color: 'var(--heading)', marginBottom: '14px' }}>What Makes ITQHub Different?</h2>
          <p style={{ fontSize: '16px', color: 'var(--muted)', maxWidth: '600px', margin: '0 auto 40px', lineHeight: 1.7 }}>We don't just teach — we transform careers with real-world skills, expert mentorship, and guaranteed placement support.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }} className="whyus-grid">
          {features.map(f => (
            <div key={f.title} className="card-lift" style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: '16px', padding: '24px' }}>
              <div className="icon-pop" style={{ width: '52px', height: '52px', borderRadius: '14px', background: 'var(--indigo-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--navy)', marginBottom: '16px' }}>{f.icon}</div>
              <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--heading)', marginBottom: '8px' }}>{f.title}</div>
              <div style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.7 }}>{f.desc}</div>
            </div>
          ))}
        </div>
        <style>{`
          @media (max-width: 900px) {
            .whyus-grid { grid-template-columns: repeat(2, 1fr) !important; }
          }
          @media (max-width: 560px) {
            .whyus-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
        <div style={{ background: 'var(--navy)', padding: '20px 24px', display: 'flex', justifyContent: 'center', gap: '24px', flexWrap: 'wrap', marginTop: '50px', borderRadius: '16px' }}>
          {bannerStats.map(s => (
            <div key={s.text} style={{ color: '#fff', fontSize: '14px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
              {s.icon} {s.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}