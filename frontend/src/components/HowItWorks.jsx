import { motion } from 'framer-motion';

export default function HowItWorks() {
  const steps = [
    { num: '1', title: 'Enter trip details', desc: 'Share your destination, budget, days, and travel style.' },
    { num: '2', title: 'AI generates itinerary', desc: 'SafarAI produces a structured plan with hotels and activities.' },
    { num: '3', title: 'Explore results', desc: 'Review the trip, save it, and start packing.' }
  ];

  return (
    <section className="py-24 border-y border-white/60 bg-white/30">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400 font-bold">Simple Flow</p>
        <h2 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 mt-4 mb-16">How SafarAI plans your trip</h2>
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="hidden md:block absolute left-0 right-0 top-8 h-px bg-gradient-to-r from-transparent via-orange-200 to-transparent" />
          {steps.map((s, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="flex-1 bg-white/80 border border-white/70 rounded-[2rem] p-10 shadow-lg relative flex flex-col items-center text-center"
            >
              <div className="w-14 h-14 bg-slate-900 text-white text-xl font-black flex items-center justify-center rounded-2xl mb-6 shadow-md">
                {s.num}
              </div>
              <h3 className="text-2xl font-display font-bold text-slate-900 mb-4">{s.title}</h3>
              <p className="text-slate-600 font-medium leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
