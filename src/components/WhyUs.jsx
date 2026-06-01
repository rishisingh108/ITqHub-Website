const features = [
  { icon: '🏆', title: 'Industry Expert Trainers', desc: 'All our trainers are working professionals with 8+ years of real-world experience from top companies like TCS, Infosys, Google, Amazon.' },
  { icon: '💼', title: '100% Job Assistance', desc: 'Dedicated placement team connects you with 200+ hiring partners. Resume building, mock interviews, and referrals included.' },
  { icon: '🔧', title: 'Project-Based Learning', desc: 'Every course includes 3-5 real-world projects. Build a portfolio that impresses employers from day one.' },
  { icon: '📅', title: 'Flexible Batch Timings', desc: 'Weekend, weekday, morning, and evening batches. Learn at your pace without disrupting your current schedule.' },
  { icon: '🎯', title: 'Certification Programs', desc: 'Get industry-recognized certifications that validate your skills and boost your profile in the job market.' },
  { icon: '♾️', title: 'Lifetime Access', desc: 'Access to recorded sessions, course materials, and alumni network forever. Learning never stops at ITQHub.' },
]

export default function WhyUs() {
  return (
    <section style={{ padding: '80px 60px', background: '#fff' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ display: 'inline-block', background: '#e8f0fe', color: '#1a3c6e', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', letterSpacing: '1px', marginBottom: '16px' }}>WHY CHOOSE US</div>
        <h2 style={{ fontSize: '42px', fontWeight: 800, color: '#0f2044', marginBottom: '14px' }}>What Makes ITQHub Different?</h2>
        <p style={{ fontSize: '16px', color: '#64748b', maxWidth: '600px', margin: '0 auto 50px', lineHeight: 1.7 }}>We don't just teach — we transform careers with real-world skills, expert mentorship, and guaranteed placement support.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '20px' }}>
        {features.map(f => (
          <div key={f.title} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '30px' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: '#e8f0fe', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '30px', marginBottom: '18px' }}>{f.icon}</div>
            <div style={{ fontSize: '17px', fontWeight: 700, color: '#0f2044', marginBottom: '10px' }}>{f.title}</div>
            <div style={{ fontSize: '14px', color: '#64748b', lineHeight: 1.7 }}>{f.desc}</div>
          </div>
        ))}
      </div>

      {/* Stats Banner */}
      <div style={{ background: '#1a3c6e', padding: '24px 60px', display: 'flex', justifyContent: 'center', gap: '60px', flexWrap: 'wrap', marginTop: '60px', borderRadius: '16px' }}>
        {['🎓 5000+ Students Trained', '🤝 200+ Hiring Partners', '🏆 98% Placement Rate', '⭐ 4.8 / 5 Student Rating'].map(s => (
          <div key={s} style={{ color: '#fff', fontSize: '15px', fontWeight: 600 }}>{s}</div>
        ))}
      </div>
    </section>
  )
}