import { Link, useNavigate } from 'react-router-dom'
import { useState, useRef } from 'react'
import { User, ChevronDown, Globe, Smartphone, Code2, ShoppingCart, PenTool, Bot, Cloud, Database, Plug, Wrench } from 'lucide-react'
import logo from '../assets/logo.png'

const services = [
  { name: 'Website Development', slug: 'website-development', icon: Globe },
  { name: 'Mobile App Development', slug: 'mobile-app-development', icon: Smartphone },
  { name: 'Custom Software Development', slug: 'custom-software-development', icon: Code2 },
  { name: 'E-commerce Development', slug: 'ecommerce-development', icon: ShoppingCart },
  { name: 'UI/UX Design', slug: 'ui-ux-design', icon: PenTool },
  { name: 'AI & Automation Solutions', slug: 'ai-automation-solutions', icon: Bot },
  { name: 'Cloud & DevOps Solutions', slug: 'cloud-devops-solutions', icon: Cloud },
  { name: 'CRM & LMS Development', slug: 'crm-lms-development', icon: Database },
  { name: 'API & System Integration', slug: 'api-system-integration', icon: Plug },
  { name: 'Website & Application Maintenance', slug: 'website-app-maintenance', icon: Wrench },
]

export default function Navbar() {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const closeTimer = useRef(null)

  const links = [['Courses', '/courses'], ['About', '/about'], ['Blog', '/blog'], ['Contact', '/contact']]

  const openServices = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setServicesOpen(true)
  }
  const scheduleCloseServices = () => {
    closeTimer.current = setTimeout(() => setServicesOpen(false), 150)
  }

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

        <ul style={{ listStyle: 'none', display: 'flex', alignItems: 'center', gap: '28px', margin: 0 }} className="hide-mobile">
          <li>
            <Link to="/" className="link-anim" style={{ fontWeight: 500, fontSize: '15px', color: 'var(--text)', textDecoration: 'none' }}>Home</Link>
          </li>

          {/* Services — mega-menu dropdown */}
          <li
            style={{ position: 'relative' }}
            onMouseEnter={openServices}
            onMouseLeave={scheduleCloseServices}
          >
            <button
              onClick={() => setServicesOpen(o => !o)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500, fontSize: '15px', color: 'var(--text)', fontFamily: 'inherit', padding: 0 }}
            >
              Services <ChevronDown size={14} style={{ transform: servicesOpen ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }} />
            </button>

            {servicesOpen && (
              <div
                onMouseEnter={openServices}
                onMouseLeave={scheduleCloseServices}
                style={{
                  position: 'absolute', top: 'calc(100% + 18px)', left: '-140px', zIndex: 200,
                  background: '#fff', borderRadius: '16px', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)',
                  padding: '20px', width: '520px',
                  display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px',
                }}
              >
                {services.map(s => {
                  const Icon = s.icon
                  return (
                    <Link
                      key={s.slug}
                      to={`/services#${s.slug}`}
                      onClick={() => setServicesOpen(false)}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', borderRadius: '10px',
                        textDecoration: 'none', color: 'var(--text)', fontSize: '13.5px', fontWeight: 600,
                        transition: 'background .15s',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = 'var(--bg)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px', borderRadius: '9px', background: 'var(--indigo-light)', color: 'var(--indigo)', flexShrink: 0 }}>
                        <Icon size={16} />
                      </span>
                      {s.name}
                    </Link>
                  )
                })}
                <Link
                  to="/services"
                  onClick={() => setServicesOpen(false)}
                  style={{ gridColumn: '1 / -1', textAlign: 'center', marginTop: '8px', padding: '10px', borderRadius: '10px', background: 'var(--bg)', color: 'var(--indigo)', fontWeight: 700, fontSize: '13px', textDecoration: 'none' }}
                >
                  View All Services →
                </Link>
              </div>
            )}
          </li>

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
        maxHeight: menuOpen ? '600px' : '0px',
        overflowY: 'auto',
        opacity: menuOpen ? 1 : 0,
        overflow: 'hidden',
        transition: 'max-height .3s ease, opacity .25s ease, padding .3s ease',
      }}>
        <Link to="/" onClick={() => setMenuOpen(false)} style={{ display: 'block', padding: '12px 0', fontWeight: 600, fontSize: '16px', color: 'var(--text)', borderBottom: '1px solid #f1f5f9', textDecoration: 'none' }}>
          Home
        </Link>

        <div style={{ borderBottom: '1px solid #f1f5f9' }}>
          <button
            onClick={() => setMobileServicesOpen(o => !o)}
            style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', background: 'none', border: 'none', fontWeight: 600, fontSize: '16px', color: 'var(--text)', cursor: 'pointer', fontFamily: 'inherit' }}
          >
            Services <ChevronDown size={16} style={{ transform: mobileServicesOpen ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }} />
          </button>
          {mobileServicesOpen && (
            <div style={{ paddingBottom: '10px' }}>
              {services.map(s => (
                <Link key={s.slug} to={`/services#${s.slug}`} onClick={() => setMenuOpen(false)} style={{ display: 'block', padding: '8px 0 8px 12px', fontSize: '14px', color: 'var(--muted)', textDecoration: 'none' }}>
                  {s.name}
                </Link>
              ))}
            </div>
          )}
        </div>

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
