import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'

// Code-split every page → tiny initial bundle, each route loads on demand.
const Home = lazy(() => import('./pages/Home.jsx'))
const Company = lazy(() => import('./pages/Company.jsx'))
const Services = lazy(() => import('./pages/Services.jsx'))
const Products = lazy(() => import('./pages/Products.jsx'))
const Career = lazy(() => import('./pages/Career.jsx'))
const Apply = lazy(() => import('./pages/Apply.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const Blog = lazy(() => import('./pages/Blog.jsx'))
const BlogPost = lazy(() => import('./pages/BlogPost.jsx'))
// Admin is fully isolated in its own chunk — never loaded for normal visitors.
const AdminApp = lazy(() => import('./admin/AdminApp.jsx'))

const Loading = () => (
  <div className="route-loading"><div className="spin" /></div>
)

export default function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        {/* Admin lives outside the public Layout (its own full-screen shell) */}
        <Route path="/admin" element={<AdminApp />} />

        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/company" element={<Company />} />
          <Route path="/services" element={<Services />} />
          <Route path="/products" element={<Products />} />
          <Route path="/career" element={<Career />} />
          <Route path="/apply" element={<Apply />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
