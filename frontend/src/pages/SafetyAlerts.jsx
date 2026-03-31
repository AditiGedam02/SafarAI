import { useEffect, useState } from 'react';
import { ShieldAlert, AlertTriangle, Search, Activity } from 'lucide-react';
import { motion } from 'framer-motion';
import { apiClient, WS_BASE } from '../lib/api';

export default function SafetyAlerts() {
  const [alerts, setAlerts] = useState([]);
  const [loc, setLoc] = useState('Kyoto');
  const [safety, setSafety] = useState(null);

  useEffect(() => {
    const ws = new WebSocket(`${WS_BASE}/ws/alerts`);
    ws.onmessage = (e) => {
      const data = JSON.parse(e.data);
      setAlerts(prev => [data, ...prev]);
    };
    return () => ws.close();
  }, []);

  const checkSafety = async () => {
    if(!loc) return;
    try {
      const res = await apiClient.get('/api/get-safety-data', {
        params: { location: loc }
      });
      const data = res.data;
      setSafety(data);
    } catch(err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-6 text-center space-y-16">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400 font-bold">Safety Center</p>
        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight">Smart Safety & Alerts</h1>
        <p className="text-slate-600 text-xl font-medium mx-auto max-w-2xl">Real-time localized safety updates and AI-driven risk analysis directly pushed to your dashboard.</p>
      </div>

      <div className="bg-white/80 p-8 md:p-12 rounded-[2rem] shadow-xl border border-white/70 flex flex-col md:flex-row gap-6 items-center justify-center mx-auto max-w-2xl">
        <div className="w-full flex-1 flex items-center bg-white border border-slate-200 rounded-2xl px-6 focus-within:border-orange-400 focus-within:ring-4 focus-within:ring-orange-200/60 transition-all shadow-inner">
          <Search className="text-slate-400 mr-3" size={24}/>
          <input 
            value={loc} 
            onChange={e=>setLoc(e.target.value)} 
            placeholder="Enter a city to analyze..." 
            className="w-full bg-transparent py-5 outline-none font-medium text-xl text-slate-900 text-center"
          />
        </div>
        <button onClick={checkSafety} className="w-full md:w-auto px-10 py-5 bg-brand hover:scale-105 rounded-2xl font-bold transition-transform text-white shadow-lg shadow-orange-500/30 text-lg">
          Analyze Risk
        </button>
      </div>

      {safety && (
        <motion.div initial={{opacity:0, scale:0.95}} animate={{opacity:1, scale:1}} className="bg-white/90 p-12 rounded-[2rem] shadow-2xl border border-white/80 relative overflow-hidden mx-auto max-w-2xl text-center">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-orange-100 rounded-full blur-3xl opacity-40 z-0"></div>
          <Activity size={64} className="mx-auto text-orange-400 mb-6 relative z-10"/>
          <h3 className="text-3xl font-display font-extrabold mb-4 text-slate-900 relative z-10">Safety Score: <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">{safety.score}</span></h3>
          <p className="text-slate-600 leading-relaxed text-lg font-medium relative z-10">{safety.summary}</p>
        </motion.div>
      )}

      <div className="pt-12 text-center mx-auto max-w-2xl">
        <div className="flex items-center justify-center gap-4 mb-8">
          <ShieldAlert className="text-orange-500" size={32}/> 
          <h3 className="text-3xl font-display font-bold text-slate-900">Live Broadcasts</h3>
        </div>
        
        {alerts.length === 0 ? (
          <div className="p-12 text-slate-400 bg-white/60 border-dashed border-2 border-white/80 rounded-3xl font-medium text-lg">Listening to real-time events on WebSocket...</div>
        ) : (
          <div className="space-y-6">
            {alerts.map((a, i) => (
              <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} key={i} className={`p-8 rounded-3xl border-2 flex flex-col items-center justify-center text-center shadow-lg hover:-translate-y-1 transition-transform ${a.severity==="High"?'bg-rose-50 border-rose-200 text-rose-900':'bg-amber-50 border-amber-200 text-amber-900'}`}>
                <AlertTriangle className={`mb-4 ${a.severity==="High"?'text-rose-500':'text-amber-600'}`} size={40} />
                <h4 className="font-extrabold text-2xl mb-2">{a.severity} Alert</h4>
                <p className="opacity-90 font-medium text-lg max-w-md">{a.message}</p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
