/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ValueProposition from './components/ValueProposition';
import About from './components/About';
import Packages from './components/Packages';
import Services from './components/Services';
import InteractiveMap from './components/InteractiveMap';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-ivory font-sans selection:bg-gold-400/30">
      <Navbar />
      <Hero />
      <ValueProposition />
      <About />
      <Packages />
      <Services />
      <InteractiveMap />
      <Gallery />
      <Reviews />
      <ContactForm />
      <FAQ />
      <Footer />
    </div>
  );
}
