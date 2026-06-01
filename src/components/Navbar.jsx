import { Link, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const navigate = useNavigate()

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: '#fff', borderBottom: '1px solid #e2e8f0',
      padding: '0 60px', display: 'flex', alignItems: 'center',
      justifyContent: 'space-between', height: '70px',
      boxShadow: '0 2px 12px rgba(0,0,0,.07)'
    }}>

      {/* Logo */}
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
        <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="22,8 42,17 22,26 2,17" fill="#4f46e5"/>
          <path d="M10,20 L10,32 Q22,38 34,32 L34,20" fill="#4f46e5"/>
          <circle cx="22" cy="17" r="2.5" fill="white"/>
          <line x1="42" y1="17" x2="42" y2="27" stroke="#4f46e5" strokeWidth="2.5" strokeLinecap="round"/>
          <circle cx="42" cy="28" r="2" fill="#4f46e5"/>
        </svg>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span style={{ fontSize: '22px', fontWeight: 800, color: '#4f46e5', fontFamily: 'Poppins, sans-serif', letterSpacing: '-0.5px' }}>ITq</span>
          <span style={{ fontSize: '22px', fontWeight: 800, color: '#4f46e5', fontFamily: 'Poppins, sans-serif', letterSpacing: '-0.5px' }}>Hub</span>
        </div>
      </Link>

      {/* Nav Links */}
      <ul style={{ listStyle: 'none', display: 'flex', gap: '32px' }}>
        {[['Home', '/'], ['Courses', '/courses'], ['About', '/about'], ['Blog', '/blog'], ['Contact', '/contact']].map(([name, path]) => (
          <li key={name}>
            <Link to={path} style={{ fontWeight: 500, fontSize: '15px', color: '#1e293b', textDecoration: 'none' }}>
              {name}
            </Link>
          </li>
        ))}
      </ul>

      {/* Buttons */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button onClick={() => navigate('/login')} style={{ background: 'transparent', border: 'none', color: '#1e293b', fontWeight: 600, fontSize: '15px', cursor: 'pointer' }}>
          👤 Login
        </button>
        <button onClick={() => navigate('/demo')} style={{ background: '#4f46e5', color: '#fff', border: 'none', padding: '10px 22px', borderRadius: '24px', fontWeight: 700, fontSize: '14px', cursor: 'pointer' }}>
          Free Demo
        </button>
      </div>
    </nav>
  )
}