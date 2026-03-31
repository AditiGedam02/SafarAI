import { useState } from 'react';
import { Sparkles, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { apiClient } from '../lib/api';

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{role: "bot", text: "Hello! I am your SafarAI Assistant. How can I help with your travels?"}]);
  const [input, setInput] = useState('');

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setMessages(prev => [...prev, {role: "user", text: userMsg}]);
    setInput('');

    try {
      const resp = await apiClient.post('/api/chatbot', {
        message: userMsg,
        history: []
      });
      const data = resp.data;
      setMessages(prev => [...prev, {role: "bot", text: data.reply}]);
    } catch(err) {
      setMessages(prev => [...prev, {role: "bot", text: "Error connecting to server."}]);
    }
  };

  return (
    <>
      <button 
        onClick={() => setOpen(true)}
        className="absolute bottom-8 right-8 h-16 w-16 rounded-full bg-brand hover:bg-orange-600 shadow-xl shadow-orange-500/30 flex items-center justify-center text-white z-50 transition-transform hover:scale-105"
      >
        <Sparkles size={24} />
      </button>

      <AnimatePresence>
        {open && (
            <motion.div 
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="absolute bottom-28 right-8 w-80 md:w-96 h-[500px] glass-panel shadow-2xl flex flex-col overflow-hidden z-50 bg-white border border-white/80"
            >
              <div className="h-16 bg-slate-900 text-white flex items-center justify-between px-6 shadow-md z-10">
                <div className="flex items-center gap-2">
                  <Sparkles size={18} className="text-orange-300"/>
                  <span className="font-bold text-sm">SafarAI Assistant</span>
                </div>
                <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-white transition"><X size={20}/></button>
              </div>
              <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-white/70 text-sm">
                {messages.map((m, i) => (
                  <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`px-4 py-3 rounded-2xl max-w-[85%] font-medium ${m.role === 'user' ? 'bg-brand text-white rounded-br-none shadow-md' : 'bg-white border border-white/80 text-slate-700 rounded-bl-none shadow-sm'}`}>
                      {m.text}
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 bg-white border-t border-white/80">
                <div className="flex items-center bg-white rounded-xl overflow-hidden border border-slate-200 focus-within:border-brand transition-colors">
                  <input 
                    type="text" 
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleSend()}
                    placeholder="Ask about your trip..."
                    className="flex-1 bg-transparent text-slate-700 p-4 outline-none font-medium text-sm"
                  />
                  <button onClick={handleSend} className="px-4 text-orange-500 hover:text-orange-600 transition"><Send size={20}/></button>
                </div>
              </div>
            </motion.div>
          )}
      </AnimatePresence>
    </>
  );
}
