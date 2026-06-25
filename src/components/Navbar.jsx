import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function Navbar() {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: '#fff', borderBottom: '1px solid #e2e8f0',
      padding: '0 24px', height: '70px',
      boxShadow: '0 2px 12px rgba(0,0,0,.07)'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', flexShrink: 0 }}>
          <svg width="48" height="48" viewBox="0 0 44 44" fill="none">
            <polygon points="22,8 42,17 22,26 2,17" fill="#4f46e5"/>
            <path d="M10,20 L10,32 Q22,38 34,32 L34,20" fill="#4f46e5"/>
            <circle cx="22" cy="17" r="2.5" fill="white"/>
            <line x1="42" y1="17" x2="42" y2="27" stroke="#4f46e5" strokeWidth="2.5" strokeLinecap="round"/>
            <circle cx="42" cy="28" r="2" fill="#4f46e5"/>
          </svg>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span style={{ fontSize: '26px', fontWeight: 800, color: '#4f46e5' }}>ITq</span>
            <span style={{ fontSize: '26px', fontWeight: 800, color: '#4f46e5' }}>Hub</span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <ul style={{ listStyle: 'none', display: 'flex', gap: '28px', margin: 0 }} className="hide-mobile">
          {[['Home', '/'], ['Courses', '/courses'], ['About', '/about'], ['Blog', '/blog'], ['Contact', '/contact']].map(([name, path]) => (
            <li key={name}>
              <Link to={path} style={{ fontWeight: 500, fontSize: '15px', color: '#1e293b', textDecoration: 'none' }}>{name}</Link>
            </li>
          ))}
        </ul>

        {/* Desktop Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }} className="hide-mobile">
          <button onClick={() => navigate('/login')} style={{ background: 'transparent', border: 'none', color: '#1e293b', fontWeight: 600, fontSize: '14px', cursor: 'pointer' }}>
            👤 Login
          </button>
          <button onClick={() => navigate('/demo')} style={{ background: '#4f46e5', color: '#fff', border: 'none', padding: '9px 20px', borderRadius: '24px', fontWeight: 700, fontSize: '14px', cursor: 'pointer' }}>
            Free Demo
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}
          className="show-mobile"
        >
          <div style={{ width: '24px', height: '2px', background: '#1e293b', marginBottom: '5px', transition: '.3s', transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none' }} />
          <div style={{ width: '24px', height: '2px', background: '#1e293b', marginBottom: '5px', opacity: menuOpen ? 0 : 1 }} />
          <div style={{ width: '24px', height: '2px', background: '#1e293b', transition: '.3s', transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          position: 'absolute', top: '70px', left: 0, right: 0,
          background: '#fff', borderTop: '1px solid #e2e8f0',
          padding: '16px 24px', boxShadow: '0 8px 20px rgba(0,0,0,.1)',
          zIndex: 99
        }}>
          {[['Home', '/'], ['Courses', '/courses'], ['About', '/about'], ['Blog', '/blog'], ['Contact', '/contact']].map(([name, path]) => (
            <Link key={name} to={path} onClick={() => setMenuOpen(false)} style={{ display: 'block', padding: '12px 0', fontWeight: 600, fontSize: '16px', color: '#1e293b', borderBottom: '1px solid #f1f5f9', textDecoration: 'none' }}>
              {name}
            </Link>
          ))}
          <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
            <button onClick={() => { navigate('/login'); setMenuOpen(false) }} style={{ flex: 1, background: '#f1f5f9', border: 'none', padding: '12px', borderRadius: '24px', fontWeight: 700, fontSize: '14px', cursor: 'pointer' }}>
              👤 Login
            </button>
            <button onClick={() => { navigate('/demo'); setMenuOpen(false) }} style={{ flex: 1, background: '#4f46e5', color: '#fff', border: 'none', padding: '12px', borderRadius: '24px', fontWeight: 700, fontSize: '14px', cursor: 'pointer' }}>
              Free Demo
            </button>
          </div>
        </div>
      )}

      {/* Mobile CSS */}
      <style>{`
        @media (max-width: 768px) {
          .hide-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
          .hide-mobile { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}