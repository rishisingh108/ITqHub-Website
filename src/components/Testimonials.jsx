import { Star, BookOpen, ExternalLink } from 'lucide-react'
import hclLogo from '../assets/logos/hcl.png'
import cognizantLogo from '../assets/logos/cognizant.png'
import capgeminiLogo from '../assets/logos/capgemini.png'
import tcsLogo from '../assets/logos/tcs.png'

const testis = [
  { text: 'The DevOps program is extremely hands-on. We set up actual CI/CD pipelines and Kubernetes clusters. Got my first DevOps role with a 60% salary hike!', stars: 5, name: 'Sneha Patel', role: 'DevOps Engineer @ HCL Technologies', salary: '11 LPA', course: 'DevOps', companyLogo: hclLogo, logoSize: '55px' },
  { text: 'Exceptional quality of training. The Spring Boot and microservices content was exactly what companies are looking for. Got placed with a 45% salary hike!', stars: 5, name: 'Kiran Babu', role: 'Java Developer @ Cognizant', salary: '9 LPA', course: 'Java Full Stack', companyLogo: cognizantLogo, logoSize: '45px' },
  { text: 'The live campaign projects were the real deal. I ran actual Google Ads and built real SEO strategies. This helped me land my dream job at Swiggy.', stars: 4, name: 'Divya Nair', role: 'Digital Marketing Manager @ Swiggy', salary: '7 LPA', course: 'Digital Marketing', companyLogo: 'https://dl.svgcdn.com/svg/simple-icons/swiggy.svg', logoSize: '26px' },
  { text: 'ITQHub changed my life! I was a BPO executive with no tech background. After completing the Data Analytics course, I got placed at Accenture. The trainers are currently working professionals — that makes a huge difference.', stars: 5, name: 'Rahul Verma', role: 'Data Analyst @ Accenture', salary: '7.2 LPA', course: 'Data Analytics', companyLogo: 'https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg', logoSize: '28px' },
  { text: 'Best Salesforce training in Hyderabad! The trainer explained every concept with real project examples. Cleared my Salesforce Admin certification in the first attempt and got placed within 2 months.', stars: 5, name: 'Pooja Singh', role: 'Salesforce Admin @ Capgemini', salary: '8 LPA', course: 'Salesforce', companyLogo: capgeminiLogo, logoSize: '50px' },
  { text: "As a fresher, I was worried about getting placed. But ITQHub's placement team was incredibly supportive. Mock interviews, resume building, everything was covered. Got my dream job at Wipro!", stars: 5, name: 'Arjun Mehta', role: 'AWS Cloud Engineer @ Wipro', salary: '8.5 LPA', course: 'AWS Cloud', companyLogo: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Wipro_Primary_Logo_Color_RGB.svg', logoSize: '26px' },
  { text: "The Full Stack MERN course was well-structured and practical. I built 3 real projects during the course. The trainers from top MNCs give you industry-level knowledge that you won't get anywhere else.", stars: 5, name: 'Priya Reddy', role: 'Full Stack Developer @ TCS', salary: '9.5 LPA', course: 'Full Stack MERN', companyLogo: tcsLogo, logoSize: '30px' },
  { text: 'I was skeptical at first, but ITQHub exceeded my expectations. The Gen AI course content was cutting-edge. Got placed at IBM with a 70% salary hike compared to my previous job!', stars: 5, name: 'Suresh Kumar', role: 'AI/ML Engineer @ IBM', salary: '12 LPA', course: 'Data Science & Gen AI', companyLogo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg', logoSize: '28px' },
]

export default function Testimonials() {
  return (
    <section style={{ padding: '60px 24px', background: '#f8fafc' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ display: 'inline-block', background: '#e8f0fe', color: '#1a3c6e', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', marginBottom: '16px' }}>STUDENT SUCCESS STORIES</div>
          <h2 style={{ fontSize: 'clamp(28px, 5vw, 42px)', fontWeight: 800, color: '#0f2044', marginBottom: '14px' }}>What Our Students Say</h2>
          <p style={{ fontSize: '16px', color: '#64748b', maxWidth: '600px', margin: '0 auto 12px' }}>Real stories from real students who transformed their careers with ITQHub.</p>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginBottom: '40px' }}>
            {[1,2,3,4,5].map(i => <Star key={i} size={20} fill="#f59e0b" color="#f59e0b" />)}
            <span style={{ fontWeight: 700, color: '#0f2044' }}>4.9/5</span>
            <span style={{ color: '#64748b', fontSize: '14px' }}>based on 500+ student reviews</span>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }} className="testis-grid">
          {testis.map(t => (
            <div key={t.name} className="card-lift" style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,.04)' }}>
              <div style={{ fontSize: '32px', color: '#1a3c6e', fontFamily: 'Georgia,serif', lineHeight: 1, marginBottom: '12px' }}>"</div>
              <div style={{ fontSize: '14px', color: '#1e293b', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '16px' }}>{t.text}</div>
              <div style={{ display: 'flex', gap: '2px', marginBottom: '14px' }}>
                {Array.from({ length: t.stars }).map((_, i) => <Star key={i} size={14} fill="#f59e0b" color="#f59e0b" />)}
              </div>
              <div style={{ height: '1px', background: '#f1f5f9', marginBottom: '14px' }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '10px', background: '#f8fafc', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <img src={t.companyLogo} alt="company logo" style={{ maxWidth: t.logoSize, maxHeight: t.logoSize, objectFit: 'contain' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '14px', color: '#0f2044' }}>{t.name}</div>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>{t.role}</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '10px', flexWrap: 'wrap', gap: '8px' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#f8fafc', border: '1px solid #e2e8f0', padding: '5px 10px', borderRadius: '8px', fontSize: '12px' }}>
                  <BookOpen size={11} /> {t.course}
                </div>
                <div style={{ background: '#ecfdf5', color: '#10b981', fontWeight: 700, fontSize: '12px', padding: '3px 10px', borderRadius: '10px' }}>{t.salary}</div>
              </div>
            </div>
          ))}
        </div>
        <style>{`
          @media (max-width: 1024px) { .testis-grid { grid-template-columns: repeat(2, 1fr) !important; } }
          @media (max-width: 560px) { .testis-grid { grid-template-columns: 1fr !important; } }
        `}</style>
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <a href="https://www.google.com/maps/search/ITQHub+Hyderabad" target="_blank" rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: '#fff', border: '2px solid #e2e8f0', padding: '12px 24px', borderRadius: '30px', textDecoration: 'none', fontWeight: 600, color: '#0f2044', fontSize: '14px', boxShadow: '0 2px 8px rgba(0,0,0,.06)' }}>
            <Star size={18} fill="#f59e0b" color="#f59e0b" /> Read More Reviews on Google <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}
