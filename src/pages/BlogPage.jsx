import { useState } from 'react'

const categoryImages = {
  'Full Stack Development': 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=80',
  'Salesforce': 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80',
  'Data Analytics': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80',
  'Data Science': 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&auto=format&fit=crop&q=80',
  'Generative AI': 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80',
  'Career Guidance': 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&auto=format&fit=crop&q=80',
  'Interview Preparation': 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600&auto=format&fit=crop&q=80',
}

const blogs = [
  {
    id: 1,
    category: 'Full Stack Development',
    categoryColor: '#3b82f6',
    categoryBg: '#eff6ff',
    title: 'How to Become a Full Stack Developer in 2025',
    desc: 'A complete roadmap to mastering both frontend and backend development — from HTML/CSS to React, Node.js, and deploying your first app.',
    date: 'June 10, 2025',
    readTime: '8 min read',
    icon: '💻',
    tags: ['React', 'Node.js', 'MongoDB'],
  },
  {
    id: 2,
    category: 'Full Stack Development',
    categoryColor: '#3b82f6',
    categoryBg: '#eff6ff',
    title: 'MERN Stack vs MEAN Stack: Which Should You Learn?',
    desc: 'A detailed comparison of the two most popular full stack JavaScript frameworks — understand which suits your career goals better.',
    date: 'May 28, 2025',
    readTime: '6 min read',
    icon: '⚡',
    tags: ['MERN', 'MEAN', 'JavaScript'],
  },
  {
    id: 3,
    category: 'Salesforce',
    categoryColor: '#06b6d4',
    categoryBg: '#ecfeff',
    title: 'Salesforce Career Guide: From Beginner to Certified Admin',
    desc: 'Everything you need to know about starting a Salesforce career — certifications, salary expectations, and how to crack your first Salesforce job.',
    date: 'June 5, 2025',
    readTime: '7 min read',
    icon: '☁️',
    tags: ['Salesforce', 'CRM', 'Admin'],
  },
  {
    id: 4,
    category: 'Salesforce',
    categoryColor: '#06b6d4',
    categoryBg: '#ecfeff',
    title: 'Top 10 Salesforce Interview Questions & Answers (2025)',
    desc: 'Prepare for your Salesforce interviews with these commonly asked questions on APEX, LWC, SOQL, and Salesforce architecture.',
    date: 'May 20, 2025',
    readTime: '5 min read',
    icon: '🎯',
    tags: ['APEX', 'LWC', 'Interview'],
  },
  {
    id: 5,
    category: 'Data Analytics',
    categoryColor: '#10b981',
    categoryBg: '#ecfdf5',
    title: 'Data Analytics for Beginners: Where to Start in 2025',
    desc: 'Learn the fundamentals of data analytics — from Excel and SQL to Python and Power BI — and how to land your first data analyst role.',
    date: 'June 15, 2025',
    readTime: '9 min read',
    icon: '📊',
    tags: ['Excel', 'SQL', 'Power BI'],
  },
  {
    id: 6,
    category: 'Data Analytics',
    categoryColor: '#10b981',
    categoryBg: '#ecfdf5',
    title: 'Power BI vs Tableau: Which Tool Should Data Analysts Learn?',
    desc: 'A side-by-side comparison of the two leading BI tools — features, job demand, learning curve, and which one pays more.',
    date: 'May 15, 2025',
    readTime: '6 min read',
    icon: '📈',
    tags: ['Power BI', 'Tableau', 'Visualization'],
  },
  {
    id: 7,
    category: 'Data Science',
    categoryColor: '#8b5cf6',
    categoryBg: '#f5f3ff',
    title: 'Data Science Roadmap 2025: Step-by-Step Guide',
    desc: 'A structured learning path from Python basics to machine learning, deep learning, and landing a data science job at a top MNC.',
    date: 'June 1, 2025',
    readTime: '10 min read',
    icon: '🔬',
    tags: ['Python', 'ML', 'Deep Learning'],
  },
  {
    id: 8,
    category: 'Generative AI',
    categoryColor: '#f59e0b',
    categoryBg: '#fffbeb',
    title: 'Generative AI: What Every IT Professional Must Know in 2025',
    desc: 'From ChatGPT to LLMs and Prompt Engineering — understand how Gen AI is reshaping the IT industry and how you can upskill.',
    date: 'June 18, 2025',
    readTime: '8 min read',
    icon: '🤖',
    tags: ['GenAI', 'LLM', 'Prompt Engineering'],
  },
  {
    id: 9,
    category: 'Generative AI',
    categoryColor: '#f59e0b',
    categoryBg: '#fffbeb',
    title: 'How to Use AI Tools to Boost Your Productivity as a Developer',
    desc: 'Discover the best AI-powered tools — GitHub Copilot, ChatGPT, Cursor — and how to integrate them into your daily development workflow.',
    date: 'May 25, 2025',
    readTime: '7 min read',
    icon: '🚀',
    tags: ['AI Tools', 'Productivity', 'Copilot'],
  },
  {
    id: 10,
    category: 'Career Guidance',
    categoryColor: '#ef4444',
    categoryBg: '#fef2f2',
    title: 'How to Get Your First IT Job with No Experience',
    desc: 'Practical tips for freshers and career switchers — build the right portfolio, network effectively, and land your first tech role.',
    date: 'June 8, 2025',
    readTime: '7 min read',
    icon: '🎓',
    tags: ['Freshers', 'Job Search', 'Portfolio'],
  },
  {
    id: 11,
    category: 'Career Guidance',
    categoryColor: '#ef4444',
    categoryBg: '#fef2f2',
    title: 'Top 5 High-Paying IT Courses to Learn in 2025',
    desc: 'From Data Science to DevOps and Salesforce — explore the most in-demand IT skills that can double your salary in less than a year.',
    date: 'May 18, 2025',
    readTime: '6 min read',
    icon: '💰',
    tags: ['Salary', 'Upskilling', 'Career'],
  },
  {
    id: 12,
    category: 'Interview Preparation',
    categoryColor: '#1a3c6e',
    categoryBg: '#e8f0fe',
    title: 'How to Crack Technical Interviews at Top MNCs (Complete Guide)',
    desc: 'From DSA and system design to HR rounds — a step-by-step guide to prepare for technical interviews at TCS, Infosys, Amazon, and more.',
    date: 'June 20, 2025',
    readTime: '12 min read',
    icon: '🏆',
    tags: ['DSA', 'System Design', 'HR Round'],
  },
  {
    id: 13,
    category: 'Interview Preparation',
    categoryColor: '#1a3c6e',
    categoryBg: '#e8f0fe',
    title: '50 Most Asked HR Interview Questions & Best Answers',
    desc: 'Prepare for the HR round with these commonly asked behavioral questions and learn how to frame perfect, confident answers.',
    date: 'June 12, 2025',
    readTime: '10 min read',
    icon: '💼',
    tags: ['HR Round', 'Behavioral', 'Communication'],
  },
]

const categories = ['All', 'Full Stack Development', 'Salesforce', 'Data Analytics', 'Data Science', 'Generative AI', 'Career Guidance', 'Interview Preparation']

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All' ? blogs : blogs.filter(b => b.category === activeCategory)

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

      {/* Category Filter */}
      <div style={{ padding: '32px 24px 0', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              style={{
                padding: '8px 18px', borderRadius: '24px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', border: '2px solid',
                borderColor: activeCategory === cat ? '#1a3c6e' : '#e2e8f0',
                background: activeCategory === cat ? '#1a3c6e' : '#fff',
                color: activeCategory === cat ? '#fff' : '#64748b',
                transition: 'all 0.2s',
              }}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Blog Grid */}
      <div style={{ padding: '32px 24px 60px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {filtered.map(blog => (
            <div key={blog.id}
              style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,.04)', transition: 'transform .2s, box-shadow .2s', cursor: 'pointer' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,.1)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,.04)' }}>

              {/* Card Top — relevant topic image, falls back to the emoji tile if it fails to load */}
              <div style={{ position: 'relative', height: '160px', overflow: 'hidden', background: blog.categoryBg }}>
                <img
                  src={categoryImages[blog.category]}
                  alt={blog.category}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                    e.currentTarget.nextSibling.style.display = 'flex'
                  }}
                />
                <div style={{ display: 'none', position: 'absolute', inset: 0, alignItems: 'center', justifyContent: 'center', fontSize: '48px' }}>
                  {blog.icon}
                </div>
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
                  <span style={{ fontSize: '13px', fontWeight: 700, color: '#1a3c6e', cursor: 'pointer' }}>Read More →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}