import logo from '../assets/logo.png'
import { MapPin, Phone, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{ background: 'var(--ink)', padding: '50px 24px 24px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', marginBottom: '40px' }}>

          {/* Brand */}
          <div>
            <div style={{ marginBottom: '14px' }}>
              <img src={logo} alt="ITqHub" style={{ height: '50px', objectFit: 'contain' }} />
            </div>
            <p style={{ color: 'rgba(255,255,255,.6)', fontSize: '13px', lineHeight: 1.7, marginBottom: '18px' }}>
              Empowering careers through industry-relevant IT training. Join 5000+ Working Professionals, Students, and Job Seekers who transformed their careers with ITQHub.
            </p>
            {/* Social Icons using SVGs */}
            <div style={{ display: 'flex', gap: '10px' }}>
              {[
                { label: 'Facebook', href: '#', svg: <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg> },
                { label: 'LinkedIn', href: '#', svg: <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg> },
                { label: 'Instagram', href: '#', svg: <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg> },
                { label: 'YouTube', href: '#', svg: <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58a2.78 2.78 0 001.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/></svg> },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="btn-anim"
                  style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(255,255,255,.1)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', textDecoration: 'none' }}>
                  {s.svg}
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
              <h4 style={{ color: '#fff', fontSize: '14px', fontWeight: 700, marginBottom: '6px', paddingBottom: '8px', borderBottom: '2px solid var(--indigo)', display: 'inline-block' }}>{col.title}</h4>
              <ul style={{ listStyle: 'none', marginTop: '12px' }}>
                {col.items.map(i => (
                  <li key={i} style={{ marginBottom: '8px' }}>
                    <a href="#" className="link-anim" style={{ color: 'rgba(255,255,255,.65)', fontSize: '13px', textDecoration: 'none' }}>→ {i}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4 style={{ color: '#fff', fontSize: '14px', fontWeight: 700, marginBottom: '6px', paddingBottom: '8px', borderBottom: '2px solid var(--indigo)', display: 'inline-block' }}>Get In Touch</h4>
            <div style={{ marginTop: '12px' }}>
              {[
                { icon: <MapPin size={14} />, text: '3rd Floor, Manjeera Trinity Corporate, JNTU-Hitech City Road, Kukatpally, Hyderabad – 500 072, Telangana' },
                { icon: <Phone size={14} />, text: '+91 92814 33642' },
                { icon: <Mail size={14} />, text: 'info@itqhub.com' },
              ].map(({ icon, text }) => (
                <div key={text} style={{ display: 'flex', gap: '10px', marginBottom: '12px', color: 'rgba(255,255,255,.7)', fontSize: '13px', alignItems: 'flex-start' }}>
                  <span style={{ color: 'var(--indigo)', flexShrink: 0, marginTop: '2px' }}>{icon}</span>
                  <span style={{ lineHeight: 1.6 }}>{text}</span>
                </div>
              ))}
              <div style={{ background: 'rgba(255,255,255,.08)', borderLeft: '3px solid var(--indigo)', padding: '10px 14px', borderRadius: '0 8px 8px 0', marginTop: '8px' }}>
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
              <a key={l} href="#" className="link-anim" style={{ color: 'rgba(255,255,255,.5)', fontSize: '12px', textDecoration: 'none' }}>{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}