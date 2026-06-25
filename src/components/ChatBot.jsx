import { useState, useRef, useEffect } from 'react'

const SYSTEM_PROMPT = `You are ITQHub's friendly AI assistant. ITQHub is a leading EdTech company in Hyderabad (Kukatpally) that provides IT training and placement support.

Key facts:
- Courses: Data Science & ML, AWS Cloud, Full Stack MERN, DevOps, Java Full Stack, Salesforce, ServiceNow, Digital Marketing, Data Analytics, Generative AI
- Trainers: Currently working professionals from TCS, Infosys, Wipro, Amazon, Cognizant, HCL
- Stats: 5000+ students trained, 98% placement rate, 200+ hiring partners
- Address: 3rd Floor, Manjeera Trinity Corporate, JNTU-Hitech City Road, Kukatpally, Hyderabad – 500 072
- Phone: +91 92814 33642 | Email: info@itqhub.com
- Hours: Mon–Sat 9AM–7PM
- Free demo available at /demo page

Answer only ITQHub-related questions. For unrelated topics, politely redirect to ITQHub courses or contact. Keep responses short, friendly, and helpful. Use simple language.`

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hi! 👋 I\'m ITQHub\'s AI Assistant. How can I help you today? Ask me about our courses, fees, placements, or anything else!' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, open])

  const sendMessage = async () => {
    const text = input.trim()
    if (!text || loading) return

    const userMsg = { role: 'user', content: text }
    const newMessages = [...messages, userMsg]
    setMessages(newMessages)
    setInput('')
    setLoading(true)

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-6',
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: newMessages.map(m => ({ role: m.role, content: m.content }))
        })
      })
      const data = await response.json()
      const reply = data.content?.[0]?.text || 'Sorry, I could not get a response. Please try again!'
      setMessages(prev => [...prev, { role: 'assistant', content: reply }])
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Oops! Something went wrong. Please contact us at +91 92814 33642.' }])
    } finally {
      setLoading(false)
    }
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() }
  }

  return (
    <>
      {/* Chat Window */}
      {open && (
        <div style={{
          position: 'fixed', bottom: '100px', right: '24px',
          width: '340px', height: '480px',
          background: '#fff', borderRadius: '20px',
          boxShadow: '0 20px 60px rgba(0,0,0,.2)',
          zIndex: 1001, display: 'flex', flexDirection: 'column',
          border: '1px solid #e2e8f0', overflow: 'hidden'
        }}>
          {/* Header */}
          <div style={{ background: 'linear-gradient(135deg, #1a3c6e, #4f46e5)', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>🤖</div>
            <div>
              <div style={{ color: '#fff', fontWeight: 700, fontSize: '15px' }}>ITQHub Assistant</div>
              <div style={{ color: 'rgba(255,255,255,.7)', fontSize: '12px' }}>● Online</div>
            </div>
            <button onClick={() => setOpen(false)} style={{ marginLeft: 'auto', background: 'rgba(255,255,255,.2)', border: 'none', color: '#fff', width: '28px', height: '28px', borderRadius: '50%', cursor: 'pointer', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {messages.map((msg, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
                <div style={{
                  maxWidth: '80%', padding: '10px 14px', borderRadius: msg.role === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                  background: msg.role === 'user' ? '#1a3c6e' : '#f1f5f9',
                  color: msg.role === 'user' ? '#fff' : '#0f2044',
                  fontSize: '13px', lineHeight: 1.6
                }}>
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                <div style={{ background: '#f1f5f9', padding: '10px 16px', borderRadius: '18px 18px 18px 4px', fontSize: '20px' }}>
                  <span style={{ animation: 'blink 1s infinite' }}>•••</span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div style={{ padding: '12px 16px', borderTop: '1px solid #e2e8f0', display: 'flex', gap: '8px' }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Ask about courses, fees..."
              style={{ flex: 1, padding: '10px 14px', borderRadius: '24px', border: '1.5px solid #e2e8f0', fontSize: '13px', outline: 'none' }}
            />
            <button onClick={sendMessage} disabled={loading || !input.trim()}
              style={{ width: '40px', height: '40px', borderRadius: '50%', background: input.trim() ? '#1a3c6e' : '#e2e8f0', border: 'none', cursor: input.trim() ? 'pointer' : 'default', color: '#fff', fontSize: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              ➤
            </button>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button onClick={() => setOpen(!open)} style={{
        position: 'fixed', bottom: '24px', right: '92px',
        width: '58px', height: '58px', borderRadius: '50%',
        background: 'linear-gradient(135deg, #1a3c6e, #4f46e5)',
        border: 'none', cursor: 'pointer',
        boxShadow: '0 6px 20px rgba(79,70,229,.5)',
        zIndex: 1000, fontSize: '26px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'transform .2s'
      }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        title="Chat with AI Assistant"
      >
        {open ? '✕' : '🤖'}
      </button>

      <style>{`@keyframes blink { 0%,100%{opacity:.3} 50%{opacity:1} }`}</style>
    </>
  )
}