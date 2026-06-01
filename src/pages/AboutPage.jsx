export default function AboutPage() {
  return (
    <div style={{ minHeight: '80vh', background: '#f8fafc', padding: '80px 60px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
        <div style={{ display: 'inline-block', background: '#e8f0fe', color: '#1a3c6e', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', marginBottom: '16px' }}>ABOUT US</div>
        <h2 style={{ fontSize: '42px', fontWeight: 800, color: '#0f2044', marginBottom: '20px' }}>About ITQHub</h2>
        <p style={{ fontSize: '17px', color: '#64748b', lineHeight: 1.8, marginBottom: '40px' }}>
          ITQHub is Hyderabad's #1 IT Training Institute, empowering 5000+ students with industry-relevant skills, hands-on training, and 100% placement support. Our expert trainers bring real-world experience from top companies like TCS, Infosys, Amazon, and Google.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '24px', marginTop: '40px' }}>
          {[['🎯', 'Our Mission', 'To bridge the gap between education and industry by providing practical, job-ready IT training.'],
            ['👁️', 'Our Vision', 'To become India\'s most trusted tech training platform with 100% placement guarantee.'],
            ['💡', 'Our Approach', 'Hands-on projects, live sessions, expert mentorship, and dedicated placement support.']
          ].map(([icon, title, desc]) => (
            <div key={title} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '30px', textAlign: 'left' }}>
              <div style={{ fontSize: '36px', marginBottom: '16px' }}>{icon}</div>
              <div style={{ fontSize: '18px', fontWeight: 700, color: '#0f2044', marginBottom: '10px' }}>{title}</div>
              <div style={{ fontSize: '14px', color: '#64748b', lineHeight: 1.7 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}