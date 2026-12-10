import { useEffect, useRef, useState } from 'react';
import { useLang } from './i18n.jsx';
import { useReducedMotion } from './hooks.jsx';
import { fitText, ripple, scrollProgress, tilt } from './effects.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Strip from './components/Strip.jsx';
import About from './components/About.jsx';
import VisionMission from './components/VisionMission.jsx';
import Hand from './components/Hand.jsx';
import Offers from './components/Offers.jsx';
import Features from './components/Features.jsx';
import Insights from './components/Insights.jsx';
import WhoCanUse from './components/WhoCanUse.jsx';
import Why from './components/Why.jsx';
import Road from './components/Road.jsx';
import Testimonials from './components/Testimonials.jsx';
import Pricing from './components/Pricing.jsx';
import FAQ from './components/FAQ.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import LoginDialog from './components/LoginDialog.jsx';

export default function App() {
  const { lang } = useLang();
  const reduce = useReducedMotion();
  const [loginOpen, setLoginOpen] = useState(false);
  const bar = useRef(null);

  useEffect(() => {
    const offs = [scrollProgress(bar.current), ripple()];
    if (!reduce && matchMedia('(hover: hover)').matches) offs.push(tilt());
    return () => offs.forEach((f) => f());
  }, [reduce]);

  /* re-fit text on phones whenever the language changes */
  useEffect(() => fitText(), [lang]);

  return (
    <>
      <div className="sp" ref={bar} aria-hidden="true" />
      <Header onLogin={() => setLoginOpen(true)} />
      <main>
        <Hero />
        <Strip />
        <About />
        <VisionMission />
        <Hand />
        <Offers />
        <Features />
        <Insights />
        <WhoCanUse />
        <Why />
        <Road />
        <Testimonials />
        <Pricing />
        <FAQ />
        <Contact />
      </main>
      <Footer onLogin={() => setLoginOpen(true)} />
      <LoginDialog open={loginOpen} onClose={() => setLoginOpen(false)} />
    </>
  );
}
