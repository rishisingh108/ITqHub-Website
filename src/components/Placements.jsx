import { BookOpen, ArrowRight, Building2, TrendingUp } from 'lucide-react'
import CountUp from './CountUp'

const placements = [
  { name: 'Rahul Verma', before: 'BPO Executive', after: 'Software Developer', company: 'TCS', salary: '6.5 LPA', course: 'Java Full Stack', avatar: '👨', hike: '120%' },
  { name: 'Sneha Patel', before: 'Data Entry Operator', after: 'Data Analyst', company: 'Accenture', salary: '7.2 LPA', course: 'Data Analyst', avatar: '👩', hike: '150%' },
  { name: 'Kiran Babu', before: 'Fresher', after: 'Java Developer', company: 'Cognizant', salary: '9 LPA', course: 'Java Full Stack', avatar: '👨', hike: '—' },
  { name: 'Divya Nair', before: 'Content Writer', after: 'Digital Marketing Manager', company: 'Swiggy', salary: '7 LPA', course: 'Digital Marketing', avatar: '👩', hike: '80%' },
  { name: 'Amit Sharma', before: 'Network Engineer', after: 'DevOps Engineer', company: 'HCL', salary: '11 LPA', course: 'DevOps', avatar: '👨', hike: '60%' },
  { name: 'Pooja Singh', before: 'Fresher', after: 'AWS Cloud Engineer', company: 'Wipro', salary: '8 LPA', course: 'AWS Cloud', avatar: '👩', hike: '—' },
]

export default function Placements() {
  return (
    <section style={{ padding: '60px 24px', background: '#f8fafc' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ display: 'inline-block', background: '#e8f0fe', color: '#1a3c6e', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', marginBottom: '16px' }}>PLACEMENT STORIES</div>
          <h2 style={{ fontSize: 'clamp(28px, 5vw, 42px)', fontWeight: 800, color: '#0f2044', marginBottom: '14px' }}>Real Students, Real Jobs</h2>
          <p style={{ fontSize: '16px', color: '#64748b', maxWidth: '600px', margin: '0 auto 40px', lineHeight: 1.7 }}>See how our students transformed their careers with ITQHub training.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          {placements.map(p => (
            <div key={p.name} className="card-lift" style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,.04)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: '#e8f0fe', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', flexShrink: 0 }}>{p.avatar}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '16px', color: '#0f2044' }}>{p.name}</div>
                  <div style={{ fontSize: '12px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}><BookOpen size={11} /> {p.course}</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', background: '#f8fafc', borderRadius: '12px', padding: '12px' }}>
                <div style={{ flex: 1, textAlign: 'center' }}>
                  <div style={{ fontSize: '11px', color: '#64748b', marginBottom: '4px', fontWeight: 600 }}>BEFORE</div>
                  <div style={{ fontSize: '13px', color: '#ef4444', fontWeight: 600 }}>{p.before}</div>
                </div>
                <ArrowRight size={18} color="#64748b" />
                <div style={{ flex: 1, textAlign: 'center' }}>
                  <div style={{ fontSize: '11px', color: '#64748b', marginBottom: '4px', fontWeight: 600 }}>AFTER</div>
                  <div style={{ fontSize: '13px', color: '#10b981', fontWeight: 600 }}>{p.after}</div>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>Company</div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#0f2044', display: 'flex', alignItems: 'center', gap: '4px' }}><Building2 size={13} /> {p.company}</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>Package</div>
                  <div style={{ fontSize: '16px', fontWeight: 800, color: '#1a3c6e' }}>{p.salary}</div>
                </div>
                {p.hike !== '—' && (
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '12px', color: '#64748b' }}>Hike</div>
                    <div style={{ background: '#ecfdf5', color: '#10b981', fontSize: '13px', fontWeight: 700, padding: '3px 10px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '3px' }}><TrendingUp size={12} /> {p.hike}</div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: '40px', background: '#1a3c6e', borderRadius: '16px', padding: '24px', display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '32px' }}>
          {[['5000+', 'Students Placed'], ['98%', 'Placement Rate'], ['200+', 'Hiring Partners'], ['₹12 LPA', 'Highest Package']].map(([num, label]) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '28px', fontWeight: 900, color: '#fff' }}><CountUp value={num} /></div>
              <div style={{ fontSize: '13px', color: 'rgba(255,255,255,.7)', marginTop: '4px' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}