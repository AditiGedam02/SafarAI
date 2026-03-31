import { Link } from 'react-router-dom';
import { Sparkles, Globe, MessageCircle, Hash } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/60 bg-white/70 py-16 mt-auto">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
          <Link to="/" className="flex items-center gap-3 text-slate-900 group">
            <div className="h-12 w-12 bg-gradient-to-br from-orange-500 via-amber-500 to-rose-500 rounded-full flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform">
              <Sparkles size={24}/>
            </div>
            <span className="text-3xl font-display font-extrabold tracking-tight">SafarAI</span>
          </Link>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 text-sm font-semibold text-slate-500">
            <div className="space-y-3">
              <p className="text-slate-900 font-display">Product</p>
              <Link to="/create" className="hover:text-slate-900 transition">Trip Planner</Link>
              <Link to="/trip-result" className="hover:text-slate-900 transition">Itinerary</Link>
              <Link to="/dashboard" className="hover:text-slate-900 transition">Dashboard</Link>
            </div>
            <div className="space-y-3">
              <p className="text-slate-900 font-display">Company</p>
              <Link to="/" className="hover:text-slate-900 transition">About</Link>
              <Link to="/dashboard" className="hover:text-slate-900 transition">Careers</Link>
              <Link to="/dashboard" className="hover:text-slate-900 transition">Contact</Link>
            </div>
            <div className="space-y-3">
              <p className="text-slate-900 font-display">Resources</p>
              <a href="#features" className="hover:text-slate-900 transition">Features</a>
              <Link to="/profile" className="hover:text-slate-900 transition">Profile</Link>
              <Link to="/create" className="hover:text-slate-900 transition">Create Trip</Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mt-12 border-t border-white/60 pt-8">
          <div className="flex justify-center gap-6 text-slate-400">
            <Hash className="hover:text-orange-500 hover:scale-110 cursor-pointer transition transform" size={24}/>
            <Globe className="hover:text-orange-500 hover:scale-110 cursor-pointer transition transform" size={24}/>
            <MessageCircle className="hover:text-orange-500 hover:scale-110 cursor-pointer transition transform" size={24}/>
          </div>
          <p className="text-slate-400 font-medium text-sm">© 2026 SafarAI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
