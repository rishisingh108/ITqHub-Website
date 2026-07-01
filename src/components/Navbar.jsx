import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

const BLUE = '#4f46e5'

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

        {/* Logo - Graduation Cap + ITqHub */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', flexShrink: 0 }}>
          <svg width="42" height="42" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Cap board */}
            <polygon points="50,18 95,40 50,62 5,40" fill={BLUE}/>
            {/* Cap body */}
            <path d="M25,48 L25,70 Q50,84 75,70 L75,48 L50,62 Z" fill={BLUE}/>
            {/* Tassel string */}
            <line x1="95" y1="40" x2="95" y2="62" stroke={BLUE} strokeWidth="5" strokeLinecap="round"/>
            {/* Tassel ball */}
            <circle cx="95" cy="66" r="5" fill={BLUE}/>
          </svg>
          <span style={{ fontSize: '26px', fontWeight: 800, color: BLUE }}>ITqHub</span>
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
          <button onClick={() => navigate('/demo')} style={{ background: BLUE, color: '#fff', border: 'none', padding: '9px 20px', borderRadius: '24px', fontWeight: 700, fontSize: '14px', cursor: 'pointer' }}>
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
            <button onClick={() => { navigate('/demo'); setMenuOpen(false) }} style={{ flex: 1, background: BLUE, color: '#fff', border: 'none', padding: '12px', borderRadius: '24px', fontWeight: 700, fontSize: '14px', cursor: 'pointer' }}>
              Free Demo
            </button>
          </div>
        </div>
      )}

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