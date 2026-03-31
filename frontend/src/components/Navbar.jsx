import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sparkles, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const loc = useLocation();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/create', label: 'Create Trip' },
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/profile', label: 'Profile' }
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#f7f2ea]/75 backdrop-blur-xl border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3">
            <div className="h-10 w-10 bg-gradient-to-br from-orange-500 via-amber-500 to-rose-500 rounded-full flex items-center justify-center text-white shadow-md">
              <Sparkles size={20}/>
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-slate-900 font-display">SafarAI</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8 font-semibold text-slate-500">
            {navLinks.map(l => (
              <Link key={l.path} to={l.path} className={`transition ${loc.pathname === l.path ? 'text-slate-900' : 'hover:text-slate-900'}`}>
                {l.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex">
            <Link to="/create" className="bg-brand text-white hover:bg-orange-600 px-7 py-3 rounded-2xl text-sm font-bold transition shadow-lg shadow-orange-500/30 hover:-translate-y-0.5 transform">
              Create a Trip
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="lg:hidden text-slate-900" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={32}/> : <Menu size={32}/>}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-[#f7f2ea]/95 border-t border-black/5 absolute w-full shadow-2xl pb-6">
          <div className="px-6 py-6 flex flex-col gap-6 font-bold text-slate-600 text-lg">
            {navLinks.map(l => (
               <Link key={l.path} to={l.path} onClick={()=>setIsOpen(false)} className={loc.pathname === l.path ? 'text-slate-900' : ''}>{l.label}</Link>
            ))}
            <Link to="/create" onClick={()=>setIsOpen(false)} className="bg-brand text-white text-center py-4 rounded-2xl shadow-md mt-4">Create a Trip</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
