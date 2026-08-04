import { BookOpen, CalendarCheck, Code2, BriefcaseBusiness } from 'lucide-react'

const steps = [
  { num: '01', icon: <BookOpen size={24} />, title: 'Choose a Course', desc: 'Browse 8+ industry-relevant programs and pick the one aligned with your career goals.' },
  { num: '02', icon: <CalendarCheck size={24} />, title: 'Book a Free Demo', desc: 'Attend a free demo session with our expert trainers before making any commitment.' },
  { num: '03', icon: <Code2 size={24} />, title: 'Learn & Build', desc: 'Attend live classes, work on real projects, and build a portfolio that stands out.' },
  { num: '04', icon: <BriefcaseBusiness size={24} />, title: 'Get Placed', desc: 'Our placement team connects you with 200+ hiring partners for interviews and job offers.' },
]

export default function HowItWorks() {
  return (
    <section style={{ padding: '60px 24px', background: 'var(--bg)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ display: 'inline-block', background: 'var(--indigo-light)', color: 'var(--navy)', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', marginBottom: '16px' }}>HOW IT WORKS</div>
          <h2 style={{ fontSize: 'clamp(28px, 5vw, 42px)', fontWeight: 800, color: 'var(--heading)', marginBottom: '40px' }}>Your Journey to a New Career</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
          {steps.map(s => (
            <div key={s.num} className="card-lift" style={{ textAlign: 'center', padding: '20px', borderRadius: '16px' }}>
              <div className="icon-pop" style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--navy)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', flexDirection: 'column', gap: '2px' }}>
                {s.icon}
              </div>
              <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--indigo)', marginBottom: '6px', letterSpacing: '1px' }}>STEP {s.num}</div>
              <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--heading)', marginBottom: '8px' }}>{s.title}</div>
              <div style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.6 }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}