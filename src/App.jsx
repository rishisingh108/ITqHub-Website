import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Courses from './components/Courses'
import WhyUs from './components/WhyUs'
import Mentors from './components/Mentors'
import HowItWorks from './components/HowItWorks'
import Testimonials from './components/Testimonials'
import Placements from './components/Placements'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import ChatBot from './components/ChatBot'
import CoursesPage from './pages/CoursesPage'
import LoginPage from './pages/LoginPage'
import DemoPage from './pages/DemoPage'
import EnrollPage from './pages/EnrollPage'
import ContactPage from './pages/ContactPage'
import AboutPage from './pages/AboutPage'
import CourseDetailPage from './pages/CourseDetailPage'
import BlogPage from './pages/BlogPage'

function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Courses />
      <Mentors />
      <WhyUs />
      <HowItWorks />
      <Placements />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/:id" element={<CourseDetailPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/demo" element={<DemoPage />} />
        <Route path="/enroll" element={<EnrollPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/blog" element={<BlogPage />} />
      </Routes>
      <Footer />
      <WhatsAppButton />
      <ChatBot />
    </BrowserRouter>
  )
}

export default App