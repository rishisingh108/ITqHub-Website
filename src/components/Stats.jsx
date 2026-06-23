import tcsLogo from '../assets/logos/tcs.png'
import capgeminiLogo from '../assets/logos/capgemini.png'
import techMahindraLogo from '../assets/logos/techmahindra.png'
import hclLogo from '../assets/logos/hcl.png'
// 1. Cognizant logo import add kiya
import cognizantLogo from '../assets/logos/cognizant.png'

const stats = [
  { icon: '🎓', num: '5,000+', label: 'Students Placed', color: '#3b82f6', bg: '#eff6ff' },
  { icon: '🚀', num: '98%', label: 'Placement Rate', color: '#1a3c6e', bg: '#e8f0fe' },
  { icon: '🤝', num: '200+', label: 'Hiring Partners', color: '#10b981', bg: '#ecfdf5' },
  { icon: '👨‍🏫', num: '50+', label: 'Expert Trainers', color: '#8b5cf6', bg: '#f5f3ff' },
  { icon: '🏆', num: '8+', label: 'Years Experience', color: '#f59e0b', bg: '#fffbeb' },
  { icon: '💻', num: '15+', label: 'Live Projects', color: '#ef4444', bg: '#fef2f2' },
]

const companies = [
  { name: 'TCS', logo: tcsLogo },
  { name: 'Infosys', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg' },
  { name: 'Wipro', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Wipro_Primary_Logo_Color_RGB.svg' },
  { name: 'Amazon', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' },
  // 2. Cognizant array element URL se local asset me replace kiya aur size add ki
  { name: 'Cognizant', logo: cognizantLogo, size: '140px' },
  { name: 'HCL', logo: hclLogo, size: '140px'},
  { name: 'Accenture', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg' },
  { name: 'IBM', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg' },
  { name: 'Capgemini', logo: capgeminiLogo, size: '150px' },
  { name: 'Tech Mahindra', logo: techMahindraLogo },
]

export default function Stats() {
  return (
    <>
      <div style={{ background: '#fff', padding: '40px 24px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '16px',
            maxWidth: '1200px',
            margin: '0 auto',
          }}
        >
          {stats.map((s) => (
            <div
              key={s.label}
              style={{
                background: '#fff',
                border: '1px solid #e2e8f0',
                borderRadius: '16px',
                padding: '20px',
                textAlign: 'center',
                boxShadow: '0 2px 8px rgba(0,0,0,.04)',
              }}
            >
              <div
                style={{
                  width: '48px',
                  // 3. Stats icon container ki height wapas '48px' ki
                  height: '48px',
                  borderRadius: '12px',
                  background: s.bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  margin: '0 auto 12px',
                }}
              >
                {s.icon}
              </div>

              <div
                style={{
                  fontSize: '28px',
                  fontWeight: 800,
                  color: s.color,
                  marginBottom: '4px',
                }}
              >
                {s.num}
              </div>

              <div style={{ fontSize: '12px', color: '#64748b' }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          background: '#fff',
          padding: '20px 24px 40px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontSize: '12px',
            letterSpacing: '2px',
            color: '#64748b',
            fontWeight: 600,
            textTransform: 'uppercase',
            marginBottom: '24px',
          }}
        >
          Our Students Work At
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '24px',
            maxWidth: '1100px',
            margin: '0 auto',
            alignItems: 'center',
          }}
        >
          {companies.map((c) => (
            <div
              key={c.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '10px 20px',
                border: '1.5px solid #e2e8f0',
                borderRadius: '12px',
                background: '#fff',
                minWidth: '120px',
                // 3. Company card ki height '52px' se badha kar '70px' ki
                height: '70px',
              }}
            >
              <img
                src={c.logo}
                alt={c.name}
                // 4. Image style poora requirements ke mutabik replace kiya
                style={{
                  maxHeight:
                    c.name === 'HCL'
                      ? '55px'
                      : c.name === 'Capgemini'
                      ? '50px'
                      : c.name === 'Cognizant'
                      ? '45px'
                      : '28px',
                  maxWidth:
                    c.name === 'HCL'
                      ? '160px'
                      : c.name === 'Capgemini'
                      ? '180px'
                      : c.name === 'Cognizant'
                      ? '140px'
                      : c.size || '100px',
                  objectFit: 'contain',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.1)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)'
                }}
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                  e.currentTarget.nextSibling.style.display = 'block'
                }}
              />

              <span
                style={{
                  display: 'none',
                  fontSize: '13px',
                  fontWeight: 700,
                  color: '#0f2044',
                }}
              >
                {c.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}