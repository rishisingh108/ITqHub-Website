import { Target, Compass, Lightbulb } from 'lucide-react'
import tcsLogo from '../assets/logos/tcs.png'
import capgeminiLogo from '../assets/logos/capgemini.png'
import techMahindraLogo from '../assets/logos/techmahindra.png'
import hclLogo from '../assets/logos/hcl.png'
import cognizantLogo from '../assets/logos/cognizant.png'
import infosysLogo from '../assets/logos/infosys.svg'
import wiproLogo from '../assets/logos/wipro.svg'
import accentureLogo from '../assets/logos/accenture.svg'
import swiggyLogo from '../assets/logos/swiggy.svg'
import zomatoLogo from '../assets/logos/zomato.svg'

// Amazon & IBM don't allow their mark in third-party icon sets, so these two
// render as clean styled wordmarks instead of a broken/missing image.
const hiringPartners = [
  { name: 'TCS', logo: tcsLogo },
  { name: 'Infosys', logo: infosysLogo },
  { name: 'Wipro', logo: wiproLogo },
  { name: 'Amazon', wordmark: true, color: '#FF9900' },
  { name: 'Cognizant', logo: cognizantLogo },
  { name: 'HCL', logo: hclLogo },
  { name: 'Accenture', logo: accentureLogo },
  { name: 'IBM', wordmark: true, color: '#0530AD' },
  { name: 'Capgemini', logo: capgeminiLogo },
  { name: 'Tech Mahindra', logo: techMahindraLogo },
  { name: 'Swiggy', logo: swiggyLogo },
  { name: 'Zomato', logo: zomatoLogo },
]

export default function AboutPage() {
  return (
    <div style={{ background: '#f8fafc' }}>

      {/* Hero Section */}
      <div style={{ background: 'linear-gradient(135deg, #0a1628 0%, #1a3c6e 100%)', padding: '80px 24px', textAlign: 'center' }}>
        <div style={{ display: 'inline-block', background: 'rgba(255,255,255,.15)', color: '#fff', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', marginBottom: '16px' }}>ABOUT US</div>
        <h1 style={{ fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: 900, color: '#fff', marginBottom: '20px' }}>About ITQHub</h1>
        <p style={{ fontSize: '17px', color: 'rgba(255,255,255,.8)', lineHeight: 1.8, maxWidth: '700px', margin: '0 auto' }}>
          ITQHub is Hyderabad's #1 Leading EdTech Company, empowering 5000+ Working Professionals, Students, and Job Seekers with industry-relevant skills, hands-on training, and 100% placement support.
        </p>
      </div>

      {/* Company Overview */}
      <div style={{ padding: '60px 24px', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px', alignItems: 'center' }}>
          <div>
            <div style={{ display: 'inline-block', background: '#e8f0fe', color: '#1a3c6e', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', marginBottom: '16px' }}>COMPANY OVERVIEW</div>
            <h2 style={{ fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, color: '#0f2044', marginBottom: '16px' }}>Who We Are</h2>
            <p style={{ color: '#64748b', lineHeight: 1.8, marginBottom: '16px' }}>
              Founded with a mission to bridge the gap between education and industry, ITQHub has grown into one of Hyderabad's most trusted IT training institutes. We are located at Kukatpally, Hyderabad, and have been transforming careers since our inception.
            </p>
            <p style={{ color: '#64748b', lineHeight: 1.8, marginBottom: '24px' }}>
              Our expert trainers are <strong style={{ color: '#1a3c6e' }}>currently working professionals from top MNC companies</strong> like TCS, Infosys, Amazon, Wipro, Cognizant, and HCL — bringing real-world experience directly into the classroom.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              {['✅ Industry-Led Curriculum', '✅ Live Projects', '✅ 100% Placement Support', '✅ Expert Mentorship'].map(f => (
                <span key={f} style={{ background: '#e8f0fe', color: '#1a3c6e', fontSize: '13px', fontWeight: 600, padding: '6px 14px', borderRadius: '20px' }}>{f}</span>
              ))}
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {[['5000+', 'Working Professionals, Students & Job Seekers Trained', '#3b82f6'],
              ['98%', 'Placement Rate', '#10b981'],
              ['200+', 'Hiring Partners', '#8b5cf6'],
              ['50+', 'Expert Trainers from Top MNCs', '#f59e0b']
            ].map(([num, label, color]) => (
              <div key={label} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '20px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,.04)' }}>
                <div style={{ fontSize: '28px', fontWeight: 900, color, marginBottom: '8px' }}>{num}</div>
                <div style={{ fontSize: '12px', color: '#64748b', lineHeight: 1.5 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mission Vision Approach */}
      <div style={{ background: '#fff', padding: '60px 24px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div style={{ display: 'inline-block', background: '#e8f0fe', color: '#1a3c6e', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', marginBottom: '16px' }}>OUR FOUNDATION</div>
            <h2 style={{ fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, color: '#0f2044' }}>Mission, Vision & Approach</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {[
              { icon: <Target size={26} />, title: 'Our Mission', color: '#3b82f6', bg: '#eff6ff', desc: 'To bridge the gap between education and industry by providing practical, job-ready IT training that empowers every student — whether a fresher, working professional, or job seeker — to achieve their career goals.' },
              { icon: <Compass size={26} />, title: 'Our Vision', color: '#8b5cf6', bg: '#f5f3ff', desc: 'To become India\'s most trusted EdTech platform, known for producing industry-ready professionals through quality education, strong mentorship, and unmatched placement support across every major IT domain.' },
              { icon: <Lightbulb size={26} />, title: 'Our Approach', color: '#10b981', bg: '#ecfdf5', desc: 'We follow a hands-on, project-based learning model with live sessions, real-world case studies, dedicated placement training, mock interviews, and 1-on-1 mentorship from currently working MNC professionals.' },
            ].map(({ icon, title, color, bg, desc }) => (
              <div key={title} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '30px', boxShadow: '0 2px 8px rgba(0,0,0,.04)' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color, marginBottom: '16px' }}>{icon}</div>
                <div style={{ fontSize: '20px', fontWeight: 700, color: '#0f2044', marginBottom: '10px' }}>{title}</div>
                <div style={{ fontSize: '14px', color: '#64748b', lineHeight: 1.8 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Training Methodology */}
      <div style={{ padding: '60px 24px', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ display: 'inline-block', background: '#e8f0fe', color: '#1a3c6e', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', marginBottom: '16px' }}>HOW WE TRAIN</div>
          <h2 style={{ fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, color: '#0f2044' }}>Training Methodology</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
          {[
            { step:'01',title:'Live Interactive Sessions',desc:'Real-time classes with industry experts, Q&A, and hands-on coding practice.',image:'/images/training/live-session.png'},
            { step:'02',title:'Real-World Projects',desc:'Work on live projects that mirror actual industry scenarios and challenges.',image:'/images/training/real-project.png'},
            { step:'03',title:'Expert Mentorship',desc:'1-on-1 guidance from currently working MNC professionals throughout your journey.',image:'/images/training/mentorship.png'},
            { step:'04',title:'Placement Training',desc:'Resume building, mock interviews, aptitude training, and HR round preparation.',image:'/images/training/placement.png'},
          ].map(({ step, title, desc, image }) => (
            <div key={step} style={{ background:'#fff', border:'1px solid #e2e8f0', borderRadius:'16px', overflow:'hidden', boxShadow:'0 2px 8px rgba(0,0,0,.04)' }}>
              <img src={image} alt={title} style={{width:'100%',height:'170px',objectFit:'cover'}}/>
              <div style={{padding:'24px'}}>
              <div style={{ fontSize:'12px',fontWeight:800,color:'#4f46e5',marginBottom:'12px',letterSpacing:'1px' }}>STEP {step}</div>
              <div style={{ fontSize:'16px',fontWeight:700,color:'#0f2044',marginBottom:'8px' }}>{title}</div>
              <div style={{ fontSize:'13px',color:'#64748b',lineHeight:1.7 }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Placement Support & Industry Partnerships */}
      <div style={{ background: '#fff', padding: '60px 24px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px' }}>
          <div>
            <div style={{ display: 'inline-block', background: '#e8f0fe', color: '#1a3c6e', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', marginBottom: '16px' }}>PLACEMENT SUPPORT</div>
            <h2 style={{ fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: 800, color: '#0f2044', marginBottom: '16px' }}>100% Placement Assistance</h2>
            <p style={{ color: '#64748b', lineHeight: 1.8, marginBottom: '20px' }}>We don't just train you — we get you placed. Our dedicated placement team works with 200+ hiring partners to connect students with the best opportunities.</p>
            {['Resume & LinkedIn profile building', 'Mock interviews with industry experts', 'Aptitude & soft skills training', 'Direct referrals to hiring partners', 'Interview scheduling & follow-up support'].map(item => (
              <div key={item} style={{ display: 'flex', gap: '10px', marginBottom: '10px', alignItems: 'center' }}>
                <span style={{ color: '#10b981', fontSize: '16px', flexShrink: 0 }}>✔</span>
                <span style={{ color: '#64748b', fontSize: '14px' }}>{item}</span>
              </div>
            ))}
          </div>
          <div>
            <div style={{ display: 'inline-block', background: '#e8f0fe', color: '#1a3c6e', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', marginBottom: '16px' }}>INDUSTRY PARTNERSHIPS</div>
            <h2 style={{ fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: 800, color: '#0f2044', marginBottom: '16px' }}>200+ Hiring Partners</h2>
            <p style={{ color: '#64748b', lineHeight: 1.8, marginBottom: '20px' }}>Our strong industry network ensures our students get placed in top companies across India and abroad.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {hiringPartners.map(c => (
                <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: '8px', border: '1.5px solid #e2e8f0', borderRadius: '8px', padding: '8px 14px', background: '#f8fafc' }}>
                  {c.wordmark ? (
                    <span style={{ fontSize: '13px', fontWeight: 800, color: c.color }}>{c.name}</span>
                  ) : (
                    <>
                      <img src={c.logo} alt={c.name} style={{ height: '18px', maxWidth: '60px', objectFit: 'contain' }} />
                      <span style={{ fontSize: '13px', fontWeight: 600, color: '#0f2044' }}>{c.name}</span>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Career Development Focus */}
      <div style={{ background: 'linear-gradient(135deg, #1a3c6e 0%, #4f46e5 100%)', padding: '60px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, color: '#fff', marginBottom: '16px' }}>Career Development Focus</h2>
          <p style={{ color: 'rgba(255,255,255,.85)', lineHeight: 1.8, fontSize: '16px', marginBottom: '32px' }}>
            At ITQHub, career development is at the heart of everything we do. From day one, we focus on making you industry-ready with the right skills, attitude, and connections to land your dream job.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '16px' }}>
            {['🚀 Job-Ready Skills', '🤝 Industry Network', '📄 Resume Building', '🎯 Interview Prep', '💼 Career Guidance'].map(item => (
              <span key={item} style={{ background: 'rgba(255,255,255,.15)', border: '1px solid rgba(255,255,255,.3)', color: '#fff', padding: '10px 18px', borderRadius: '30px', fontSize: '14px', fontWeight: 600 }}>{item}</span>
            ))}
          </div>
        </div>
      </div>

    </div>
  )
}