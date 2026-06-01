import { useState } from 'react'

export default function DemoPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', course: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const courses = ['Data Science & ML', 'AWS Cloud', 'Full Stack MERN', 'DevOps & Kubernetes', 'Java Full Stack', 'Digital Marketing']

  if (submitted) return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc' }}>
      <div style={{ textAlign: 'center', background: '#fff', padding: '60px', borderRadius: '20px', boxShadow: '0 8px 40px rgba(0,0,0,.1)' }}>
        <div style={{ fontSize: '60px', marginBottom: '20px' }}>🎉</div>
        <h2 style={{ fontSize: '28px', fontWeight: 800, color: '#0f2044', marginBottom: '12px' }}>Demo Booked!</h2>
        <p style={{ color: '#64748b', fontSize: '16px' }}>Our team will contact you within 24 hours.</p>
      </div>
    </div>
  )

  return (
    <div style={{ minHeight: '80vh', background: '#f8fafc', padding: '60px 20px' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', background: '#fff', borderRadius: '20px', padding: '48px', boxShadow: '0 8px 40px rgba(0,0,0,.1)' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ display: 'inline-block', background: '#e8f0fe', color: '#1a3c6e', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', marginBottom: '12px' }}>FREE DEMO CLASS</div>
          <h2 style={{ fontSize: '28px', fontWeight: 800, color: '#0f2044', marginBottom: '8px' }}>Book Your Free Demo</h2>
          <p style={{ color: '#64748b' }}>Experience our teaching style before enrolling</p>
        </div>

        {[
          { label: 'Full Name', key: 'name', type: 'text', placeholder: 'Enter your full name' },
          { label: 'Email Address', key: 'email', type: 'email', placeholder: 'Enter your email' },
          { label: 'Phone Number', key: 'phone', type: 'tel', placeholder: 'Enter your phone number' },
        ].map(f => (
          <div key={f.key} style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '14px', fontWeight: 600, color: '#0f2044', display: 'block', marginBottom: '8px' }}>{f.label}</label>
            <input
              type={f.type}
              placeholder={f.placeholder}
              value={form[f.key]}
              onChange={e => setForm({ ...form, [f.key]: e.target.value })}
              style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1.5px solid #e2e8f0', fontSize: '15px', outline: 'none', boxSizing: 'border-box' }}
              onFocus={e => e.target.style.borderColor = '#1a3c6e'}
              onBlur={e => e.target.style.borderColor = '#e2e8f0'}
            />
          </div>
        ))}

        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '14px', fontWeight: 600, color: '#0f2044', display: 'block', marginBottom: '8px' }}>Select Course</label>
          <select
            value={form.course}
            onChange={e => setForm({ ...form, course: e.target.value })}
            style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1.5px solid #e2e8f0', fontSize: '15px', outline: 'none', boxSizing: 'border-box', background: '#fff' }}
            onFocus={e => e.target.style.borderColor = '#1a3c6e'}
            onBlur={e => e.target.style.borderColor = '#e2e8f0'}>
            <option value="">Choose a course...</option>
            {courses.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <button
          onClick={() => setSubmitted(true)}
          style={{ width: '100%', background: '#1a3c6e', color: '#fff', border: 'none', padding: '14px', borderRadius: '30px', fontWeight: 700, fontSize: '16px', cursor: 'pointer', marginTop: '8px' }}>
          Book Free Demo →
        </button>
      </div>
    </div>
  )
}