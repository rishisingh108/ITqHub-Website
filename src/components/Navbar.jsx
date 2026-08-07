import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { User } from 'lucide-react'
import logo from '../assets/logo.png'

export default function Navbar() {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [['Home', '/'], ['Courses', '/courses'], ['Services', '/services'], ['About', '/about'], ['Blog', '/blogs'], ['Contact', '/contact']]

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: '#fff', borderBottom: '1px solid var(--border)',
      padding: '0 24px', height: '70px',
      boxShadow: 'var(--shadow-sm)'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        <Link to="/" className="icon-pop" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', flexShrink: 0 }}>
          <img src={logo} alt="ITqHub" style={{ height: '58px', objectFit: 'contain' }} />
        </Link>

        <ul style={{ listStyle: 'none', display: 'flex', gap: '28px', margin: 0 }} className="hide-mobile">
          {links.map(([name, path]) => (
            <li key={name}>
              <Link to={path} className="link-anim" style={{ fontWeight: 500, fontSize: '15px', color: 'var(--text)', textDecoration: 'none' }}>{name}</Link>
            </li>
          ))}
        </ul>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }} className="hide-mobile">
          <button onClick={() => navigate('/login')} className="btn-anim" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'transparent', border: 'none', color: 'var(--text)', fontWeight: 600, fontSize: '14px', cursor: 'pointer' }}>
            <User size={16} /> Login
          </button>
          <button onClick={() => navigate('/demo')} className="btn btn-primary">
            Free Demo
          </button>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}
          className="show-mobile"
          aria-label="Toggle menu"
        >
          <div style={{ width: '24px', height: '2px', background: 'var(--text)', marginBottom: '5px', transition: '.3s', transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none' }} />
          <div style={{ width: '24px', height: '2px', background: 'var(--text)', marginBottom: '5px', transition: '.2s', opacity: menuOpen ? 0 : 1 }} />
          <div style={{ width: '24px', height: '2px', background: 'var(--text)', transition: '.3s', transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }} />
        </button>
      </div>

      <div className="mobile-menu" style={{
        position: 'absolute', top: '70px', left: 0, right: 0,
        background: '#fff', borderTop: '1px solid var(--border)',
        padding: menuOpen ? '16px 24px' : '0 24px',
        boxShadow: '0 8px 20px rgba(0,0,0,.1)',
        zIndex: 99,
        maxHeight: menuOpen ? '480px' : '0px',
        opacity: menuOpen ? 1 : 0,
        overflow: 'hidden',
        transition: 'max-height .3s ease, opacity .25s ease, padding .3s ease',
      }}>
        {links.map(([name, path]) => (
          <Link key={name} to={path} onClick={() => setMenuOpen(false)} style={{ display: 'block', padding: '12px 0', fontWeight: 600, fontSize: '16px', color: 'var(--text)', borderBottom: '1px solid #f1f5f9', textDecoration: 'none' }}>
            {name}
          </Link>
        ))}
        <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
          <button onClick={() => { navigate('/login'); setMenuOpen(false) }} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', background: '#f1f5f9', border: 'none', padding: '12px', borderRadius: 'var(--radius-pill)', fontWeight: 700, fontSize: '14px', cursor: 'pointer' }}>
            <User size={16} /> Login
          </button>
          <button onClick={() => { navigate('/demo'); setMenuOpen(false) }} className="btn btn-primary" style={{ flex: 1 }}>
            Free Demo
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hide-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
          .hide-mobile { display: flex !important; }
          .mobile-menu { display: none !important; }
        }
      `}</style>
    </nav>
  )
}