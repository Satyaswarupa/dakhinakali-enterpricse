import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import Categories from './components/Categories'
import Products from './components/Products'
import Features from './components/Features'
import WhatsAppSection from './components/WhatsAppSection'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import Footer from './components/Footer'
import ScrollReveal from './components/ScrollReveal'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <Categories />
        <Products />
        <Features />
        <WhatsAppSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <ScrollReveal />
    </>
  )
}
