export default function Footer() {
  return (
    <footer style={{ background: '#0a1628', padding: '60px 60px 30px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1.5fr 1.5fr', gap: '40px', marginBottom: '40px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <div style={{ background: '#1a3c6e', color: '#fff', fontWeight: 900, fontSize: '18px', padding: '6px 10px', borderRadius: '8px' }}>IQ</div>
            <div style={{ fontSize: '22px', fontWeight: 700, color: '#fff' }}>ITQ<span style={{ color: '#1a3c6e' }}>Hub</span></div>
          </div>
          <p style={{ color: 'rgba(255,255,255,.6)', fontSize: '14px', lineHeight: 1.7, marginBottom: '20px' }}>Empowering careers through industry-relevant IT training. Join 5000+ students who transformed their careers with ITQHub.</p>
          <div style={{ display: 'flex', gap: '10px' }}>
            {['f', 'in', '📷', '▶'].map(s => (
              <div key={s} style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(255,255,255,.1)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>{s}</div>
            ))}
          </div>
        </div>

        {[
          { title: 'Quick Links', items: ['Home', 'All Courses', 'About Us', 'Blog', 'Contact'] },
          { title: 'Popular Courses', items: ['Data Science & ML', 'AWS Cloud', 'Full Stack MERN', 'DevOps & Kubernetes', 'Java Full Stack', 'Digital Marketing'] },
        ].map(col => (
          <div key={col.title}>
            <h4 style={{ color: '#fff', fontSize: '15px', fontWeight: 700, marginBottom: '6px', paddingBottom: '10px', borderBottom: '2px solid #1a3c6e', display: 'inline-block' }}>{col.title}</h4>
            <ul style={{ listStyle: 'none', marginTop: '14px' }}>
              {col.items.map(i => (
                <li key={i} style={{ marginBottom: '10px' }}>
                  <a href="#" style={{ color: 'rgba(255,255,255,.65)', fontSize: '14px' }}>→ {i}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4 style={{ color: '#fff', fontSize: '15px', fontWeight: 700, marginBottom: '6px', paddingBottom: '10px', borderBottom: '2px solid #1a3c6e', display: 'inline-block' }}>Get In Touch</h4>
          <div style={{ marginTop: '14px' }}>
            {[['📍', 'Hyderabad, Telangana, India – 500 072'], ['📞', '+91 98765 43210'], ['✉️', 'info@itqhub.com']].map(([icon, text]) => (
              <div key={text} style={{ display: 'flex', gap: '12px', marginBottom: '14px', color: 'rgba(255,255,255,.7)', fontSize: '14px' }}>
                <span style={{ color: '#5b8dd9' }}>{icon}</span><span>{text}</span>
              </div>
            ))}
            <div style={{ background: 'rgba(255,255,255,.08)', borderLeft: '3px solid #1a3c6e', padding: '12px 16px', borderRadius: '0 8px 8px 0' }}>
              <p style={{ color: '#fff', fontWeight: 600, fontSize: '14px' }}>Working Hours:</p>
              <span style={{ color: 'rgba(255,255,255,.6)', fontSize: '13px' }}>Mon – Sat: 9:00 AM – 7:00 PM</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,.1)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <p style={{ color: 'rgba(255,255,255,.5)', fontSize: '13px' }}>© 2026 ITQHub. All rights reserved. Designed with ❤️ in Hyderabad.</p>
        <div style={{ display: 'flex', gap: '20px' }}>
          {['Privacy Policy', 'Terms of Service', 'Sitemap'].map(l => (
            <a key={l} href="#" style={{ color: 'rgba(255,255,255,.5)', fontSize: '13px' }}>{l}</a>
          ))}
        </div>
      </div>
    </footer>
  )
}