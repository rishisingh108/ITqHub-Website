import { useNavigate } from 'react-router-dom'

const styles = {
  section: {
    position: 'relative',
    minHeight: '90vh',
    display: 'flex',
    alignItems: 'center',
    padding: '60px',
    gap: '40px',
    flexWrap: 'wrap',
    overflow: 'hidden'
  },
  bgImg: {
    position: 'absolute', inset: 0, width: '100%', height: '100%',
    objectFit: 'cover', zIndex: 0
  },
  overlay: {
    position: 'absolute', inset: 0,
    background: 'linear-gradient(135deg, rgba(10,22,40,0.92) 0%, rgba(15,32,68,0.88) 50%, rgba(26,60,110,0.82) 100%)',
    zIndex: 1
  },
  content: { flex: 1, maxWidth: '600px', zIndex: 2, position: 'relative' },
  badge: {
    display: 'inline-flex', alignItems: 'center', gap: '8px',
    background: 'rgba(255,255,255,.12)', border: '1px solid rgba(255,255,255,.2)',
    color: '#fff', padding: '8px 18px', borderRadius: '30px',
    fontSize: '14px', fontWeight: 500, marginBottom: '24px'
  },
  h1: {
    fontSize: '52px', fontWeight: 900, color: '#fff',
    lineHeight: 1.1, marginBottom: '20px'
  },
  p: {
    fontSize: '17px', color: 'rgba(255,255,255,.85)',
    lineHeight: 1.7, marginBottom: '28px'
  },
  badgesRow: { display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '36px' },
  chip: {
    background: 'rgba(255,255,255,.1)', border: '1px solid rgba(255,255,255,.2)',
    color: '#fff', padding: '7px 14px', borderRadius: '20px', fontSize: '13px'
  },
  btns: { display: 'flex', gap: '14px' },
  btnBlue: {
    background: '#1a3c6e', color: '#fff', padding: '14px 28px',
    borderRadius: '30px', fontWeight: 700, fontSize: '15px',
    border: 'none', cursor: 'pointer'
  },
  btnOutline: {
    background: 'transparent', color: '#fff',
    border: '2px solid rgba(255,255,255,.6)', padding: '14px 28px',
    borderRadius: '30px', fontWeight: 700, fontSize: '15px', cursor: 'pointer'
  },
  card: {
    background: '#fff', borderRadius: '16px', padding: '28px',
    width: '440px', boxShadow: '0 20px 60px rgba(0,0,0,.3)',
    zIndex: 2, position: 'relative'
  },
  statsGrid: {
    display: 'grid', gridTemplateColumns: '1fr 1fr',
    gap: '1px', background: '#e2e8f0', borderRadius: '8px',
    overflow: 'hidden', marginBottom: '16px'
  },
  statCell: { background: '#fff', padding: '16px', textAlign: 'center' },
  statNum: { fontSize: '28px', fontWeight: 800, color: '#1a3c6e' },
  statLabel: { fontSize: '12px', color: '#64748b', marginTop: '4px' },
  courseRow: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '8px 0', borderBottom: '1px solid #f1f5f9', fontSize: '14px'
  },
  enrollLink: { color: '#1a3c6e', fontWeight: 600, fontSize: '13px', cursor: 'pointer' },
  viewAllBtn: {
    width: '100%', background: '#1a3c6e', color: '#fff', border: 'none',
    padding: '13px', borderRadius: '10px', fontWeight: 700,
    fontSize: '15px', cursor: 'pointer', marginTop: '12px'
  },
  dots: {
    position: 'absolute', bottom: '24px', left: '50%',
    transform: 'translateX(-50%)', display: 'flex', gap: '8px', zIndex: 2
  },
  dot: {
    width: '10px', height: '10px', borderRadius: '50%',
    background: 'rgba(255,255,255,.3)'
  },
  dotActive: {
    width: '28px', height: '10px', borderRadius: '10px',
    background: '#1a3c6e'
  }
}

const courses = ['Data Science & ML', 'AWS Cloud', 'Full Stack MERN', 'DevOps & Docker']

export default function Hero() {
  const navigate = useNavigate()

  return (
    <section style={styles.section}>
      <img
        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&auto=format&fit=crop&q=80"
        alt="students"
        style={styles.bgImg}
      />
      <div style={styles.overlay} />

      {/* Left Content */}
      <div style={styles.content}>
        <div style={styles.badge}>🚀 #1 IT Training Institute in Hyderabad</div>
        <h1 style={styles.h1}>
          Launch Your Tech<br />Career With<br />
          <span style={{ color: '#1a3c6e', fontStyle: 'italic' }}>Industry Experts</span>
        </h1>
        <p style={styles.p}>
          Join 5000+ students who transformed their careers with hands-on
          training, real projects, and 100% placement support.
        </p>
        <div style={styles.badgesRow}>
          {['✅ 100% Job Assistance', '🏆 Industry Certified', '🎥 Live + Recorded', '∞ Lifetime Access'].map(b => (
            <span key={b} style={styles.chip}>{b}</span>
          ))}
        </div>
        <div style={styles.btns}>
          <button style={styles.btnBlue} onClick={() => navigate('/courses')}>
            Explore Courses →
          </button>
          <button style={styles.btnOutline} onClick={() => navigate('/demo')}>
            ▶ Book Free Demo
          </button>
        </div>
      </div>

      {/* Right Card */}
      <div style={styles.card}>
        <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ color: '#22c55e' }}>●</span>
          <span style={{ color: '#eab308' }}>●</span>
          <span style={{ color: '#ef4444' }}>●</span>
          &nbsp;itqhub.com — Student Success
        </div>

        <div style={styles.statsGrid}>
          {[
            ['5000+', 'Students Placed'],
            ['98%', 'Placement Rate'],
            ['200+', 'Hiring Partners'],
            ['50+', 'Expert Trainers']
          ].map(([n, l]) => (
            <div key={l} style={styles.statCell}>
              <div style={styles.statNum}>{n}</div>
              <div style={styles.statLabel}>{l}</div>
            </div>
          ))}
        </div>

        <div style={{ fontWeight: 600, fontSize: '13px', marginBottom: '12px' }}>
          🔥 Top Trending Courses
        </div>

        {courses.map(c => (
          <div key={c} style={styles.courseRow}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: '#22c55e' }}>✅</span> {c}
            </span>
            <span style={styles.enrollLink} onClick={() => navigate('/courses')}>
              Enroll →
            </span>
          </div>
        ))}

        <button style={styles.viewAllBtn} onClick={() => navigate('/courses')}>
          View All Courses
        </button>
      </div>

      {/* Dots */}
      <div style={styles.dots}>
        <div style={styles.dot}></div>
        <div style={styles.dotActive}></div>
        <div style={styles.dot}></div>
      </div>
    </section>
  )
}