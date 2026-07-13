import { BookOpen, TrendingUp } from 'lucide-react'

const placements = [
  { name: 'Rahul Verma', before: 'BPO Executive', after: 'Software Developer', company: 'TCS', logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg', salary: '6.5 LPA', course: 'Java Full Stack', hike: '120%' },
  { name: 'Sneha Patel', before: 'Data Entry Operator', after: 'Data Analyst', company: 'Accenture', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg', salary: '7.2 LPA', course: 'Data Analyst', hike: '150%' },
  { name: 'Kiran Babu', before: 'Fresher', after: 'Java Developer', company: 'Cognizant', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Cognizant_logo.svg', salary: '9 LPA', course: 'Java Full Stack', hike: '150%' },
  { name: 'Divya Nair', before: 'Content Writer', after: 'Digital Marketing Manager', company: 'Swiggy', logo: 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Swiggy_logo.svg', salary: '7 LPA', course: 'Digital Marketing', hike: '80%' },
  { name: 'Amit Sharma', before: 'Network Engineer', after: 'DevOps Engineer', company: 'HCL', logo: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/HCL_Technologies_logo.svg', salary: '11 LPA', course: 'DevOps', hike: '60%' },
  { name: 'Pooja Singh', before: 'Fresher', after: 'AWS Cloud Engineer', company: 'Wipro', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Wipro_Primary_Logo_Color_RGB.svg', salary: '8 LPA', course: 'AWS Cloud', hike: '90%' },
]

export default function Placements() {
  return (
    <section style={{ padding: '60px 24px', background: '#f8fafc' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', fontSize: '36px', fontWeight: 800, color: '#0f2044', marginBottom: '40px' }}>Real Students, Real Jobs</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
          {placements.map(p => (
            <div key={p.name} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '24px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column' }}>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>👤</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '15px' }}>{p.name}</div>
                  <div style={{ fontSize: '11px', color: '#64748b' }}><BookOpen size={10} style={{ display: 'inline' }} /> {p.course}</div>
                </div>
              </div>

              <div style={{ background: '#f1f5f9', padding: '12px', borderRadius: '10px', fontSize: '12px', marginBottom: '16px' }}>
                <div style={{ color: '#64748b' }}>Before: <span style={{ color: '#ef4444', fontWeight: 600 }}>{p.before}</span></div>
                <div style={{ color: '#10b981', fontWeight: 700, marginTop: '4px' }}>→ After: {p.after}</div>
              </div>

              <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                {/* Logo Area: Fallback handled with a simple span if img fails */}
                <div style={{ width: '100px', height: '35px', display: 'flex', alignItems: 'center' }}>
                  <img 
                    src={p.logo} 
                    alt={p.company} 
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                    onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'block';
                    }}
                  />
                  <span style={{ display: 'none', fontWeight: 700, fontSize: '14px', color: '#334155' }}>{p.company}</span>
                </div>
                
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '14px', fontWeight: 800 }}>{p.salary}</div>
                  <div style={{ fontSize: '11px', color: '#059669', fontWeight: 700 }}><TrendingUp size={10} style={{ display: 'inline' }} /> {p.hike} hike</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}