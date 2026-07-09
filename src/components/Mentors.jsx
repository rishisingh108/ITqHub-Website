import { Building2, Clock } from 'lucide-react'

const mentors = [
  { name: 'Rajesh Kumar', role: 'Data Science Lead', company: 'Currently at Amazon', exp: '10+ Years', avatar: '👨‍💻', skills: ['Python', 'ML', 'AI'], bg: '#e8f0fe' },
  { name: 'Priya Sharma', role: 'Full Stack Developer', company: 'Currently at TCS', exp: '8+ Years', avatar: '👩‍💻', skills: ['React', 'Node.js', 'MongoDB'], bg: '#ecfdf5' },
  { name: 'Vikram Singh', role: 'DevOps Engineer', company: 'Currently at Infosys', exp: '9+ Years', avatar: '👨‍🔧', skills: ['Docker', 'Kubernetes', 'AWS'], bg: '#fff7ed' },
  { name: 'Anita Reddy', role: 'Salesforce Architect', company: 'Currently at Cognizant', exp: '11+ Years', avatar: '👩‍💼', skills: ['Salesforce', 'APEX', 'LWC'], bg: '#f5f3ff' },
  { name: 'Suresh Babu', role: 'Java Backend Expert', company: 'Currently at Wipro', exp: '12+ Years', avatar: '👨‍🏫', skills: ['Java', 'Spring Boot', 'Microservices'], bg: '#fef2f2' },
  { name: 'Meera Nair', role: 'Digital Marketing Head', company: 'Currently at HCL', exp: '7+ Years', avatar: '👩‍🎨', skills: ['SEO', 'Google Ads', 'Analytics'], bg: '#f0fdf4' },
]

export default function Mentors() {
  return (
    <section style={{ padding: '60px 24px', background: '#fff' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ display: 'inline-block', background: '#e8f0fe', color: '#1a3c6e', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', marginBottom: '16px' }}>OUR MENTORS</div>
          <h2 style={{ fontSize: 'clamp(28px, 5vw, 42px)', fontWeight: 800, color: '#0f2044', marginBottom: '14px' }}>Learn From Industry Experts</h2>
          <p style={{ fontSize: '16px', color: '#64748b', maxWidth: '700px', margin: '0 auto 8px', lineHeight: 1.7 }}>All trainers are currently working professionals from top MNC companies.</p>
          <p style={{ fontSize: '14px', color: '#64748b', maxWidth: '600px', margin: '0 auto 40px', lineHeight: 1.7 }}>5000+ Working Professionals, Students, and Job Seekers Trained.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
          {mentors.map(m => (
            <div key={m.name} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '24px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,.04)', transition: 'transform .2s, box-shadow .2s' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,.1)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,.04)' }}>
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: m.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '40px', margin: '0 auto 16px', border: '3px solid #e2e8f0' }}>{m.avatar}</div>
              <div style={{ fontSize: '18px', fontWeight: 700, color: '#0f2044', marginBottom: '4px' }}>{m.name}</div>
              <div style={{ fontSize: '14px', color: '#1a3c6e', fontWeight: 600, marginBottom: '8px' }}>{m.role}</div>
              <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Building2 size={12} /> {m.company}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={12} /> {m.exp}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '6px' }}>
                {m.skills.map(s => <span key={s} style={{ background: '#e8f0fe', color: '#1a3c6e', fontSize: '12px', fontWeight: 600, padding: '4px 10px', borderRadius: '20px' }}>{s}</span>)}
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: '40px', textAlign: 'center' }}>
          <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>Our Trainers Come From</p>
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '12px' }}>
            {['TCS', 'Infosys', 'Wipro', 'Amazon', 'Cognizant', 'HCL', 'Accenture', 'IBM'].map(c => (
              <div key={c} style={{ border: '1.5px solid #e2e8f0', borderRadius: '10px', padding: '8px 18px', fontSize: '14px', fontWeight: 700, color: '#0f2044' }}>{c}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}