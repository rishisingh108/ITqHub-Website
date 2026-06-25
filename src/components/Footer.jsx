export default function Footer() {
  return (
    <footer style={{ background: '#0a1628', padding: '50px 24px 24px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', marginBottom: '40px' }}>

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <div style={{ background: '#1a3c6e', color: '#fff', fontWeight: 900, fontSize: '16px', padding: '5px 9px', borderRadius: '8px' }}>IQ</div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: '#fff' }}>ITQ<span style={{ color: '#4f46e5' }}>Hub</span></div>
            </div>
            <p style={{ color: 'rgba(255,255,255,.6)', fontSize: '13px', lineHeight: 1.7, marginBottom: '18px' }}>
              Empowering careers through industry-relevant IT training. Join 5000+ Working Professionals, Students, and Job Seekers who transformed their careers with ITQHub.
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              {['f', 'in', '📷', '▶'].map(s => (
                <div key={s} style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(255,255,255,.1)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '13px' }}>{s}</div>
              ))}
            </div>
          </div>

          {/* Quick Links & Courses */}
          {[
            { title: 'Quick Links', items: ['Home', 'All Courses', 'About Us', 'Blog', 'Contact'] },
            { title: 'Popular Courses', items: ['Data Science & ML', 'AWS Cloud', 'Full Stack MERN', 'DevOps & Kubernetes', 'Java Full Stack', 'Digital Marketing'] },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{ color: '#fff', fontSize: '14px', fontWeight: 700, marginBottom: '6px', paddingBottom: '8px', borderBottom: '2px solid #1a3c6e', display: 'inline-block' }}>{col.title}</h4>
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
            <h4 style={{ color: '#fff', fontSize: '14px', fontWeight: 700, marginBottom: '6px', paddingBottom: '8px', borderBottom: '2px solid #1a3c6e', display: 'inline-block' }}>Get In Touch</h4>
            <div style={{ marginTop: '12px' }}>
              {[
                ['📍', '3rd Floor, Manjeera Trinity Corporate, JNTU-Hitech City Road, Kukatpally, Hyderabad – 500 072, Telangana'],
                ['📞', '+91 92814 33642'],
                ['✉️', 'info@itqhub.com'],
              ].map(([icon, text]) => (
                <div key={text} style={{ display: 'flex', gap: '10px', marginBottom: '12px', color: 'rgba(255,255,255,.7)', fontSize: '13px', alignItems: 'flex-start' }}>
                  <span style={{ color: '#4f46e5', flexShrink: 0 }}>{icon}</span>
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