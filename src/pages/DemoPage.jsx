import { useState } from 'react'

export default function DemoPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', course: '', preferredTime: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const courses = [
    'Data Analyst',
    'Data Science & Gen AI',
    'Java Full Stack Development',
    'Salesforce Training',
    'ServiceNow Training',
    'Full Stack Web Development (MERN)',
    'AWS Cloud',
    'DevOps with Docker & Kubernetes',
    'Digital Marketing Mastery',
    'Data Science & Machine Learning',
    'Java Full Stack with Spring Boot',
  ]

  // Validate a single field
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
        if (!/^[6-9]\d{9}$/.test(value)) return 'Enter a valid 10-digit Indian mobile number'
        return ''
      case 'course':
        if (!value) return 'Please select a course'
        return ''
      case 'preferredTime':
        if (!value) return 'Please select preferred time'
        return ''
      default:
        return ''
    }
  }

  // Validate all fields on submit
  const validateAll = () => {
    const newErrors = {}
    Object.keys(form).forEach(key => {
      const error = validateField(key, form[key])
      if (error) newErrors[key] = error
    })
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // On blur: validate only the touched field
  const handleBlur = (field) => {
    const error = validateField(field, form[field])
    setErrors(prev => ({ ...prev, [field]: error }))
  }

  // Phone: only allow digits, max 10
  const handlePhoneChange = (e) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 10)
    setForm(prev => ({ ...prev, phone: val }))
    setErrors(prev => ({ ...prev, phone: '' }))
  }

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const handleSubmit = () => {
    if (validateAll()) setSubmitted(true)
  }

  const inputStyle = (field) => ({
    width: '100%',
    padding: '12px 16px',
    borderRadius: '10px',
    border: `1.5px solid ${errors[field] ? '#ef4444' : '#e2e8f0'}`,
    fontSize: '15px',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.2s',
  })

  const selectStyle = (field) => ({
    ...inputStyle(field),
    background: '#fff',
    cursor: 'pointer',
  })

  if (submitted) return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc' }}>
      <div style={{ textAlign: 'center', background: '#fff', padding: '60px 40px', borderRadius: '20px', boxShadow: '0 8px 40px rgba(0,0,0,.1)', maxWidth: '400px' }}>
        <div style={{ fontSize: '60px', marginBottom: '20px' }}>🎉</div>
        <h2 style={{ fontSize: '28px', fontWeight: 800, color: '#0f2044', marginBottom: '12px' }}>Demo Booked!</h2>
        <p style={{ color: '#64748b', fontSize: '16px', marginBottom: '8px' }}>Our team will contact you within 24 hours.</p>
        <p style={{ color: '#1a3c6e', fontWeight: 600 }}>Course: {form.course}</p>
      </div>
    </div>
  )

  return (
    <div style={{ minHeight: '80vh', background: '#f8fafc', padding: '60px 20px' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', background: '#fff', borderRadius: '20px', padding: '40px', boxShadow: '0 8px 40px rgba(0,0,0,.1)' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ display: 'inline-block', background: '#e8f0fe', color: '#1a3c6e', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', marginBottom: '12px' }}>FREE DEMO CLASS</div>
          <h2 style={{ fontSize: '28px', fontWeight: 800, color: '#0f2044', marginBottom: '8px' }}>Book Your Free Demo</h2>
          <p style={{ color: '#64748b' }}>Experience our teaching style before enrolling — No commitment required!</p>
        </div>

        {/* Full Name */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '14px', fontWeight: 600, color: '#0f2044', display: 'block', marginBottom: '8px' }}>Full Name *</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={form.name}
            onChange={e => handleChange('name', e.target.value)}
            onBlur={() => handleBlur('name')}
            style={inputStyle('name')}
          />
          {errors.name && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px' }}>⚠️ {errors.name}</p>}
        </div>

        {/* Email */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '14px', fontWeight: 600, color: '#0f2044', display: 'block', marginBottom: '8px' }}>Email Address *</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={e => handleChange('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            style={inputStyle('email')}
          />
          {errors.email && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px' }}>⚠️ {errors.email}</p>}
        </div>

        {/* Phone */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '14px', fontWeight: 600, color: '#0f2044', display: 'block', marginBottom: '8px' }}>Phone Number *</label>
          <input
            type="tel"
            placeholder="Enter 10-digit mobile number"
            value={form.phone}
            onChange={handlePhoneChange}
            onBlur={() => handleBlur('phone')}
            style={inputStyle('phone')}
            maxLength={10}
            inputMode="numeric"
          />
          {errors.phone && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px' }}>⚠️ {errors.phone}</p>}
        </div>

        {/* Course */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '14px', fontWeight: 600, color: '#0f2044', display: 'block', marginBottom: '8px' }}>Select Course *</label>
          <select
            value={form.course}
            onChange={e => handleChange('course', e.target.value)}
            onBlur={() => handleBlur('course')}
            style={selectStyle('course')}
          >
            <option value="">Choose a course...</option>
            {courses.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.course && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px' }}>⚠️ {errors.course}</p>}
        </div>

        {/* Preferred Time */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '14px', fontWeight: 600, color: '#0f2044', display: 'block', marginBottom: '8px' }}>Preferred Demo Time *</label>
          <select
            value={form.preferredTime}
            onChange={e => handleChange('preferredTime', e.target.value)}
            onBlur={() => handleBlur('preferredTime')}
            style={selectStyle('preferredTime')}
          >
            <option value="">Select preferred time...</option>
            <option value="Morning (9AM - 12PM)">Morning (9AM - 12PM)</option>
            <option value="Afternoon (12PM - 4PM)">Afternoon (12PM - 4PM)</option>
            <option value="Evening (4PM - 7PM)">Evening (4PM - 7PM)</option>
            <option value="Weekend">Weekend</option>
          </select>
          {errors.preferredTime && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px' }}>⚠️ {errors.preferredTime}</p>}
        </div>

        {/* Message */}
        <div style={{ marginBottom: '24px' }}>
          <label style={{ fontSize: '14px', fontWeight: 600, color: '#0f2044', display: 'block', marginBottom: '8px' }}>Message (Optional)</label>
          <textarea
            placeholder="Any specific topics you want to cover in the demo?"
            value={form.message}
            onChange={e => handleChange('message', e.target.value)}
            rows={3}
            style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1.5px solid #e2e8f0', fontSize: '15px', outline: 'none', boxSizing: 'border-box', resize: 'vertical' }}
          />
        </div>

        <button
          onClick={handleSubmit}
          style={{ width: '100%', background: '#1a3c6e', color: '#fff', border: 'none', padding: '14px', borderRadius: '30px', fontWeight: 700, fontSize: '16px', cursor: 'pointer' }}
        >
          Book Free Demo →
        </button>
        <p style={{ textAlign: 'center', fontSize: '12px', color: '#64748b', marginTop: '16px' }}>
          🔒 Your information is safe with us. No spam, ever.
        </p>
      </div>
    </div>
  )
}