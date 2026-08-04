import { BookOpen, TrendingUp } from 'lucide-react'
import tcsLogo from '../assets/logos/tcs.png'
import accentureLogo from '../assets/logos/accenture.svg'
import cognizantLogo from '../assets/logos/cognizant.png'
import hclLogo from '../assets/logos/hcl.png'
import wiproLogo from '../assets/logos/wipro.svg'
import rahulPhoto from '../assets/students/rahul-verma.jpg'
import snehaPhoto from '../assets/students/sneha-patel.jpg'
import kiranPhoto from '../assets/students/kiran-babu.jpg'
import divyaPhoto from '../assets/students/divya-nair.jpg'
import amitPhoto from '../assets/students/amit-sharma.webp'
import poojaPhoto from '../assets/students/pooja-singh.jpg'

const placements = [
  { name: 'Rahul Verma', photo: rahulPhoto, before: 'BPO Executive', after: 'Software Developer', company: 'TCS', logo: tcsLogo, salary: '6.5 LPA', course: 'Java Full Stack', hike: '120%' },
  { name: 'Sneha Patel', photo: snehaPhoto, before: 'Data Entry Operator', after: 'Data Analyst', company: 'Accenture', logo: accentureLogo, salary: '7.2 LPA', course: 'Data Analyst', hike: '150%' },
  { name: 'Kiran Babu', photo: kiranPhoto, before: 'Fresher', after: 'Java Developer', company: 'Cognizant', logo: cognizantLogo, salary: '9 LPA', course: 'Java Full Stack', hike: '150%' },
  { name: 'Divya Nair', photo: divyaPhoto, before: 'Content Writer', after: 'Digital Marketing Manager', company: 'Swiggy', logo: null, salary: '7 LPA', course: 'Digital Marketing', hike: '80%' },
  { name: 'Amit Sharma', photo: amitPhoto, before: 'Network Engineer', after: 'DevOps Engineer', company: 'HCL', logo: hclLogo, salary: '11 LPA', course: 'DevOps', hike: '60%' },
  { name: 'Pooja Singh', photo: poojaPhoto, before: 'Fresher', after: 'AWS Cloud Engineer', company: 'Wipro', logo: wiproLogo, salary: '8 LPA', course: 'AWS Cloud', hike: '90%' },
]

export default function Placements() {
  return (
    <section className="section-dark" style={{ padding: '60px 24px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center' }}>
          <div className="badge" style={{ background: 'rgba(79,70,229,.18)', color: '#a5b4fc' }}>CAREER TRANSFORMATIONS</div>
          <h2 style={{ fontFamily: 'var(--font-display)', textAlign: 'center', fontSize: 'clamp(28px, 5vw, 42px)', fontWeight: 800, color: '#fff', marginBottom: '40px' }}>Real Students, Real Jobs</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }} className="placements-grid">
          {placements.map(p => (
            <div key={p.name} className="card-lift" style={{ background: 'var(--ink-soft)', border: '1px solid rgba(255,255,255,.08)', borderRadius: 'var(--radius-lg)', padding: '24px', display: 'flex', flexDirection: 'column' }}>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <img src={p.photo} alt={p.name} style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '15px', color: '#fff' }}>{p.name}</div>
                  <div style={{ fontSize: '11px', color: 'rgba(255,255,255,.55)', display: 'flex', alignItems: 'center', gap: '4px' }}><BookOpen size={10} /> {p.course}</div>
                </div>
              </div>

              <div style={{ background: 'rgba(255,255,255,.06)', padding: '12px', borderRadius: 'var(--radius-sm)', fontSize: '12px', marginBottom: '16px' }}>
                <div style={{ color: 'rgba(255,255,255,.6)' }}>Before: <span style={{ color: '#f87171', fontWeight: 600 }}>{p.before}</span></div>
                <div style={{ color: '#34d399', fontWeight: 700, marginTop: '4px' }}>&rarr; After: {p.after}</div>
              </div>

              <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ width: '100px', height: '35px', display: 'flex', alignItems: 'center', background: '#fff', borderRadius: 'var(--radius-sm)', padding: '4px 8px' }}>
                  {p.logo ? (
                    <img src={p.logo} alt={p.company} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  ) : (
                    <span style={{ fontWeight: 700, fontSize: '14px', color: 'var(--heading)' }}>{p.company}</span>
                  )}
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '14px', fontWeight: 800, color: '#fff' }}>{p.salary}</div>
                  <div style={{ fontSize: '11px', color: '#34d399', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '3px', justifyContent: 'flex-end' }}><TrendingUp size={10} /> {p.hike} hike</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <style>{`
          @media (max-width: 900px) { .placements-grid { grid-template-columns: repeat(2, 1fr) !important; } }
          @media (max-width: 560px) { .placements-grid { grid-template-columns: 1fr !important; } }
        `}</style>
      </div>
    </section>
  )
}
