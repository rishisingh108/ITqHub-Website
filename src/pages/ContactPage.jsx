import { useState } from 'react'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Full name is required'
    else if (form.name.trim().length < 3) newErrors.name = 'Name must be at least 3 characters'
    else if (!/^[a-zA-Z\s]+$/.test(form.name.trim())) newErrors.name = 'Name must contain only letters'

    if (!form.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Enter a valid email address'

    if (form.phone && !/^[6-9]\d{9}$/.test(form.phone)) newErrors.phone = 'Enter a valid 10-digit mobile number'

    if (!form.message.trim()) newErrors.message = 'Message is required'
    else if (form.message.trim().length < 10) newErrors.message = 'Message must be at least 10 characters'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  if (submitted) return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc' }}>
      <div style={{ textAlign: 'center', background: '#fff', padding: '60px 40px', borderRadius: '20px', boxShadow: '0 8px 40px rgba(0,0,0,.1)' }}>
        <div style={{ fontSize: '60px', marginBottom: '20px' }}>✅</div>
        <h2 style={{ fontSize: '28px', fontWeight: 800, color: '#0f2044', marginBottom: '12px' }}>Message Sent!</h2>
        <p style={{ color: '#64748b' }}>We'll get back to you within 24 hours.</p>
      </div>
    </div>
  )

  return (
    <div style={{ minHeight: '80vh', background: '#f8fafc', padding: '60px 24px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px', alignItems: 'start' }}>

        {/* Left */}
        <div>
          <div style={{ display: 'inline-block', background: '#e8f0fe', color: '#1a3c6e', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', marginBottom: '16px' }}>CONTACT US</div>
          <h2 style={{ fontSize: 'clamp(24px,4vw,36px)', fontWeight: 800, color: '#0f2044', marginBottom: '20px' }}>Get In Touch</h2>
          <p style={{ color: '#64748b', lineHeight: 1.8, marginBottom: '32px' }}>Have questions? Our team is here to help you start your tech career journey.</p>
          {[['📍', 'Address', 'Hyderabad, Telangana, India – 500 072'],
            ['📞', 'Phone', '+91 98765 43210'],
            ['✉️', 'Email', 'info@itqhub.com'],
            ['🕐', 'Working Hours', 'Mon – Sat: 9:00 AM – 7:00 PM']
          ].map(([icon, label, value]) => (
            <div key={label} style={{ display: 'flex', gap: '16px', marginBottom: '20px', alignItems: 'flex-start' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#e8f0fe', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>{icon}</div>
              <div>
                <div style={{ fontWeight: 700, color: '#0f2044', marginBottom: '4px' }}>{label}</div>
                <div style={{ color: '#64748b', fontSize: '14px' }}>{value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Form */}
        <div style={{ background: '#fff', borderRadius: '20px', padding: '32px', boxShadow: '0 8px 40px rgba(0,0,0,.08)' }}>
          <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#0f2044', marginBottom: '24px' }}>Send us a Message</h3>

          {/* Name */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '14px', fontWeight: 600, color: '#0f2044', display: 'block', marginBottom: '8px' }}>Full Name *</label>
            <input type="text" placeholder="Your full name" value={form.name}
              onChange={e => { setForm({ ...form, name: e.target.value }); setErrors({ ...errors, name: '' }) }}
              style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: `1.5px solid ${errors.name ? '#ef4444' : '#e2e8f0'}`, fontSize: '15px', outline: 'none', boxSizing: 'border-box' }} />
            {errors.name && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px' }}>⚠️ {errors.name}</p>}
          </div>

          {/* Email */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '14px', fontWeight: 600, color: '#0f2044', display: 'block', marginBottom: '8px' }}>Email Address *</label>
            <input type="email" placeholder="Your email address" value={form.email}
              onChange={e => { setForm({ ...form, email: e.target.value }); setErrors({ ...errors, email: '' }) }}
              style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: `1.5px solid ${errors.email ? '#ef4444' : '#e2e8f0'}`, fontSize: '15px', outline: 'none', boxSizing: 'border-box' }} />
            {errors.email && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px' }}>⚠️ {errors.email}</p>}
          </div>

          {/* Phone */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '14px', fontWeight: 600, color: '#0f2044', display: 'block', marginBottom: '8px' }}>Phone Number (Optional)</label>
            <input type="tel" placeholder="Your phone number" value={form.phone}
              onChange={e => { setForm({ ...form, phone: e.target.value }); setErrors({ ...errors, phone: '' }) }}
              style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: `1.5px solid ${errors.phone ? '#ef4444' : '#e2e8f0'}`, fontSize: '15px', outline: 'none', boxSizing: 'border-box' }} />
            {errors.phone && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px' }}>⚠️ {errors.phone}</p>}
          </div>

          {/* Message */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ fontSize: '14px', fontWeight: 600, color: '#0f2044', display: 'block', marginBottom: '8px' }}>Message *</label>
            <textarea placeholder="How can we help you?" value={form.message}
              onChange={e => { setForm({ ...form, message: e.target.value }); setErrors({ ...errors, message: '' }) }}
              rows={4}
              style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: `1.5px solid ${errors.message ? '#ef4444' : '#e2e8f0'}`, fontSize: '15px', outline: 'none', boxSizing: 'border-box', resize: 'vertical' }} />
            {errors.message && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px' }}>⚠️ {errors.message}</p>}
          </div>

          <button onClick={() => { if (validate()) setSubmitted(true) }}
            style={{ width: '100%', background: '#1a3c6e', color: '#fff', border: 'none', padding: '14px', borderRadius: '30px', fontWeight: 700, fontSize: '16px', cursor: 'pointer' }}>
            Send Message →
          </button>
        </div>
      </div>
    </div>
  )
}