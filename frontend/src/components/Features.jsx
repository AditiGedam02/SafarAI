import FeatureCard from './FeatureCard';
import { Map, ShieldCheck, Fingerprint } from 'lucide-react';

export default function Features() {
  const feats = [
    { icon: <Map size={32}/>, title: 'AI Planning', description: 'Personalized day-by-day trips built from your preferences and budget.' },
    { icon: <ShieldCheck size={32}/>, title: 'Smart Suggestions', description: 'Handpicked hotels, places, and activities aligned to your travel style.' },
    { icon: <Fingerprint size={32}/>, title: 'Time Saving', description: 'Skip hours of research and jump straight into a ready itinerary.' }
  ];

  return (
    <section id="features" className="max-w-7xl mx-auto px-6 py-24">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400 font-bold">Why SafarAI</p>
        <h2 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 mt-4 mb-6">Build a trip that flows</h2>
        <p className="text-xl text-slate-600 font-medium leading-relaxed">All-in-one planning, safety, and identity tooling inspired by modern AI trip planners.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {feats.map((f, i) => <FeatureCard key={i} {...f} delay={i * 0.1}/>)}
      </div>
    </section>
  );
}
