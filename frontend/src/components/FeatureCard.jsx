import { motion } from 'framer-motion';

export default function FeatureCard({ icon, title, description, delay = 0 }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -6 }}
      className="group bg-white/80 p-8 rounded-3xl shadow-lg hover:shadow-xl border border-white/60 flex flex-col items-center text-center transition-all cursor-pointer"
    >
      <div className="w-16 h-16 bg-gradient-to-br from-orange-100 via-amber-100 to-rose-100 text-orange-600 flex items-center justify-center rounded-2xl mb-6 shadow-sm group-hover:scale-105 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-display font-bold text-slate-900 mb-3">{title}</h3>
      <p className="text-slate-600 font-medium leading-relaxed">{description}</p>
    </motion.div>
  );
}
