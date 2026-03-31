import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Compass, ShieldAlert, Fingerprint, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Sidebar() {
  const loc = useLocation();
  const links = [
    { to: "/app", icon: <LayoutDashboard size={20}/>, label: "Overview" },
    { to: "/app/planner", icon: <Compass size={20}/>, label: "AI Planner" },
    { to: "/app/safety", icon: <ShieldAlert size={20}/>, label: "Safety Alerts" },
    { to: "/app/id", icon: <Fingerprint size={20}/>, label: "Digital Identity" }
  ];

  return (
    <div className="w-64 border-r border-gray-200 bg-white flex flex-col pt-6 font-medium text-sm text-gray-500 relative z-20">
      <div className="px-8 pb-8 flex items-center gap-2">
        <div className="h-8 w-8 bg-brand rounded-full flex items-center justify-center text-white"><Sparkles size={16}/></div>
        <h1 className="text-xl font-bold tracking-tight text-dark">SafarAI</h1>
      </div>
      <nav className="flex-1 flex flex-col gap-2 px-4">
        {links.map(l => (
          <Link
            key={l.to}
            to={l.to}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all relative ${loc.pathname === l.to ? 'text-brand font-semibold' : 'hover:text-dark hover:bg-gray-50'}`}
          >
            {loc.pathname === l.to && (
              <motion.div layoutId="active-nav" className="absolute inset-0 bg-brand/10 rounded-xl" transition={{ type: "spring", stiffness: 300, damping: 30 }} />
            )}
            <span className="relative z-10">{l.icon}</span>
            <span className="relative z-10">{l.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
