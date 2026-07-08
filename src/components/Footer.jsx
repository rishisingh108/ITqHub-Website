import logo from '../assets/logo.png'
import { Facebook, Linkedin, Instagram, Youtube, MapPin, Phone, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{ background: '#0a1628', padding: '50px 24px 24px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', marginBottom: '40px' }}>

          {/* Brand */}
          <div>
            <div style={{ marginBottom: '14px' }}>
              <img src={logo} alt="ITqHub" style={{ height: '44px', objectFit: 'contain' }} />
            </div>
            <p style={{ color: 'rgba(255,255,255,.6)', fontSize: '13px', lineHeight: 1.7, marginBottom: '18px' }}>
              Empowering careers through industry-relevant IT training. Join 5000+ Working Professionals, Students, and Job Seekers who transformed their careers with ITQHub.
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              {[
                { icon: <Facebook size={16} />, href: '#' },
                { icon: <Linkedin size={16} />, href: '#' },
                { icon: <Instagram size={16} />, href: '#' },
                { icon: <Youtube size={16} />, href: '#' },
              ].map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                  style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(255,255,255,.1)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', textDecoration: 'none' }}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links & Courses */}
          {[
            { title: 'Quick Links', items: ['Home', 'All Courses', 'About Us', 'Blog', 'Contact'] },
            { title: 'Popular Courses', items: ['Data Science & ML', 'AWS Cloud', 'Full Stack MERN', 'DevOps & Kubernetes', 'Java Full Stack', 'Digital Marketing'] },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{ color: '#fff', fontSize: '14px', fontWeight: 700, marginBottom: '6px', paddingBottom: '8px', borderBottom: '2px solid #4f46e5', display: 'inline-block' }}>{col.title}</h4>
              <ul style={{ listStyle: 'none', marginTop: '12px' }}>
                {col.items.map(i => (
                  <li key={i} style={{ marginBottom: '8px' }}>
                    <a href="#" style={{ color: 'rgba(255,255,255,.65)', fontSize: '13px', textDecoration: 'none' }}>→ {i}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4 style={{ color: '#fff', fontSize: '14px', fontWeight: 700, marginBottom: '6px', paddingBottom: '8px', borderBottom: '2px solid #4f46e5', display: 'inline-block' }}>Get In Touch</h4>
            <div style={{ marginTop: '12px' }}>
              {[
                { icon: <MapPin size={14} />, text: '3rd Floor, Manjeera Trinity Corporate, JNTU-Hitech City Road, Kukatpally, Hyderabad – 500 072, Telangana' },
                { icon: <Phone size={14} />, text: '+91 92814 33642' },
                { icon: <Mail size={14} />, text: 'info@itqhub.com' },
              ].map(({ icon, text }) => (
                <div key={text} style={{ display: 'flex', gap: '10px', marginBottom: '12px', color: 'rgba(255,255,255,.7)', fontSize: '13px', alignItems: 'flex-start' }}>
                  <span style={{ color: '#4f46e5', flexShrink: 0, marginTop: '2px' }}>{icon}</span>
                  <span style={{ lineHeight: 1.6 }}>{text}</span>
                </div>
              ))}
              <div style={{ background: 'rgba(255,255,255,.08)', borderLeft: '3px solid #4f46e5', padding: '10px 14px', borderRadius: '0 8px 8px 0', marginTop: '8px' }}>
                <p style={{ color: '#fff', fontWeight: 600, fontSize: '13px', marginBottom: '4px' }}>Working Hours:</p>
                <span style={{ color: 'rgba(255,255,255,.6)', fontSize: '12px' }}>Mon – Sat: 9:00 AM – 7:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,.1)', paddingTop: '20px', display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: '12px', flexDirection: 'column', textAlign: 'center' }}>
          <p style={{ color: 'rgba(255,255,255,.5)', fontSize: '12px' }}>
            © {new Date().getFullYear()} ITQHub Pvt. Ltd. All rights reserved. | Empowering Careers Across India 🇮🇳
          </p>
          <div style={{ display: 'flex', gap: '16px' }}>
            {['Privacy Policy', 'Terms of Service', 'Sitemap'].map(l => (
              <a key={l} href="#" style={{ color: 'rgba(255,255,255,.5)', fontSize: '12px', textDecoration: 'none' }}>{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}