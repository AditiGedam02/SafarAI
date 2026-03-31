import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute -top-32 -right-24 w-96 h-96 bg-orange-200/40 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 left-0 w-[520px] h-[520px] bg-sky-200/40 rounded-full blur-3xl" />
      <div className="max-w-5xl mx-auto px-6 py-20 lg:py-28 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 bg-white/80 text-slate-700 px-4 py-2 rounded-full border border-white/80 shadow-sm">
            <Sparkles size={16} className="text-orange-500" />
            <span className="text-sm font-semibold">AI Trip Planner | Smart & Safe</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight text-slate-900 leading-[1.1]">
            Plan Your Perfect Trip with AI
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium max-w-2xl leading-relaxed mx-auto">
            Generate personalized itineraries, hotel picks, and activity plans in minutes with a smart travel assistant.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center gap-4 justify-center">
            <Link
              to="/create"
              className="w-full sm:w-auto bg-brand text-white px-10 py-5 rounded-2xl font-bold text-lg hover:-translate-y-1 transition-all shadow-lg shadow-orange-500/30"
            >
              Get Started
            </Link>
            <Link
              to="/dashboard"
              className="w-full sm:w-auto bg-white/80 text-slate-900 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white transition-all border border-white/80"
            >
              Explore Dashboard
            </Link>
          </div>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500 font-semibold">
            <div className="flex items-center gap-2">
              <span className="text-slate-900 text-lg font-display">12k+</span> itineraries generated
            </div>
            <div className="flex items-center gap-2">
              <span className="text-slate-900 text-lg font-display">48</span> live safety regions
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
