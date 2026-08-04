import tcsLogo from '../assets/logos/tcs.png'
import capgeminiLogo from '../assets/logos/capgemini.png'
import techMahindraLogo from '../assets/logos/techmahindra.png'
import hclLogo from '../assets/logos/hcl.png'
import cognizantLogo from '../assets/logos/cognizant.png'
import infosysLogo from '../assets/logos/infosys.svg'
import wiproLogo from '../assets/logos/wipro.svg'
import accentureLogo from '../assets/logos/accenture.svg'
import amdLogo from '../assets/logos/amd.svg'
import amexLogo from '../assets/logos/americanexpress.svg'
import appleLogo from '../assets/logos/apple.svg'
import autodeskLogo from '../assets/logos/autodesk.svg'
import intelLogo from '../assets/logos/intel.svg'
import netflixLogo from '../assets/logos/netflix.svg'
import nvidiaLogo from '../assets/logos/nvidia.svg'
import uberLogo from '../assets/logos/uber.svg'
import zohoLogo from '../assets/logos/zoho.svg'
import googleLogo from '../assets/logos/google.svg'
import sapLogo from '../assets/logos/sap.svg'
import ciscoLogo from '../assets/logos/cisco.svg'
import metaLogo from '../assets/logos/meta.svg'
import dellLogo from '../assets/logos/dell.svg'
import hpLogo from '../assets/logos/hp.svg'
import paypalLogo from '../assets/logos/paypal.svg'
import { GraduationCap, Rocket, Users, BookOpen, Trophy, Monitor } from 'lucide-react'
import CountUp from './CountUp'
import LogoMarquee from './LogoMarquee'

const stats = [
  { icon: <GraduationCap size={24} />, num: '5,000+', label: 'Students Placed', color: '#3b82f6', bg: '#eff6ff' },
  { icon: <Rocket size={24} />, num: '98%', label: 'Placement Rate', color: 'var(--navy)', bg: 'var(--indigo-light)' },
  { icon: <Users size={24} />, num: '200+', label: 'Hiring Partners', color: 'var(--success)', bg: 'var(--success-light)' },
  { icon: <BookOpen size={24} />, num: '50+', label: 'Expert Trainers', color: '#8b5cf6', bg: '#f5f3ff' },
  { icon: <Trophy size={24} />, num: '8+', label: 'Years Experience', color: 'var(--amber)', bg: '#fffbeb' },
  { icon: <Monitor size={24} />, num: '15+', label: 'Live Projects', color: '#ef4444', bg: '#fef2f2' },
]

// showName: true for every logo that is a plain SVG icon mark (guarantees the
// company name is always legible even if a particular icon renders faint or
// gets stripped by a browser extension). The 5 bundled PNGs already contain
// the full brand wordmark baked into the image, so we skip the label there.
const companies = [
  { name: 'TCS', logo: tcsLogo },
  { name: 'Capgemini', logo: capgeminiLogo },
  { name: 'Cognizant', logo: cognizantLogo },
  { name: 'HCL', logo: hclLogo },
  { name: 'Tech Mahindra', logo: techMahindraLogo },
  { name: 'Infosys', logo: infosysLogo, showName: true },
  { name: 'Wipro', logo: wiproLogo, showName: true },
  { name: 'Accenture', logo: accentureLogo, showName: true },
  { name: 'AMD', logo: amdLogo, showName: true },
  { name: 'American Express', logo: amexLogo, showName: true },
  { name: 'Apple', logo: appleLogo, showName: true },
  { name: 'Autodesk', logo: autodeskLogo, showName: true },
  { name: 'Intel', logo: intelLogo, showName: true },
  { name: 'Netflix', logo: netflixLogo, showName: true },
  { name: 'Nvidia', logo: nvidiaLogo, showName: true },
  { name: 'Uber', logo: uberLogo, showName: true },
  { name: 'Zoho', logo: zohoLogo, showName: true },
  { name: 'Google', logo: googleLogo, showName: true },
  { name: 'SAP', logo: sapLogo, showName: true },
  { name: 'Cisco', logo: ciscoLogo, showName: true },
  { name: 'Meta', logo: metaLogo, showName: true },
  { name: 'Dell', logo: dellLogo, showName: true },
  { name: 'HP', logo: hpLogo, showName: true },
  { name: 'PayPal', logo: paypalLogo, showName: true },
]

export default function Stats() {
  return (
    <>
      <div style={{ background: '#fff', padding: '40px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '16px', maxWidth: '1200px', margin: '0 auto' }}>
          {stats.map((s) => (
            <div key={s.label} className="card-lift" style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: '16px', padding: '20px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,.04)' }}>
              <div className="icon-pop" style={{ width: '48px', height: '48px', borderRadius: '12px', background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', color: s.color }}>
                {s.icon}
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800, color: s.color, marginBottom: '4px' }}><CountUp value={s.num} /></div>
              <div style={{ fontSize: '12px', color: 'var(--muted)' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: '#fff', padding: '20px 24px 50px', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 3.5vw, 32px)', fontWeight: 800, color: 'var(--heading)', marginBottom: '10px' }}>
          Our ITqHub Learners Work Here!
        </h2>
        <div style={{ width: '80px', height: '3px', background: 'var(--amber)', borderRadius: '2px', margin: '0 auto 32px' }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          <LogoMarquee items={companies.slice(0, 8)} speed={34} direction="left" />
          <LogoMarquee items={companies.slice(8, 16)} speed={38} direction="left" />
          <LogoMarquee items={companies.slice(16, 24)} speed={34} direction="left" />
        </div>
      </div>
    </>
  )
}
