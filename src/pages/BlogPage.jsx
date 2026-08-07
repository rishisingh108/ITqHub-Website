import { useState } from 'react'
import { Link } from 'react-router-dom'
import { blogs } from '../blogData'

export default function BlogPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const totalPages = 2

  const visible = blogs.filter(b => b.page === currentPage)

  const goToPage = (p) => {
    setCurrentPage(p)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div style={{ background: '#f8fafc', minHeight: '80vh' }}>

      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #0a1628 0%, #1a3c6e 100%)', padding: '60px 24px', textAlign: 'center' }}>
        <div style={{ display: 'inline-block', background: 'rgba(255,255,255,.15)', color: '#fff', fontSize: '12px', fontWeight: 700, padding: '6px 16px', borderRadius: '20px', marginBottom: '16px' }}>OUR BLOG</div>
        <h1 style={{ fontSize: 'clamp(28px, 5vw, 42px)', fontWeight: 900, color: '#fff', marginBottom: '12px' }}>Insights & Career Tips</h1>
        <p style={{ color: 'rgba(255,255,255,.8)', fontSize: '16px', maxWidth: '600px', margin: '0 auto' }}>
          Stay updated with the latest trends in tech, career guidance, and interview tips from our industry experts.
        </p>
      </div>

      {/* Blog Grid */}
      <div style={{ padding: '48px 24px 40px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {visible.map(blog => (
            <Link key={blog.id} to={`/blogs/${blog.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div
                style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,.04)', transition: 'transform .2s, box-shadow .2s', cursor: 'pointer', height: '100%' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,.1)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,.04)' }}>

                {/* Card Top */}
                <div style={{ background: blog.categoryBg, padding: '28px 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px' }}>
                  {blog.icon}
                </div>

                <div style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: blog.categoryColor, background: blog.categoryBg, padding: '3px 10px', borderRadius: '10px' }}>{blog.category}</span>
                    <span style={{ fontSize: '11px', color: '#94a3b8' }}>{blog.readTime}</span>
                  </div>
                  <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#0f2044', marginBottom: '8px', lineHeight: 1.4 }}>{blog.title}</h3>
                  <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.7, marginBottom: '14px' }}>{blog.desc}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '14px' }}>
                    {blog.tags.map(tag => (
                      <span key={tag} style={{ fontSize: '11px', color: '#1a3c6e', background: '#e8f0fe', padding: '3px 8px', borderRadius: '6px' }}>#{tag}</span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '12px', color: '#94a3b8' }}>📅 {blog.date}</span>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: '#1a3c6e' }}>Read More →</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Pagination */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', padding: '0 24px 60px' }}>
        <button
          onClick={() => currentPage > 1 && goToPage(currentPage - 1)}
          disabled={currentPage === 1}
          style={{
            padding: '9px 16px', borderRadius: '10px', fontSize: '13px', fontWeight: 600, border: '1px solid #e2e8f0',
            background: '#fff', color: currentPage === 1 ? '#cbd5e1' : '#1a3c6e',
            cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
          }}>
          ← Prev
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
          <button key={p} onClick={() => goToPage(p)}
            style={{
              width: '38px', height: '38px', borderRadius: '10px', fontSize: '13px', fontWeight: 700, cursor: 'pointer',
              border: '1px solid', borderColor: currentPage === p ? '#1a3c6e' : '#e2e8f0',
              background: currentPage === p ? '#1a3c6e' : '#fff',
              color: currentPage === p ? '#fff' : '#64748b',
            }}>
            {p}
          </button>
        ))}

        <button
          onClick={() => currentPage < totalPages && goToPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          style={{
            padding: '9px 16px', borderRadius: '10px', fontSize: '13px', fontWeight: 600, border: '1px solid #e2e8f0',
            background: '#fff', color: currentPage === totalPages ? '#cbd5e1' : '#1a3c6e',
            cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
          }}>
          Next →
        </button>
      </div>
    </div>
  )
}