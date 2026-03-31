import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import HowItWorks from '../components/HowItWorks';
import Footer from '../components/Footer';

export default function Landing() {
  return (
    <div className="min-h-screen text-slate-900 selection:bg-orange-200/70 flex flex-col">
      <Navbar />
      <main className="flex-1 w-full">
        <Hero />
        <Features />
        <HowItWorks />
      </main>
      <Footer />
    </div>
  );
}
