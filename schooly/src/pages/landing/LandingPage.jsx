import LandingNav from './LandingNav';
import Hero from './Hero';
import { About, Features, StatsBand } from './Sections';
import Pricing from './Pricing';
import { WhyChooseUs, Contact } from './MoreSections';
import Footer from './Footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <LandingNav />
      <Hero />
      <About />
      <Features />
      <StatsBand />
      <Pricing />
      <WhyChooseUs />
      <Contact />
      <Footer />
    </div>
  );
}
