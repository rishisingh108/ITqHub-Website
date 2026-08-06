import { Building2 } from 'lucide-react'
import LogoMarquee from './LogoMarquee'
import tcsLogo from '../assets/logos/tcs.png'
import capgeminiLogo from '../assets/logos/capgemini.png'
import infosysLogo from '../assets/logos/infosys.svg'
import wiproLogo from '../assets/logos/wipro.svg'
import cognizantLogo from '../assets/logos/cognizant.png'
import hclLogo from '../assets/logos/hcl.png'
import techMahindraLogo from '../assets/logos/techmahindra.png'
import intelLogo from '../assets/logos/intel.svg'
import sapLogo from '../assets/logos/sap.svg'
import ciscoLogo from '../assets/logos/cisco.svg'
import amexLogo from '../assets/logos/americanexpress.svg'
import accentureLogo from '../assets/logos/accenture.svg'
import amdLogo from '../assets/logos/amd.svg'
import appleLogo from '../assets/logos/apple.svg'
import autodeskLogo from '../assets/logos/autodesk.svg'
import netflixLogo from '../assets/logos/netflix.svg'
import nvidiaLogo from '../assets/logos/nvidia.svg'
import uberLogo from '../assets/logos/uber.svg'
import zohoLogo from '../assets/logos/zoho.svg'
import googleLogo from '../assets/logos/google.svg'
import dellLogo from '../assets/logos/dell.svg'
import chakradharAvatar from '../assets/mentors/chakradhar.png'
import jaiAvatar from '../assets/mentors/jai-yadav.png'
import nandhiniAvatar from '../assets/mentors/nandhini-chakravarty.png'
import shivaniAvatar from '../assets/mentors/shivani.png'
import satyaAvatar from '../assets/mentors/satya-sai.png'
import akanshaAvatar from '../assets/mentors/akansha.png'
import srinivasAvatar from '../assets/mentors/srinivas-yatham.png'
import sagarAvatar from '../assets/mentors/sagar.jpg'
import phaniAvatar from '../assets/mentors/phani-chaganti.jpg'
import paulAvatar from '../assets/mentors/paul.jpg'
import venuAvatar from '../assets/mentors/venu-kankipati.webp'
import nivasAvatar from '../assets/mentors/nivas.webp'
import kevinAvatar from '../assets/mentors/kevin.jpg'
import manikantaAvatar from '../assets/mentors/manikanta.jpg'
import srikanthAvatar from '../assets/mentors/srikanth.jpg'

const mentors = [
  { name: 'Chakradhar', role: 'Salesforce Consultant', company: null, avatar: chakradharAvatar, bg: '#f5f3ff' },
  { name: 'Phani Chaganti', role: 'Salesforce Consultant', company: null, avatar: phaniAvatar, bg: '#eff6ff' },
  { name: 'Jai Yadav', role: 'Salesforce Consultant', company: null, avatar: jaiAvatar, bg: '#fff7ed' },
  { name: 'Paul', role: 'Java Developer', company: 'Infosys', companyLogo: infosysLogo, logoSize: '80px', avatar: paulAvatar, bg: 'var(--success-light)' },
  { name: 'Nandhini Chakravarty', role: 'UI/UX Designer', company: 'Capgemini', companyLogo: capgeminiLogo, logoSize: '65px', avatar: nandhiniAvatar, bg: '#fdf4ff' },
  { name: 'Shivani', role: 'Data Analyst', company: null, avatar: shivaniAvatar, bg: '#fef2f2' },
  { name: 'Venu Kankipati', role: 'Project Manager', company: 'IBM', companyLogo: null, avatar: venuAvatar, bg: '#eff6ff' },
  { name: 'Nivas', role: 'Testing', company: 'TCS', companyLogo: tcsLogo, logoSize: '55px', avatar: nivasAvatar, bg: '#f0fdf4' },
  { name: 'Kevin', role: 'Java Developer', company: 'Capgemini', companyLogo: capgeminiLogo, logoSize: '65px', avatar: kevinAvatar, bg: '#f5f3ff' },
  { name: 'Manikanta', role: 'Java Full Stack Developer', company: 'Accenture', companyLogo: accentureLogo, logoSize: '75px', avatar: manikantaAvatar, bg: '#fff7ed' },
  { name: 'Satya Sai', role: 'SAP Developer', company: 'CGI', companyLogo: null, avatar: satyaAvatar, bg: 'var(--success-light)' },
  { name: 'Akansha', role: null, company: 'Wipro', companyLogo: wiproLogo, logoSize: '60px', avatar: akanshaAvatar, bg: '#fdf4ff' },
  { name: 'Srikanth', role: 'DevOps Trainer', company: 'Deloitte', companyLogo: null, avatar: srikanthAvatar, bg: '#fef2f2' },
  { name: 'Sagar', role: 'AWS DevOps – Assistant Manager', company: null, avatar: sagarAvatar, bg: '#eff6ff' },
  { name: 'Srinivas Yatham', role: 'Medical Coding QA Manager', company: 'Wipro', companyLogo: wiproLogo, logoSize: '60px', avatar: srinivasAvatar, bg: '#f0fdf4' },
]

export default function Mentors() {
  return (
    <section style={{ padding: '60px 24px', background: '#fff' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ display: 'inline-block', background: 'var(--indigo-light)', color: 'var(--navy)', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', marginBottom: '16px' }}>OUR MENTORS</div>
          <h2 style={{ fontSize: 'clamp(28px, 5vw, 42px)', fontWeight: 800, color: 'var(--heading)', marginBottom: '14px' }}>Learn From Industry Experts</h2>
          <p style={{ fontSize: '16px', color: 'var(--muted)', maxWidth: '700px', margin: '0 auto 8px', lineHeight: 1.7 }}>All trainers are currently working professionals from top MNC companies.</p>
          <p style={{ fontSize: '14px', color: 'var(--muted)', maxWidth: '600px', margin: '0 auto 40px', lineHeight: 1.7 }}>5000+ Working Professionals, Students, and Job Seekers Trained.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '20px' }} className="mentors-grid">
          {mentors.map(m => (
            <div key={m.name} className="card-lift" style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: '16px', padding: '22px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,.04)' }}>
              <div className="avatar-pop" style={{ width: '76px', height: '76px', borderRadius: '50%', background: m.bg, overflow: 'hidden', margin: '0 auto 14px', border: '3px solid var(--border)' }}>
                <img src={m.avatar} alt={m.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--heading)', marginBottom: '4px' }}>{m.name}</div>
              {m.role && <div style={{ fontSize: '13px', color: 'var(--navy)', fontWeight: 600, marginBottom: '10px' }}>{m.role}</div>}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
                {m.company ? (
                  m.companyLogo ? (
                    <img src={m.companyLogo} alt={m.company} style={{ maxHeight: '20px', maxWidth: m.logoSize || '70px', objectFit: 'contain' }} />
                  ) : (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', fontWeight: 700, color: 'var(--heading)' }}><Building2 size={12} /> {m.company}</span>
                  )
                ) : null}
              </div>
            </div>
          ))}
        </div>
        <style>{`
          @media (max-width: 1100px) { .mentors-grid { grid-template-columns: repeat(3, 1fr) !important; } }
          @media (max-width: 900px) { .mentors-grid { grid-template-columns: repeat(2, 1fr) !important; } }
          @media (max-width: 560px) { .mentors-grid { grid-template-columns: 1fr !important; } }
        `}</style>

        <div style={{ marginTop: '40px', textAlign: 'center' }}>
          <div style={{ fontSize: '12px', letterSpacing: '2px', color: 'var(--muted)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '24px' }}>Our Trainers Come From</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
            <LogoMarquee
              items={[
                { name: 'TCS', logo: tcsLogo },
                { name: 'Infosys', logo: infosysLogo },
                { name: 'Wipro', logo: wiproLogo },
                { name: 'Capgemini', logo: capgeminiLogo },
                { name: 'Accenture', logo: accentureLogo, showName: true },
                { name: 'Cognizant', logo: cognizantLogo },
                { name: 'HCL', logo: hclLogo },
                { name: 'Tech Mahindra', logo: techMahindraLogo },
              ]}
              speed={30}
              direction="left"
            />
            <LogoMarquee
              items={[
                { name: 'IBM', showName: true },
                { name: 'Deloitte', showName: true },
                { name: 'CGI', showName: true },
                { name: 'Intel', logo: intelLogo, showName: true },
                { name: 'SAP', logo: sapLogo, showName: true },
                { name: 'Cisco', logo: ciscoLogo, showName: true },
                { name: 'American Express', logo: amexLogo, showName: true },
                { name: 'AMD', logo: amdLogo, showName: true },
              ]}
              speed={34}
              direction="left"
            />
            <LogoMarquee
              items={[
                { name: 'Apple', logo: appleLogo, showName: true },
                { name: 'Autodesk', logo: autodeskLogo, showName: true },
                { name: 'Netflix', logo: netflixLogo, showName: true },
                { name: 'Nvidia', logo: nvidiaLogo, showName: true },
                { name: 'Uber', logo: uberLogo, showName: true },
                { name: 'Zoho', logo: zohoLogo, showName: true },
                { name: 'Google', logo: googleLogo, showName: true },
                { name: 'Dell', logo: dellLogo, showName: true },
              ]}
              speed={32}
              direction="left"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
