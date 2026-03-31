import { useState } from 'react';
import { Sparkles } from 'lucide-react';

const budgetOptions = [
  { id: 'Cheap', icon: 'B', title: 'Budget', desc: 'Keep costs minimal' },
  { id: 'Moderate', icon: 'M', title: 'Moderate', desc: 'Balanced comfort' },
  { id: 'Luxury', icon: 'L', title: 'Luxury', desc: 'Premium experiences' }
];

const travelStyles = [
  'Adventure',
  'Culture',
  'Relaxation',
  'Food',
  'Family'
];

export default function TripForm({ onSubmit, loading }) {
  const [destination, setDestination] = useState('');
  const [days, setDays] = useState(3);
  const [budget, setBudget] = useState('Moderate');
  const [style, setStyle] = useState('Adventure');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!destination) return;
    onSubmit({ destination, days: parseInt(days, 10), budget, style });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-10 bg-white/80 p-8 md:p-12 rounded-[2rem] shadow-xl border border-white/70">
      <div className="space-y-4 text-center">
        <label className="text-xl font-display font-bold text-slate-900 block">Where do you want to go?</label>
        <input
          value={destination}
          onChange={(event) => setDestination(event.target.value)}
          placeholder="e.g. Barcelona, Spain"
          className="w-full max-w-xl mx-auto block bg-white border border-slate-200 rounded-2xl p-5 outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-200/60 transition text-lg font-semibold text-center shadow-inner"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4 text-center">
          <label className="text-xl font-display font-bold text-slate-900 block">How many days?</label>
          <input
            type="number"
            value={days}
            onChange={(event) => setDays(event.target.value)}
            min="1"
            max="30"
            className="w-full max-w-xs mx-auto block bg-white border border-slate-200 rounded-2xl p-5 outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-200/60 transition text-lg font-semibold text-center shadow-inner"
          />
        </div>
        <div className="space-y-4 text-center">
          <label className="text-xl font-display font-bold text-slate-900 block">Travel style</label>
          <select
            value={style}
            onChange={(event) => setStyle(event.target.value)}
            className="w-full max-w-xs mx-auto block bg-white border border-slate-200 rounded-2xl p-5 outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-200/60 transition text-lg font-semibold text-center shadow-inner"
          >
            {travelStyles.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-6 text-center">
        <label className="text-xl font-display font-bold text-slate-900 block">Budget level</label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {budgetOptions.map((option) => (
            <button
              type="button"
              key={option.id}
              onClick={() => setBudget(option.id)}
              className={`p-6 rounded-2xl border-2 transition-all hover:-translate-y-1 flex flex-col items-center ${budget === option.id ? 'border-orange-400 shadow-lg bg-orange-50/50' : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-md'}`}
            >
              <div className="text-2xl font-bold mb-3 bg-white shadow-sm p-3 rounded-full w-12 h-12 flex items-center justify-center">{option.icon}</div>
              <h3 className="font-bold text-lg text-slate-900">{option.title}</h3>
              <p className="text-slate-500 font-medium text-sm mt-2">{option.desc}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="pt-4 flex justify-center">
        <button
          type="submit"
          disabled={loading || !destination}
          className="px-10 py-5 bg-brand text-white font-bold rounded-2xl flex items-center justify-center gap-3 transition-transform hover:scale-105 shadow-lg shadow-orange-500/30 disabled:opacity-50 text-lg w-full sm:w-auto"
        >
          <Sparkles size={24} />
          {loading ? 'Curating Trip...' : 'Generate Trip'}
        </button>
      </div>
    </form>
  );
}
