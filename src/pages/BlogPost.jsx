import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase.js'
import Reveal from '../components/Reveal.jsx'

export default function BlogPost() {
  const { slug } = useParams()
  const [post, setPost] = useState(undefined) // undefined = loading, null = not found

  useEffect(() => {
    if (!supabase) { setPost(null); return }
    supabase.from('posts').select('*').eq('slug', slug).eq('published', true).maybeSingle()
      .then(({ data }) => setPost(data ?? null))
  }, [slug])

  if (post === undefined) return <div className="route-loading"><div className="spin" /></div>

  if (post === null) return (
    <section className="section center">
      <div className="container">
        <h2>Post not found</h2>
        <p className="muted">This article doesn’t exist or isn’t published yet.</p>
        <Link to="/blog" className="btn btn-outline">← Back to Blog</Link>
      </div>
    </section>
  )

  return (
    <>
      <section className="banner">
        {post.cover && <div className="bg"><img src={post.cover} alt="" decoding="async" /></div>}
        <div className="container">
          <h1 style={{ maxWidth: 820, marginInline: 'auto' }}>{post.title}</h1>
          <div className="crumbs">{post.author} · {new Date(post.created_at).toLocaleDateString()}</div>
        </div>
      </section>
      <section className="section">
        <div className="container" style={{ maxWidth: 760 }}>
          <Reveal>
            {post.excerpt && <p className="lead" style={{ marginBottom: 28 }}>{post.excerpt}</p>}
            {String(post.body || '').split('\n').filter(Boolean).map((para, i) => (
              <p key={i} className="muted" style={{ marginBottom: 18 }}>{para}</p>
            ))}
            <p style={{ marginTop: 30 }}><Link to="/blog" className="btn btn-outline"><i className="fa-solid fa-arrow-left"></i> Back to Blog</Link></p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
