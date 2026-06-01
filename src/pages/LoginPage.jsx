import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' })
  const navigate = useNavigate()

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc' }}>
      <div style={{ background: '#fff', borderRadius: '20px', padding: '48px', width: '420px', boxShadow: '0 8px 40px rgba(0,0,0,.1)' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '8px' }}>
            <div style={{ background: '#1a3c6e', color: '#fff', fontWeight: 900, fontSize: '18px', padding: '6px 10px', borderRadius: '8px' }}>IQ</div>
            <div style={{ fontSize: '22px', fontWeight: 700, color: '#0f2044' }}>ITQ<span style={{ color: '#1a3c6e' }}>Hub</span></div>
          </div>
          <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#0f2044', marginBottom: '8px' }}>Welcome Back!</h2>
          <p style={{ color: '#64748b', fontSize: '14px' }}>Login to access your courses</p>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '14px', fontWeight: 600, color: '#0f2044', display: 'block', marginBottom: '8px' }}>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1.5px solid #e2e8f0', fontSize: '15px', outline: 'none', boxSizing: 'border-box' }}
            onFocus={e => e.target.style.borderColor = '#1a3c6e'}
            onBlur={e => e.target.style.borderColor = '#e2e8f0'}
          />
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label style={{ fontSize: '14px', fontWeight: 600, color: '#0f2044', display: 'block', marginBottom: '8px' }}>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
            style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1.5px solid #e2e8f0', fontSize: '15px', outline: 'none', boxSizing: 'border-box' }}
            onFocus={e => e.target.style.borderColor = '#1a3c6e'}
            onBlur={e => e.target.style.borderColor = '#e2e8f0'}
          />
        </div>

        <button
          onClick={() => alert('Login successful!')}
          style={{ width: '100%', background: '#1a3c6e', color: '#fff', border: 'none', padding: '14px', borderRadius: '30px', fontWeight: 700, fontSize: '16px', cursor: 'pointer', marginBottom: '16px' }}>
          Login →
        </button>

        <p style={{ textAlign: 'center', fontSize: '14px', color: '#64748b' }}>
          Don't have an account?{' '}
          <span onClick={() => navigate('/demo')} style={{ color: '#1a3c6e', fontWeight: 600, cursor: 'pointer' }}>Register Free</span>
        </p>
      </div>
    </div>
  )
}