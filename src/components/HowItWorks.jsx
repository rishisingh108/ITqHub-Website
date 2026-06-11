const steps = [
  { num: '01', title: 'Choose a Course', desc: 'Browse 8+ industry-relevant programs and pick the one aligned with your career goals.' },
  { num: '02', title: 'Book a Free Demo', desc: 'Attend a free demo session with our expert trainers before making any commitment.' },
  { num: '03', title: 'Learn & Build', desc: 'Attend live classes, work on real projects, and build a portfolio that stands out.' },
  { num: '04', title: 'Get Placed', desc: 'Our placement team connects you with 200+ hiring partners for interviews and job offers.' },
]

export default function HowItWorks() {
  return (
    <section style={{ padding: '60px 24px', background: '#f8fafc' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ display: 'inline-block', background: '#e8f0fe', color: '#1a3c6e', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', marginBottom: '16px' }}>HOW IT WORKS</div>
          <h2 style={{ fontSize: 'clamp(28px, 5vw, 42px)', fontWeight: 800, color: '#0f2044', marginBottom: '40px' }}>Your Journey to a New Career</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
          {steps.map((s, i) => (
            <div key={s.num} style={{ textAlign: 'center', padding: '20px' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#1a3c6e', color: '#fff', fontSize: '18px', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>{s.num}</div>
              <div style={{ fontSize: '16px', fontWeight: 700, color: '#0f2044', marginBottom: '8px' }}>{s.title}</div>
              <div style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.6 }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}