import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useLenis from './hooks/useLenis';
import Loader from './components/Loader';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Story from './components/Story';
import SignatureStyles from './components/SignatureStyles';
import Portfolio from './components/Portfolio';
import Reels from './components/Reels';
import BeforeAfter from './components/BeforeAfter';
import Trust from './components/Trust';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import BookModal from './components/BookModal';

export default function App() {
  useLenis();
  const [bookOpen, setBookOpen] = useState(false);

  // GSAP / Lenis sync
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const lenis = window.__lenis;
    if (lenis) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }
    ScrollTrigger.refresh();
  }, []);

  return (
    <div className="grain relative">
      <Loader />
      <ScrollProgress />
      <Navbar onBook={() => setBookOpen(true)} />

      <main>
        <Hero onBook={() => setBookOpen(true)} />
        <Story />
        <SignatureStyles />
        <Portfolio />
        <Reels />
        <BeforeAfter />
        <Trust />
        <Pricing onBook={() => setBookOpen(true)} />
        <Contact onBook={() => setBookOpen(true)} />
      </main>

      <Footer />
      <FloatingActions />
      <BookModal open={bookOpen} onClose={() => setBookOpen(false)} />
    </div>
  );
}
