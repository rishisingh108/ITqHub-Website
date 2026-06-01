const steps = [
  { num: '01', title: 'Choose a Course', desc: 'Browse 8+ industry-relevant programs and pick the one aligned with your career goals.' },
  { num: '02', title: 'Book a Free Demo', desc: 'Attend a free demo session with our expert trainers before making any commitment.' },
  { num: '03', title: 'Learn & Build', desc: 'Attend live classes, work on real projects, and build a portfolio that stands out.' },
  { num: '04', title: 'Get Placed', desc: 'Our placement team connects you with 200+ hiring partners for interviews and job offers.' },
]

export default function HowItWorks() {
  return (
    <section style={{ padding: '80px 60px', background: '#f8fafc' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ display: 'inline-block', background: '#e8f0fe', color: '#1a3c6e', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', letterSpacing: '1px', marginBottom: '16px' }}>HOW IT WORKS</div>
        <h2 style={{ fontSize: '42px', fontWeight: 800, color: '#0f2044', marginBottom: '50px' }}>Your Journey to a New Career</h2>
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'center', gap: '0' }}>
        {steps.map((s, i) => (
          <>
            <div key={s.num} style={{ textAlign: 'center', flex: 1, maxWidth: '240px' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: '#1a3c6e', color: '#fff', fontSize: '20px', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>{s.num}</div>
              <div style={{ fontSize: '16px', fontWeight: 700, color: '#0f2044', marginBottom: '8px' }}>{s.title}</div>
              <div style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.6, padding: '0 16px' }}>{s.desc}</div>
            </div>
            {i < steps.length - 1 && (
              <div style={{ flex: 1, height: '3px', background: '#1a3c6e', marginTop: '30px', maxWidth: '80px' }} />
            )}
          </>
        ))}
      </div>
    </section>
  )
}