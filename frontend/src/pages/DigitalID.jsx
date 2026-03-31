import { useState } from 'react';
import { Fingerprint, CheckCircle2, Copy } from 'lucide-react';
import { apiClient } from '../lib/api';
import { motion } from 'framer-motion';

export default function DigitalID() {
  const [data, setData] = useState('');
  const [did, setDid] = useState('');

  const generateID = async () => {
    try {
      const res = await apiClient.post('/api/create-tourist-id', { user_data: data });
      setDid(res.data.did);
    } catch(err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-6 text-center space-y-12">
      <div className="inline-flex h-28 w-28 bg-gradient-to-br from-orange-100 to-amber-100 rounded-[2rem] items-center justify-center text-orange-600 shadow-md">
        <Fingerprint size={56} />
      </div>
      
      <div className="space-y-4">
        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight">Web3 Digital Identity</h1>
        <p className="text-slate-600 text-xl font-medium mx-auto max-w-2xl leading-relaxed">Generate a cryptographic decentralized ID (DID) anchored by SHA-256 simulation, primed for blockchain integration.</p>
      </div>

      <div className="bg-white/85 p-10 md:p-14 rounded-[3rem] shadow-2xl border border-white/70 flex flex-col items-center max-w-2xl mx-auto relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-3 bg-gradient-to-r from-orange-400 to-amber-500"></div>
        {!did ? (
          <div className="w-full space-y-8 pt-4 flex flex-col items-center">
            <div className="w-full space-y-4 text-center">
              <label className="text-2xl font-display font-bold text-slate-900 block">Enter Full Legal Name</label>
              <input 
                placeholder="e.g. John Doe" 
                value={data} 
                onChange={e=>setData(e.target.value)}
                className="w-full bg-white border border-slate-200 p-5 rounded-2xl outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-200/60 text-xl font-medium transition text-center shadow-inner"
              />
            </div>
            <button onClick={generateID} disabled={!data} className="px-10 py-5 bg-brand text-white font-bold rounded-2xl transition-transform hover:scale-105 shadow-lg shadow-orange-500/30 disabled:opacity-50 text-xl flex items-center gap-3">
              <Fingerprint size={24}/>
              Generate Secure Hash
            </button>
          </div>
        ) : (
          <motion.div initial={{scale:0.95, opacity:0}} animate={{scale:1, opacity:1}} className="w-full space-y-10 pt-4 flex flex-col items-center">
            <CheckCircle2 size={80} className="text-orange-500" />
            
            <div className="space-y-2 text-center">
              <h3 className="text-4xl font-display font-extrabold text-slate-900">Identity Secured</h3>
              <p className="text-slate-600 text-lg font-medium">Your decentralized ID is ready to use globally.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 border border-slate-200 shadow-inner w-full max-w-md">
              <span className="font-mono text-base md:text-lg text-slate-900 truncate font-bold">{did}</span>
              <button className="text-slate-400 hover:text-orange-600 transition bg-white p-3 rounded-xl border shadow-sm" onClick={() => navigator.clipboard.writeText(did)}>
                <Copy size={24}/>
              </button>
            </div>

            <div className="h-56 w-56 bg-white rounded-[2rem] flex flex-col items-center justify-center p-4 shadow-md border border-slate-200">
              <div className="w-full h-full border-[6px] border-slate-900 border-dashed rounded-3xl flex items-center justify-center bg-slate-50">
                <span className="text-slate-900 font-extrabold uppercase tracking-widest">QR Mock</span>
              </div>
            </div>

            <button onClick={() => {setDid(''); setData('');}} className="text-orange-600 font-bold text-lg hover:underline decoration-2 underline-offset-4 transition">Create another ID</button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
