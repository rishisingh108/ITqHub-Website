import { useState } from 'react'
import { Phone, Plus, X } from 'lucide-react'

const faqs = [
  { q: 'Do I need prior experience to join?', a: 'No! Most of our courses start from basics. We have beginner-friendly tracks designed for freshers and career changers.' },
  { q: 'How is the placement support provided?', a: 'Our dedicated placement team provides resume building, mock interviews, LinkedIn profile optimization, and direct referrals to 200+ hiring partner companies.' },
  { q: 'Are the sessions recorded?', a: 'Yes! All live sessions are recorded and made available through our student portal. You can revisit any class anytime during your course duration.' },
  { q: 'What is the refund policy?', a: "We offer a 7-day money-back guarantee. If you're not satisfied after the first week of training, we'll process a full refund — no questions asked." },
  { q: 'Can I switch batches?', a: 'Yes! You can switch between morning, evening, weekend, or weekday batches based on your availability. Just inform us 48 hours in advance.' },
]

export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section style={{ padding: '60px 24px', background: '#fff' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px', alignItems: 'start' }}>
        <div>
          <div style={{ display: 'inline-block', background: 'var(--indigo-light)', color: 'var(--navy)', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', marginBottom: '16px' }}>FAQ</div>
          <h2 style={{ fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, color: 'var(--heading)', lineHeight: 1.2, marginBottom: '16px' }}>Frequently Asked Questions</h2>
          <p style={{ color: 'var(--muted)', fontSize: '15px', marginBottom: '24px' }}>Can't find what you're looking for? Our team is happy to help.</p>
          <button className="btn-anim" style={{ background: 'var(--navy)', color: '#fff', border: 'none', padding: '14px 28px', borderRadius: '30px', fontWeight: 700, fontSize: '15px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Phone size={16} /> Call Us Now
          </button>
        </div>
        <div>
          {faqs.map((f, i) => (
            <div key={i} onClick={() => setOpen(open === i ? -1 : i)} style={{ border: `1.5px solid ${open === i ? 'var(--indigo)' : 'var(--border)'}`, borderRadius: '12px', marginBottom: '10px', overflow: 'hidden', cursor: 'pointer', transition: 'border-color .25s ease, transform .2s ease' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 18px', fontWeight: 600, fontSize: '14px', color: open === i ? 'var(--indigo)' : '#1e293b' }}>
                {f.q}
                <span style={{ color: 'var(--indigo)', flexShrink: 0, marginLeft: '8px' }}>
                  {open === i ? <X size={18} /> : <Plus size={18} />}
                </span>
              </div>
              {open === i && <div style={{ padding: '0 18px 16px', fontSize: '14px', color: 'var(--muted)', lineHeight: 1.7 }}>{f.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}