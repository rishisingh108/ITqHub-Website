import { Clock, Building2 } from 'lucide-react'
import tcsLogo from '../assets/logos/tcs.png'
import capgeminiLogo from '../assets/logos/capgemini.png'

const mentors = [
  { name: 'Chakradhar', role: 'Salesforce Consultant', exp: '8+ Years', company: null, avatar: 'https://api.dicebear.com/9.x/micah/svg?seed=Chakradhar', bg: '#f5f3ff' },
  { name: 'Phani Chaganti', role: 'Salesforce Consultant', exp: '8+ Years', company: null, avatar: 'https://api.dicebear.com/9.x/micah/svg?seed=PhaniChaganti', bg: '#eff6ff' },
  { name: 'Jai Yadav', role: 'Salesforce Consultant', exp: '6+ Years', company: null, avatar: 'https://api.dicebear.com/9.x/micah/svg?seed=JaiYadav', bg: '#fff7ed' },
  { name: 'Paul', role: 'Java Developer', exp: '8+ Years', company: 'Infosys', companyLogo: 'https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg', logoSize: '80px', avatar: 'https://api.dicebear.com/9.x/micah/svg?seed=Paul', bg: '#ecfdf5' },
  { name: 'Nandhini Chakravarty', role: 'UI/UX Designer', exp: '13+ Years', company: 'Capgemini', companyLogo: capgeminiLogo, logoSize: '65px', avatar: 'https://api.dicebear.com/9.x/micah/svg?seed=NandhiniChakravarty', bg: '#fdf4ff' },
  { name: 'Shivani', role: 'Data Analyst', exp: '5+ Years', company: null, avatar: 'https://api.dicebear.com/9.x/micah/svg?seed=Shivani', bg: '#fef2f2' },
  { name: 'Venu Kankipati', role: 'Project Manager', exp: null, company: 'IBM', companyLogo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg', logoSize: '55px', avatar: 'https://api.dicebear.com/9.x/micah/svg?seed=VenuKankipati', bg: '#eff6ff' },
  { name: 'Nivas', role: 'Testing', exp: '9+ Years', company: 'TCS', companyLogo: tcsLogo, logoSize: '55px', avatar: 'https://api.dicebear.com/9.x/micah/svg?seed=Nivas', bg: '#f0fdf4' },
  { name: 'Kevin', role: 'Java Developer', exp: '6+ Years', company: 'Capgemini', companyLogo: capgeminiLogo, logoSize: '65px', avatar: 'https://api.dicebear.com/9.x/micah/svg?seed=Kevin', bg: '#f5f3ff' },
  { name: 'Manikanta', role: 'Java Full Stack Developer', exp: '13+ Years', company: 'Accenture', companyLogo: 'https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg', logoSize: '75px', avatar: 'https://api.dicebear.com/9.x/micah/svg?seed=Manikanta', bg: '#fff7ed' },
  { name: 'Satya Sai', role: 'SAP Developer', exp: '8+ Years', company: 'CGI', companyLogo: null, avatar: 'https://api.dicebear.com/9.x/micah/svg?seed=SatyaSai', bg: '#ecfdf5' },
  { name: 'Akansha', role: null, exp: '12+ Years', company: 'Wipro', companyLogo: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Wipro_Primary_Logo_Color_RGB.svg', logoSize: '60px', avatar: 'https://api.dicebear.com/9.x/micah/svg?seed=Akansha', bg: '#fdf4ff' },
  { name: 'Srikanth', role: 'DevOps Trainer', exp: '8+ Years', company: 'Deloitte', companyLogo: 'https://dl.svgcdn.com/svg/simple-icons/deloitte.svg', logoSize: '65px', avatar: 'https://api.dicebear.com/9.x/micah/svg?seed=Srikanth', bg: '#fef2f2' },
  { name: 'Sagar', role: 'AWS DevOps – Assistant Manager', exp: '8+ Years', company: null, avatar: 'https://api.dicebear.com/9.x/micah/svg?seed=Sagar', bg: '#eff6ff' },
  { name: 'Srinivas Yatham', role: 'Medical Coding QA Manager', exp: '12+ Years', company: 'Wipro', companyLogo: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Wipro_Primary_Logo_Color_RGB.svg', logoSize: '60px', avatar: 'https://api.dicebear.com/9.x/micah/svg?seed=SrinivasYatham', bg: '#f0fdf4' },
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
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }} className="mentors-grid">
          {mentors.map(m => (
            <div key={m.name} className="card-lift" style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '22px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,.04)' }}>
              <div className="avatar-pop" style={{ width: '76px', height: '76px', borderRadius: '50%', background: m.bg, overflow: 'hidden', margin: '0 auto 14px', border: '3px solid #e2e8f0' }}>
                <img src={m.avatar} alt={m.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ fontSize: '16px', fontWeight: 700, color: '#0f2044', marginBottom: '4px' }}>{m.name}</div>
              {m.role && <div style={{ fontSize: '13px', color: '#1a3c6e', fontWeight: 600, marginBottom: '10px' }}>{m.role}</div>}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
                {m.company ? (
                  m.companyLogo ? (
                    <img src={m.companyLogo} alt={m.company} style={{ maxHeight: '20px', maxWidth: m.logoSize || '70px', objectFit: 'contain' }} />
                  ) : (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', fontWeight: 700, color: '#0f2044' }}><Building2 size={12} /> {m.company}</span>
                  )
                ) : null}
                {m.exp && (
                  <span style={{ fontSize: '12px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={11} /> {m.exp}</span>
                )}
              </div>
            </div>
          ))}
        </div>
        <style>{`
          @media (max-width: 900px) { .mentors-grid { grid-template-columns: repeat(2, 1fr) !important; } }
          @media (max-width: 560px) { .mentors-grid { grid-template-columns: 1fr !important; } }
        `}</style>

        <div style={{ marginTop: '40px', textAlign: 'center' }}>
          <div style={{ fontSize: '12px', letterSpacing: '2px', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', marginBottom: '24px' }}>Our Trainers Come From</div>
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '24px', maxWidth: '1100px', margin: '0 auto', alignItems: 'center' }}>
            {[
              { name: 'TCS', logo: tcsLogo, maxHeight: '30px', maxWidth: '90px' },
              { name: 'Infosys', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg', maxHeight: '26px', maxWidth: '110px' },
              { name: 'Wipro', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Wipro_Primary_Logo_Color_RGB.svg', maxHeight: '28px', maxWidth: '90px' },
              { name: 'Capgemini', logo: capgeminiLogo, maxHeight: '50px', maxWidth: '140px' },
              { name: 'Accenture', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg', maxHeight: '30px', maxWidth: '110px' },
              { name: 'IBM', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg', maxHeight: '30px', maxWidth: '80px' },
              { name: 'Deloitte', logo: 'https://dl.svgcdn.com/svg/simple-icons/deloitte.svg', maxHeight: '28px', maxWidth: '100px' },
              { name: 'CGI', logo: null, maxHeight: '28px', maxWidth: '100px' },
            ].map((c) => (
              <div key={c.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '10px 20px', border: '1.5px solid #e2e8f0', borderRadius: '12px', background: '#fff', minWidth: '120px', height: '70px' }}>
                {c.logo ? (
                  <img
                    src={c.logo}
                    alt={c.name}
                    style={{ maxHeight: c.maxHeight, maxWidth: c.maxWidth, objectFit: 'contain', transition: 'all 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                    onError={e => { e.currentTarget.style.display = 'none'; e.currentTarget.nextSibling.style.display = 'block' }}
                  />
                ) : null}
                <span style={{ display: c.logo ? 'none' : 'block', fontSize: '14px', fontWeight: 700, color: '#0f2044' }}>{c.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
