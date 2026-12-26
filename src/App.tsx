import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Services } from '@/components/Services';
import { Pricing } from '@/components/Pricing';
import { Packages } from '@/components/Packages';
import { Portfolio } from '@/components/Portfolio';
import { Process, WhyUs } from '@/components/ProcessWhyUs';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-night-900 text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Pricing />
        <Packages />
        <Portfolio />
        <Process />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
      <div
        className="pointer-events-none fixed inset-0 -z-10 opacity-50"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 70% 90%, rgba(124,58,237,0.06), transparent), radial-gradient(ellipse 50% 35% at 20% 60%, rgba(37,99,235,0.05), transparent)',
        }}
        aria-hidden="true"
      />
    </div>
  );
}

export default App;
