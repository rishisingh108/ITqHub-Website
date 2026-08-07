import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

export default function EnrollPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const courseName = location.state?.courseName || ''

  const [form, setForm] = useState({ name: '', email: '', phone: '', qualification: '', experience: '', course: courseName, mode: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const courses = ['Data Analyst', 'Data Science & Gen AI', 'Java Full Stack Development', 'Salesforce Training', 'ServiceNow Training', 'Full Stack Web Development (MERN)', 'AWS Cloud', 'DevOps with Docker & Kubernetes', 'Digital Marketing Mastery', 'Data Science & Machine Learning', 'Java Full Stack with Spring Boot']

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Full name is required'
    else if (form.name.trim().length < 3) newErrors.name = 'Name must be at least 3 characters'
    else if (!/^[a-zA-Z\s]+$/.test(form.name.trim())) newErrors.name = 'Name must contain only letters'

    if (!form.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Enter a valid email address'

    if (!form.phone.trim()) newErrors.phone = 'Phone number is required'
    else if (!/^[6-9]\d{9}$/.test(form.phone)) newErrors.phone = 'Enter a valid 10-digit Indian mobile number'

    if (!form.qualification) newErrors.qualification = 'Please select your qualification'
    if (!form.experience) newErrors.experience = 'Please select your experience level'
    if (!form.course) newErrors.course = 'Please select a course'
    if (!form.mode) newErrors.mode = 'Please select learning mode'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  if (submitted) return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc' }}>
      <div style={{ textAlign: 'center', background: '#fff', padding: '60px 40px', borderRadius: '20px', boxShadow: '0 8px 40px rgba(0,0,0,.1)', maxWidth: '400px' }}>
        <div style={{ fontSize: '60px', marginBottom: '20px' }}>🎓</div>
        <h2 style={{ fontSize: '28px', fontWeight: 800, color: '#0f2044', marginBottom: '12px' }}>Enrollment Successful!</h2>
        <p style={{ color: '#64748b', fontSize: '16px', marginBottom: '8px' }}>Our counselor will contact you within 2 hours.</p>
        <p style={{ color: '#1a3c6e', fontWeight: 600, marginBottom: '24px' }}>Course: {form.course}</p>
        <button onClick={() => navigate('/')} style={{ background: '#1a3c6e', color: '#fff', border: 'none', padding: '12px 28px', borderRadius: '24px', fontWeight: 700, cursor: 'pointer' }}>Back to Home</button>
      </div>
    </div>
  )

  return (
    <div style={{ minHeight: '80vh', background: '#f8fafc', padding: '60px 20px' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', background: '#fff', borderRadius: '20px', padding: '40px', boxShadow: '0 8px 40px rgba(0,0,0,.1)' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ display: 'inline-block', background: '#e8f0fe', color: '#1a3c6e', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', marginBottom: '12px' }}>COURSE ENROLLMENT</div>
          <h2 style={{ fontSize: '28px', fontWeight: 800, color: '#0f2044', marginBottom: '8px' }}>Enroll Now</h2>
          <p style={{ color: '#64748b' }}>Fill in your details to register for the course. Our team will reach out shortly!</p>
        </div>

        {/* Full Name */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '14px', fontWeight: 600, color: '#0f2044', display: 'block', marginBottom: '8px' }}>Full Name *</label>
          <input type="text" placeholder="Enter your full name" value={form.name}
            onChange={e => { setForm({ ...form, name: e.target.value }); setErrors({ ...errors, name: '' }) }}
            style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: `1.5px solid ${errors.name ? '#ef4444' : '#e2e8f0'}`, fontSize: '15px', outline: 'none', boxSizing: 'border-box' }} />
          {errors.name && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px' }}>⚠️ {errors.name}</p>}
        </div>

        {/* Email */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '14px', fontWeight: 600, color: '#0f2044', display: 'block', marginBottom: '8px' }}>Email Address *</label>
          <input type="email" placeholder="Enter your email" value={form.email}
            onChange={e => { setForm({ ...form, email: e.target.value }); setErrors({ ...errors, email: '' }) }}
            style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: `1.5px solid ${errors.email ? '#ef4444' : '#e2e8f0'}`, fontSize: '15px', outline: 'none', boxSizing: 'border-box' }} />
          {errors.email && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px' }}>⚠️ {errors.email}</p>}
        </div>

        {/* Phone */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '14px', fontWeight: 600, color: '#0f2044', display: 'block', marginBottom: '8px' }}>Phone Number *</label>
          <input type="tel" placeholder="Enter 10-digit mobile number" value={form.phone}
            onChange={e => { setForm({ ...form, phone: e.target.value }); setErrors({ ...errors, phone: '' }) }}
            style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: `1.5px solid ${errors.phone ? '#ef4444' : '#e2e8f0'}`, fontSize: '15px', outline: 'none', boxSizing: 'border-box' }} />
          {errors.phone && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px' }}>⚠️ {errors.phone}</p>}
        </div>

        {/* Qualification */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '14px', fontWeight: 600, color: '#0f2044', display: 'block', marginBottom: '8px' }}>Highest Qualification *</label>
          <select value={form.qualification}
            onChange={e => { setForm({ ...form, qualification: e.target.value }); setErrors({ ...errors, qualification: '' }) }}
            style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: `1.5px solid ${errors.qualification ? '#ef4444' : '#e2e8f0'}`, fontSize: '15px', outline: 'none', boxSizing: 'border-box', background: '#fff' }}>
            <option value="">Select qualification...</option>
            <option value="10th">10th</option>
            <option value="12th">12th</option>
            <option value="Diploma">Diploma</option>
            <option value="Bachelor's Degree">Bachelor's Degree</option>
            <option value="Master's Degree">Master's Degree</option>
            <option value="PhD">PhD</option>
          </select>
          {errors.qualification && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px' }}>⚠️ {errors.qualification}</p>}
        </div>

        {/* Experience */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '14px', fontWeight: 600, color: '#0f2044', display: 'block', marginBottom: '8px' }}>Work Experience *</label>
          <select value={form.experience}
            onChange={e => { setForm({ ...form, experience: e.target.value }); setErrors({ ...errors, experience: '' }) }}
            style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: `1.5px solid ${errors.experience ? '#ef4444' : '#e2e8f0'}`, fontSize: '15px', outline: 'none', boxSizing: 'border-box', background: '#fff' }}>
            <option value="">Select experience...</option>
            <option value="Fresher (0 years)">Fresher (0 years)</option>
            <option value="0-1 years">0-1 years</option>
            <option value="1-3 years">1-3 years</option>
            <option value="3-5 years">3-5 years</option>
            <option value="5+ years">5+ years</option>
          </select>
          {errors.experience && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px' }}>⚠️ {errors.experience}</p>}
        </div>

        {/* Course */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '14px', fontWeight: 600, color: '#0f2044', display: 'block', marginBottom: '8px' }}>Select Course *</label>
          <select value={form.course}
            onChange={e => { setForm({ ...form, course: e.target.value }); setErrors({ ...errors, course: '' }) }}
            style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: `1.5px solid ${errors.course ? '#ef4444' : '#e2e8f0'}`, fontSize: '15px', outline: 'none', boxSizing: 'border-box', background: '#fff' }}>
            <option value="">Choose a course...</option>
            {courses.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.course && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px' }}>⚠️ {errors.course}</p>}
        </div>

        {/* Mode */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '14px', fontWeight: 600, color: '#0f2044', display: 'block', marginBottom: '8px' }}>Preferred Learning Mode *</label>
          <select value={form.mode}
            onChange={e => { setForm({ ...form, mode: e.target.value }); setErrors({ ...errors, mode: '' }) }}
            style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: `1.5px solid ${errors.mode ? '#ef4444' : '#e2e8f0'}`, fontSize: '15px', outline: 'none', boxSizing: 'border-box', background: '#fff' }}>
            <option value="">Select mode...</option>
            <option value="Online">Online</option>
            <option value="Offline">Offline</option>
            <option value="Hybrid">Hybrid</option>
          </select>
          {errors.mode && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px' }}>⚠️ {errors.mode}</p>}
        </div>

        {/* Message */}
        <div style={{ marginBottom: '24px' }}>
          <label style={{ fontSize: '14px', fontWeight: 600, color: '#0f2044', display: 'block', marginBottom: '8px' }}>Additional Message (Optional)</label>
          <textarea placeholder="Any specific goals or requirements?" value={form.message}
            onChange={e => setForm({ ...form, message: e.target.value })}
            rows={3}
            style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1.5px solid #e2e8f0', fontSize: '15px', outline: 'none', boxSizing: 'border-box', resize: 'vertical' }} />
        </div>

        <button onClick={() => { if (validate()) setSubmitted(true) }}
          style={{ width: '100%', background: '#1a3c6e', color: '#fff', border: 'none', padding: '14px', borderRadius: '30px', fontWeight: 700, fontSize: '16px', cursor: 'pointer' }}>
          Enroll Now →
        </button>
        <p style={{ textAlign: 'center', fontSize: '12px', color: '#64748b', marginTop: '16px' }}>
          🔒 Your information is safe with us. Our counselor will contact you within 2 hours.
        </p>
      </div>
    </div>
  )
}