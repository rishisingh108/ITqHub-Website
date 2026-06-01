import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Courses from './components/Courses'
import WhyUs from './components/WhyUs'
import HowItWorks from './components/HowItWorks'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'
import CoursesPage from './pages/CoursesPage'
import LoginPage from './pages/LoginPage'
import DemoPage from './pages/DemoPage'
import ContactPage from './pages/ContactPage'
import AboutPage from './pages/AboutPage'
import CourseDetailPage from './pages/CourseDetailPage'

function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Courses />
      <WhyUs />
      <HowItWorks />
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
        <Route path="/course/:id" element={<CourseDetailPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/demo" element={<DemoPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App