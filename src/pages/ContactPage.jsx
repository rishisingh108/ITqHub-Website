import { useState } from 'react'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validateField = (name, value) => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Full name is required'
        if (value.trim().length < 3) return 'Name must be at least 3 characters'
        if (!/^[a-zA-Z\s]+$/.test(value.trim())) return 'Name must contain only letters'
        return ''
      case 'email':
        if (!value.trim()) return 'Email is required'
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a valid email address'
        return ''
      case 'phone':
        if (!value.trim()) return 'Phone number is required'
        if (!/^[6-9]\d{9}$/.test(value)) return 'Enter a valid 10-digit mobile number'
        return ''
      case 'message':
        if (!value.trim()) return 'Message is required'
        if (value.trim().length < 10) return 'Message must be at least 10 characters'
        return ''
      default:
        return ''
    }
  }

  const validateAll = () => {
    const newErrors = {}
    Object.keys(form).forEach(key => {
      const error = validateField(key, form[key])
      if (error) newErrors[key] = error
    })
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleBlur = (field) => {
    const error = validateField(field, form[field])
    setErrors(prev => ({ ...prev, [field]: error }))
  }

  const handlePhoneChange = (e) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 10)
    setForm(prev => ({ ...prev, phone: val }))
    setErrors(prev => ({ ...prev, phone: '' }))
  }

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const inputStyle = (field) => ({
    width: '100%',
    padding: '12px 16px',
    borderRadius: '10px',
    border: `1.5px solid ${errors[field] ? '#ef4444' : '#e2e8f0'}`,
    fontSize: '15px',
    outline: 'none',
    boxSizing: 'border-box',
  })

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

        {/* Left Info */}
        <div>
          <div style={{ display: 'inline-block', background: '#e8f0fe', color: '#1a3c6e', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', marginBottom: '16px' }}>CONTACT US</div>
          <h2 style={{ fontSize: 'clamp(24px,4vw,36px)', fontWeight: 800, color: '#0f2044', marginBottom: '20px' }}>Get In Touch</h2>
          <p style={{ color: '#64748b', lineHeight: 1.8, marginBottom: '32px' }}>Have questions? Our team is here to help you start your tech career journey.</p>

          {[
            ['📍', 'Address', '3rd Floor, Manjeera Trinity Corporate, JNTU-Hitech City Road, Kukatpally, Hyderabad – 500 072, Telangana'],
            ['📞', 'Phone', '+91 92814 33642'],
            ['✉️', 'Email', 'info@itqhub.com'],
            ['🕐', 'Working Hours', 'Mon – Sat: 9:00 AM – 7:00 PM'],
          ].map(([icon, label, value]) => (
            <div key={label} style={{ display: 'flex', gap: '16px', marginBottom: '20px', alignItems: 'flex-start' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#e8f0fe', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>{icon}</div>
              <div>
                <div style={{ fontWeight: 700, color: '#0f2044', marginBottom: '4px' }}>{label}</div>
                <div style={{ color: '#64748b', fontSize: '14px', lineHeight: 1.6 }}>{value}</div>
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
              onChange={e => handleChange('name', e.target.value)}
              onBlur={() => handleBlur('name')}
              style={inputStyle('name')} />
            {errors.name && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px' }}>⚠️ {errors.name}</p>}
          </div>

          {/* Email */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '14px', fontWeight: 600, color: '#0f2044', display: 'block', marginBottom: '8px' }}>Email Address *</label>
            <input type="email" placeholder="Your email address" value={form.email}
              onChange={e => handleChange('email', e.target.value)}
              onBlur={() => handleBlur('email')}
              style={inputStyle('email')} />
            {errors.email && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px' }}>⚠️ {errors.email}</p>}
          </div>

          {/* Phone - NOW MANDATORY */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '14px', fontWeight: 600, color: '#0f2044', display: 'block', marginBottom: '8px' }}>Phone Number *</label>
            <input type="tel" placeholder="Enter 10-digit mobile number" value={form.phone}
              onChange={handlePhoneChange}
              onBlur={() => handleBlur('phone')}
              style={inputStyle('phone')}
              maxLength={10}
              inputMode="numeric" />
            {errors.phone && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px' }}>⚠️ {errors.phone}</p>}
          </div>

          {/* Message */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ fontSize: '14px', fontWeight: 600, color: '#0f2044', display: 'block', marginBottom: '8px' }}>Message *</label>
            <textarea placeholder="How can we help you?" value={form.message}
              onChange={e => handleChange('message', e.target.value)}
              onBlur={() => handleBlur('message')}
              rows={4}
              style={{ ...inputStyle('message'), resize: 'vertical' }} />
            {errors.message && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px' }}>⚠️ {errors.message}</p>}
          </div>

          <button onClick={() => { if (validateAll()) setSubmitted(true) }}
            style={{ width: '100%', background: '#1a3c6e', color: '#fff', border: 'none', padding: '14px', borderRadius: '30px', fontWeight: 700, fontSize: '16px', cursor: 'pointer' }}>
            Send Message →
          </button>
        </div>
      </div>
    </div>
  )
}