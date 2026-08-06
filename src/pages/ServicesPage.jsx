import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Globe, Smartphone, Code2, ShoppingCart, PenTool, Bot, Cloud, Database, Plug, Wrench, ArrowRight, CheckCircle2 } from 'lucide-react'

const services = [
  {
    slug: 'website-development', name: 'Website Development', icon: Globe,
    desc: 'Fast, responsive, and SEO-ready websites built with modern frameworks — from marketing sites to complex web platforms.',
    points: ['Custom responsive design', 'SEO & performance optimized', 'CMS & headless architecture'],
  },
  {
    slug: 'mobile-app-development', name: 'Mobile App Development', icon: Smartphone,
    desc: 'Native and cross-platform mobile apps for iOS and Android, built for scale and a seamless user experience.',
    points: ['iOS, Android & cross-platform', 'Flutter & React Native', 'App Store deployment support'],
  },
  {
    slug: 'custom-software-development', name: 'Custom Software Development', icon: Code2,
    desc: 'Tailored software solutions engineered around your exact business workflows and requirements.',
    points: ['End-to-end product engineering', 'Scalable architecture', 'Legacy system modernization'],
  },
  {
    slug: 'ecommerce-development', name: 'E-commerce Development', icon: ShoppingCart,
    desc: 'Full-featured online stores with secure payments, inventory management, and conversion-focused design.',
    points: ['Shopify, WooCommerce & custom builds', 'Payment gateway integration', 'Inventory & order management'],
  },
  {
    slug: 'ui-ux-design', name: 'UI/UX Design', icon: PenTool,
    desc: 'User research-driven design that turns complex products into simple, intuitive, and delightful experiences.',
    points: ['User research & wireframing', 'Interactive prototypes', 'Design systems'],
  },
  {
    slug: 'ai-automation-solutions', name: 'AI & Automation Solutions', icon: Bot,
    desc: 'Practical AI integrations and workflow automation that save time and cut operational costs.',
    points: ['LLM & chatbot integration', 'Workflow automation', 'Predictive analytics'],
  },
  {
    slug: 'cloud-devops-solutions', name: 'Cloud & DevOps Solutions', icon: Cloud,
    desc: 'Reliable cloud infrastructure and CI/CD pipelines that keep your product shipping fast and staying up.',
    points: ['AWS / Azure / GCP setup', 'CI/CD pipeline automation', 'Monitoring & cost optimization'],
  },
  {
    slug: 'crm-lms-development', name: 'CRM & LMS Development', icon: Database,
    desc: 'Custom CRM and Learning Management System builds designed around how your team actually works.',
    points: ['Custom CRM workflows', 'Learning management platforms', 'Salesforce customization'],
  },
  {
    slug: 'api-system-integration', name: 'API & System Integration', icon: Plug,
    desc: 'Connect the tools your business already relies on with secure, well-documented API integrations.',
    points: ['REST & GraphQL API development', 'Third-party integrations', 'Legacy system connectors'],
  },
  {
    slug: 'website-app-maintenance', name: 'Website & Application Maintenance', icon: Wrench,
    desc: 'Ongoing support, monitoring, and updates so your website or app keeps running smoothly.',
    points: ['Bug fixes & performance tuning', 'Security patching', 'Uptime monitoring'],
  },
]

export default function ServicesPage() {
  const navigate = useNavigate()

  // Scroll to the relevant service when arriving via a #slug link from the nav dropdown
  useEffect(() => {
    if (window.location.hash) {
      const el = document.getElementById(window.location.hash.slice(1))
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100)
    }
  }, [])

  return (
    <div style={{ background: 'var(--bg)', minHeight: '80vh' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, var(--ink) 0%, var(--ink-soft) 100%)', padding: '60px 24px', textAlign: 'center' }}>
        <div style={{ display: 'inline-block', background: 'rgba(255,255,255,.15)', color: '#fff', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '999px', marginBottom: '16px' }}>TECHNOLOGY SOLUTIONS</div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 5vw, 42px)', fontWeight: 900, color: '#fff', marginBottom: '12px' }}>Not Just Training. We Build Technology.</h1>
        <p style={{ color: 'rgba(255,255,255,.8)', fontSize: '16px', maxWidth: '640px', margin: '0 auto' }}>
          ITQHUB is both a career platform and a technology solutions company — we design, build, and maintain real products for real businesses.
        </p>
      </div>

      {/* Services grid */}
      <div style={{ padding: '48px 24px 70px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
          {services.map(s => {
            const Icon = s.icon
            return (
              <div key={s.slug} id={s.slug} style={{ scrollMarginTop: '90px', background: '#fff', border: '1px solid var(--border)', borderRadius: '18px', padding: '28px', boxShadow: '0 2px 10px rgba(15,32,68,.05)' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--indigo-light)', color: 'var(--indigo)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                  <Icon size={22} />
                </div>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--heading)', marginBottom: '8px' }}>{s.name}</h3>
                <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.7, marginBottom: '16px' }}>{s.desc}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
                  {s.points.map(p => (
                    <span key={p} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text)' }}>
                      <CheckCircle2 size={14} color="var(--indigo)" /> {p}
                    </span>
                  ))}
                </div>
                <button onClick={() => navigate('/contact')} className="btn btn-secondary" style={{ fontSize: '13px', padding: '9px 16px' }}>
                  Get a Quote <ArrowRight size={13} />
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
