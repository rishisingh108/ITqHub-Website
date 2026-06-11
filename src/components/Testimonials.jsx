const testis = [
  { text: '"The DevOps program is extremely hands-on. We set up actual CI/CD pipelines and Kubernetes clusters. Got my first DevOps role with a 60% salary hike!"', stars: 5, name: 'Sneha Patel', role: 'DevOps Engineer @ HCL Technologies', salary: '11 LPA', course: 'DevOps', avatar: '👩' },
  { text: '"Exceptional quality of training. The Spring Boot and microservices content was exactly what companies are looking for. Got placed with a 45% salary hike!"', stars: 5, name: 'Kiran Babu', role: 'Java Developer @ Cognizant', salary: '9 LPA', course: 'Java Full Stack', avatar: '👨' },
  { text: '"The live campaign projects were the real deal. I ran actual Google Ads and built real SEO strategies. This helped me land my dream job at Swiggy."', stars: 4, name: 'Divya Nair', role: 'Digital Marketing Manager @ Swiggy', salary: '7 LPA', course: 'Digital Marketing', avatar: '👩' },
]

export default function Testimonials() {
  return (
    <section style={{ padding: '60px 24px', background: '#f8fafc' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ display: 'inline-block', background: '#e8f0fe', color: '#1a3c6e', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', marginBottom: '16px' }}>STUDENT SUCCESS STORIES</div>
          <h2 style={{ fontSize: 'clamp(28px, 5vw, 42px)', fontWeight: 800, color: '#0f2044', marginBottom: '14px' }}>What Our Students Say</h2>
          <p style={{ fontSize: '16px', color: '#64748b', maxWidth: '600px', margin: '0 auto 40px' }}>Real stories from real students who transformed their careers with ITQHub.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
          {testis.map(t => (
            <div key={t.name} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '24px' }}>
              <div style={{ fontSize: '32px', color: '#1a3c6e', fontFamily: 'Georgia,serif', lineHeight: 1, marginBottom: '12px' }}>"</div>
              <div style={{ fontSize: '14px', color: '#1e293b', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '16px' }}>{t.text}</div>
              <div style={{ color: '#f59e0b', marginBottom: '14px', fontSize: '16px' }}>{'★'.repeat(t.stars)}</div>
              <div style={{ height: '1px', background: '#f1f5f9', marginBottom: '14px' }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', flexShrink: 0 }}>{t.avatar}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '14px', color: '#0f2044' }}>{t.name}</div>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>{t.role}</div>
                </div>
                <div style={{ background: '#ecfdf5', color: '#10b981', fontWeight: 700, fontSize: '12px', padding: '3px 10px', borderRadius: '10px' }}>{t.salary}</div>
              </div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#f8fafc', border: '1px solid #e2e8f0', padding: '5px 10px', borderRadius: '8px', fontSize: '12px', marginTop: '10px' }}>📚 {t.course}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}