import { useParams, Link, useNavigate } from 'react-router-dom'
import { blogs } from '../blogData'

// Turns **bold** inside a line into <strong> spans; everything else stays plain text.
function parseInline(text) {
  const parts = text.split(/\*\*(.*?)\*\*/g)
  return parts.map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : part
  )
}

// Minimal markdown-lite parser: ## / ### headers, **bold**, "- " bullet lists,
// "1. " ordered lists (only when lines are back-to-back, no blank line between),
// "| a | b |" tables, and plain paragraphs. Matches the format used in blogData.js.
function parseContent(content) {
  const lines = content.split('\n')
  const blocks = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]

    if (line.trim() === '') { i++; continue }

    if (line.startsWith('### ')) {
      blocks.push({ type: 'h3', text: line.slice(4) })
      i++
      continue
    }
    if (line.startsWith('## ')) {
      blocks.push({ type: 'h2', text: line.slice(3) })
      i++
      continue
    }
    if (line.startsWith('|')) {
      const rows = []
      while (i < lines.length && lines[i].startsWith('|')) {
        rows.push(lines[i])
        i++
      }
      blocks.push({ type: 'table', rows })
      continue
    }
    if (line.startsWith('- ')) {
      const items = []
      while (i < lines.length && lines[i].startsWith('- ')) {
        items.push(lines[i].slice(2))
        i++
      }
      blocks.push({ type: 'ul', items })
      continue
    }
    if (/^\d+\.\s/.test(line)) {
      const start = parseInt(line.match(/^(\d+)\./)[1], 10)
      const items = []
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s/, ''))
        i++
      }
      blocks.push({ type: 'ol', items, start })
      continue
    }

    const paraLines = []
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].startsWith('## ') &&
      !lines[i].startsWith('### ') &&
      !lines[i].startsWith('- ') &&
      !lines[i].startsWith('|') &&
      !/^\d+\.\s/.test(lines[i])
    ) {
      paraLines.push(lines[i])
      i++
    }
    blocks.push({ type: 'p', text: paraLines.join(' ') })
  }

  return blocks
}

function Table({ rows }) {
  const cells = rows.map(r => r.split('|').map(c => c.trim()).filter((c, idx, arr) => !(idx === 0 && c === '') && !(idx === arr.length - 1 && c === '')))
  const [header, sep, ...body] = cells
  const dataRows = sep && sep.every(c => /^:?-+:?$/.test(c)) ? body : cells.slice(1)

  return (
    <div style={{ overflowX: 'auto', margin: '20px 0' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
        <thead>
          <tr>
            {header.map((h, i) => (
              <th key={i} style={{ textAlign: 'left', padding: '10px 14px', background: '#e8f0fe', color: '#1a3c6e', fontWeight: 700, border: '1px solid #dbe4f3' }}>
                {parseInline(h)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {dataRows.map((row, ri) => (
            <tr key={ri}>
              {row.map((cell, ci) => (
                <td key={ci} style={{ padding: '10px 14px', border: '1px solid #e2e8f0', color: '#334155' }}>
                  {parseInline(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function ArticleBody({ content }) {
  const blocks = parseContent(content)
  return (
    <div>
      {blocks.map((b, i) => {
        if (b.type === 'h2') return <h2 key={i} style={{ fontSize: '22px', fontWeight: 800, color: '#0f2044', margin: '32px 0 14px' }}>{parseInline(b.text)}</h2>
        if (b.type === 'h3') return <h3 key={i} style={{ fontSize: '18px', fontWeight: 700, color: '#0f2044', margin: '24px 0 10px' }}>{parseInline(b.text)}</h3>
        if (b.type === 'p') return <p key={i} style={{ fontSize: '15.5px', lineHeight: 1.8, color: '#3f4a5e', margin: '0 0 16px' }}>{parseInline(b.text)}</p>
        if (b.type === 'ul') return (
          <ul key={i} style={{ margin: '0 0 16px', paddingLeft: '22px' }}>
            {b.items.map((item, j) => (
              <li key={j} style={{ fontSize: '15.5px', lineHeight: 1.8, color: '#3f4a5e', marginBottom: '6px' }}>{parseInline(item)}</li>
            ))}
          </ul>
        )
        if (b.type === 'ol') return (
          <ol key={i} start={b.start} style={{ margin: '0 0 16px', paddingLeft: '22px' }}>
            {b.items.map((item, j) => (
              <li key={j} style={{ fontSize: '15.5px', lineHeight: 1.8, color: '#3f4a5e', marginBottom: '6px' }}>{parseInline(item)}</li>
            ))}
          </ol>
        )
        if (b.type === 'table') return <Table key={i} rows={b.rows} />
        return null
      })}
    </div>
  )
}

export default function BlogDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const blog = blogs.find(b => String(b.id) === String(id))

  if (!blog) {
    return (
      <div style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ color: '#0f2044', marginBottom: '12px' }}>Post not found</h2>
        <Link to="/blogs" style={{ color: '#1a3c6e', fontWeight: 600 }}>← Back to Blog</Link>
      </div>
    )
  }

  return (
    <div style={{ background: '#f8fafc', minHeight: '80vh' }}>

      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #0a1628 0%, #1a3c6e 100%)', padding: '48px 24px 56px' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto' }}>
          <button
            onClick={() => navigate('/blogs')}
            style={{ background: 'rgba(255,255,255,.12)', border: 'none', color: '#fff', fontSize: '13px', fontWeight: 600, padding: '8px 14px', borderRadius: '8px', cursor: 'pointer', marginBottom: '24px' }}
          >
            ← Back to Blog
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
            <span style={{ fontSize: '32px' }}>{blog.icon}</span>
            <span style={{ fontSize: '11px', fontWeight: 700, color: '#fff', background: 'rgba(255,255,255,.15)', padding: '4px 12px', borderRadius: '10px' }}>{blog.category}</span>
          </div>

          <h1 style={{ fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 900, color: '#fff', marginBottom: '16px', lineHeight: 1.25 }}>{blog.title}</h1>

          <div style={{ display: 'flex', gap: '16px', color: 'rgba(255,255,255,.7)', fontSize: '13px' }}>
            <span>📅 {blog.date}</span>
            <span>•</span>
            <span>{blog.readTime}</span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ maxWidth: '760px', margin: '0 auto', padding: '48px 24px 20px', background: '#fff', borderRadius: '16px', marginTop: '-28px', boxShadow: '0 10px 40px rgba(0,0,0,.06)' }}>
        <ArticleBody content={blog.content} />

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '24px', paddingTop: '24px', borderTop: '1px solid #e2e8f0' }}>
          {blog.tags.map(tag => (
            <span key={tag} style={{ fontSize: '12px', color: '#1a3c6e', background: '#e8f0fe', padding: '5px 12px', borderRadius: '8px', fontWeight: 600 }}>#{tag}</span>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: '760px', margin: '0 auto', padding: '32px 24px 64px', textAlign: 'center' }}>
        <Link to="/blogs" style={{ color: '#1a3c6e', fontWeight: 700, fontSize: '14px', textDecoration: 'none' }}>← Back to all articles</Link>
      </div>
    </div>
  )
}