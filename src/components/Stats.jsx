const stats = [
  { icon: '🎓', num: '5,000+', label: 'Students Placed', color: '#3b82f6', bg: '#eff6ff' },
  { icon: '🚀', num: '98%', label: 'Placement Rate', color: '#1a3c6e', bg: '#e8eef7' },
  { icon: '🤝', num: '200+', label: 'Hiring Partners', color: '#10b981', bg: '#ecfdf5' },
  { icon: '👨‍🏫', num: '50+', label: 'Expert Trainers', color: '#8b5cf6', bg: '#f5f3ff' },
  { icon: '🏆', num: '8+', label: 'Years Experience', color: '#f59e0b', bg: '#fffbeb' },
  { icon: '💻', num: '15+', label: 'Live Projects', color: '#ef4444', bg: '#fef2f2' },
]

const companies = ['TCS','Infosys','Wipro','Amazon','Cognizant','HCL','Accenture','IBM','Capgemini','Tech Mahindra']

export default function Stats() {
  return (
    <>
      <div style={{ background: '#fff', padding: '60px', display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
        {stats.map(s => (
          <div key={s.label} style={{
            background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px',
            padding: '28px 36px', textAlign: 'center', minWidth: '160px',
            boxShadow: '0 2px 8px rgba(0,0,0,.04)'
          }}>
            <div style={{
              width: '56px', height: '56px', borderRadius: '14px', background: s.bg,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '28px', margin: '0 auto 16px'
            }}>{s.icon}</div>
            <div style={{ fontSize: '36px', fontWeight: 800, color: s.color, marginBottom: '6px' }}>{s.num}</div>
            <div style={{ fontSize: '14px', color: '#64748b' }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ background: '#fff', padding: '20px 60px 50px', textAlign: 'center' }}>
        <div style={{ fontSize: '12px', letterSpacing: '2px', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', marginBottom: '20px' }}>
          Our Students Work At
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '12px' }}>
          {companies.map(c => (
            <div key={c} style={{
              border: '1.5px solid #e2e8f0', borderRadius: '10px',
              padding: '10px 22px', fontSize: '15px', fontWeight: 600
            }}>{c}</div>
          ))}
        </div>
      </div>
    </>
  )
}