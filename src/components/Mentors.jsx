import { Clock } from 'lucide-react'
import tcsLogo from '../assets/logos/tcs.png'
import hclLogo from '../assets/logos/hcl.png'
import cognizantLogo from '../assets/logos/cognizant.png'

import rajeshImg from '../assets/rajesh.png'
import priyaImg from '../assets/priya.png'
import vikramImg from '../assets/vikram.png'
import anitaImg from '../assets/anita.png'
import sureshImg from '../assets/suresh.png'
import meeraImg from '../assets/meera.png'
import arjunImg from '../assets/arjun.png'
import kavitaImg from '../assets/kavita.png'

const mentors = [
  { name: 'Rajesh Kumar', role: 'Data Science Lead', companyLogo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg', exp: '10+ Years', avatar: rajeshImg, skills: ['Python', 'ML', 'AI'], bg: '#e8f0fe' },
  { name: 'Priya Sharma', role: 'Full Stack Developer', companyLogo: tcsLogo, exp: '8+ Years', avatar: priyaImg, skills: ['React', 'Node.js', 'MongoDB'], bg: '#ecfdf5' },
  { name: 'Vikram Singh', role: 'DevOps Engineer', companyLogo: 'https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg', exp: '9+ Years', avatar: vikramImg, skills: ['Docker', 'Kubernetes', 'AWS'], bg: '#fff7ed' },
  { name: 'Anita Reddy', role: 'Salesforce Architect', companyLogo: cognizantLogo, exp: '11+ Years', avatar: anitaImg, skills: ['Salesforce', 'APEX', 'LWC'], bg: '#f5f3ff' },
  { name: 'Suresh Babu', role: 'Java Backend Expert', companyLogo: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Wipro_Primary_Logo_Color_RGB.svg', exp: '12+ Years', avatar: sureshImg, skills: ['Java', 'Spring Boot', 'Microservices'], bg: '#fef2f2' },
  { name: 'Meera Nair', role: 'Digital Marketing Head', companyLogo: hclLogo, exp: '7+ Years', avatar: meeraImg, skills: ['SEO', 'Google Ads', 'Analytics'], bg: '#f0fdf4' },
  { name: 'Arjun Menon', role: 'Cloud Solutions Architect', companyLogo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg', exp: '9+ Years', avatar: arjunImg, skills: ['AWS', 'Azure', 'Terraform'], bg: '#eff6ff' },
  { name: 'Kavita Iyer', role: 'AI/ML Engineer', companyLogo: 'https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg', exp: '8+ Years', avatar: kavitaImg, skills: ['TensorFlow', 'NLP', 'GenAI'], bg: '#fdf4ff' },
]

const trainerCompanies = [
  { name: 'TCS', logo: tcsLogo, maxHeight: '30px', maxWidth: '90px' },
  { name: 'Infosys', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg', maxHeight: '26px', maxWidth: '110px' },
  { name: 'Wipro', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Wipro_Primary_Logo_Color_RGB.svg', maxHeight: '28px', maxWidth: '90px' },
  { name: 'Amazon', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg', maxHeight: '26px', maxWidth: '100px' },
  { name: 'Cognizant', logo: cognizantLogo, maxHeight: '45px', maxWidth: '140px' },
  { name: 'HCL', logo: hclLogo, maxHeight: '55px', maxWidth: '160px' },
  { name: 'Accenture', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg', maxHeight: '30px', maxWidth: '110px' },
  { name: 'IBM', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg', maxHeight: '30px', maxWidth: '80px' },
]

export default function Mentors() {
  return (
    <section style={{ padding: '60px 24px', background: '#fff' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ display: 'inline-block', background: '#e8f0fe', color: '#1a3c6e', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', marginBottom: '16px' }}>OUR MENTORS</div>
          <h2 style={{ fontSize: 'clamp(28px, 5vw, 42px)', fontWeight: 800, color: '#0f2044', marginBottom: '14px' }}>Learn From Industry Experts</h2>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginTop: '40px' }} className="mentors-grid">
          {mentors.map(m => (
            <div key={m.name} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '20px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,.04)' }}>
              <div style={{ width: '100px', height: '100px', borderRadius: '50%', overflow: 'hidden', margin: '0 auto 14px', border: '3px solid #f1f5f9' }}>
                <img src={m.avatar} alt={m.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ fontSize: '16px', fontWeight: 700, color: '#0f2044', marginBottom: '4px' }}>{m.name}</div>
              <div style={{ fontSize: '13px', color: '#1a3c6e', fontWeight: 600, marginBottom: '10px' }}>{m.role}</div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '12px' }}>
                <img src={m.companyLogo} alt="company logo" style={{ height: '20px', maxWidth: '70px', objectFit: 'contain' }} />
                <span style={{ fontSize: '12px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={11} /> {m.exp}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '5px' }}>
                {m.skills.map(s => <span key={s} style={{ background: '#f1f5f9', color: '#334155', fontSize: '11px', fontWeight: 600, padding: '3px 9px', borderRadius: '20px' }}>{s}</span>)}
              </div>
            </div>
          ))}
        </div>
        
        <style>{`
          @media (max-width: 1024px) { .mentors-grid { grid-template-columns: repeat(2, 1fr) !important; } }
          @media (max-width: 560px) { .mentors-grid { grid-template-columns: 1fr !important; } }
        `}</style>

        <div style={{ marginTop: '40px', textAlign: 'center' }}>
          <div style={{ fontSize: '12px', letterSpacing: '2px', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', marginBottom: '24px' }}>Our Trainers Come From</div>
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '24px', maxWidth: '1100px', margin: '0 auto', alignItems: 'center' }}>
            {trainerCompanies.map((c) => (
              <div key={c.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '10px 20px', border: '1.5px solid #e2e8f0', borderRadius: '12px', background: '#fff', minWidth: '120px', height: '70px' }}>
                <img
                  src={c.logo}
                  alt={c.name}
                  style={{ maxHeight: c.maxHeight || '28px', maxWidth: c.maxWidth || '100px', objectFit: 'contain', transition: 'all 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                  onError={e => {
                    e.currentTarget.style.display = 'none'
                    e.currentTarget.nextSibling.style.display = 'block'
                  }}
                />
                <span style={{ display: 'none', fontSize: '13px', fontWeight: 700, color: '#0f2044' }}>{c.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}