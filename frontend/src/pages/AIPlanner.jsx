import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import TripForm from '../components/TripForm';
import { apiCandidates, createApiClient } from '../lib/api';

const demoItinerary = {
  hotels: [
    {
      name: 'Harbor Light Hotel',
      address: 'Central waterfront district',
      price: '$140/night',
      rating: '4.6',
      description: 'Walkable to top sights with panoramic skyline views.'
    },
    {
      name: 'Old Town Courtyard',
      address: 'Historic quarter',
      price: '$110/night',
      rating: '4.4',
      description: 'Boutique stay with local breakfast and a quiet courtyard.'
    }
  ],
  itinerary: [
    {
      day: 'Day 1',
      plan: 'Arrival, city highlights, and sunset promenade',
      activities: [
        {
          time: '10:00 AM',
          placeName: 'Old Town Walking Tour',
          placeDetails: 'Guided walk through historic streets and markets.',
          ticketPricing: '$15',
          travelTime: '15 mins'
        },
        {
          time: '03:00 PM',
          placeName: 'Museum of Culture',
          placeDetails: 'Curated exhibits with an English audio guide.',
          ticketPricing: '$12',
          travelTime: '10 mins'
        }
      ]
    }
  ]
};

export default function AIPlanner() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleGenerate = async (payload) => {
    setLoading(true);
    setErrorMsg('');

    try {
      let parsed = null;
      let source = 'demo';
      let lastError = null;

      for (const baseUrl of apiCandidates) {
        try {
          const api = createApiClient(baseUrl);
          const response = await api.post('/api/generate-itinerary', {
            destination: payload.destination,
            days: payload.days,
            budget: payload.budget,
            preferences: payload.style
          });
          parsed = response.data.itinerary_md;
          source = response.data.source || 'maps';
          if (typeof parsed === 'string') {
            parsed = parsed.replace(/```json/g, '').replace(/```/g, '').trim();
            parsed = JSON.parse(parsed);
          }
          if (!parsed || !parsed.itinerary) {
            throw new Error('Missing itinerary data');
          }
          break;
        } catch (innerError) {
          lastError = innerError;
        }
      }

      if (!parsed) {
        throw lastError || new Error('Backend not reachable');
      }

      const tripPayload = {
        ...payload,
        itinerary: parsed,
        source
      };
      sessionStorage.setItem('safarai_trip', JSON.stringify(tripPayload));
      navigate('/trip-result', { state: tripPayload });
    } catch (err) {
      console.error(err);
      const tripPayload = {
        ...payload,
        itinerary: demoItinerary,
        source: 'demo'
      };
      sessionStorage.setItem('safarai_trip', JSON.stringify(tripPayload));
      sessionStorage.setItem('safarai_error', 'Backend issue. Showing a demo itinerary.');
      setErrorMsg('Backend issue. Showing a demo itinerary.');
      navigate('/trip-result', { state: tripPayload });
    }

    setLoading(false);
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <div className="text-center mb-16">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400 font-bold">Create Trip</p>
        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight mt-4">Plan Your Perfect Trip with AI</h1>
        <p className="text-slate-600 mt-5 text-xl max-w-2xl mx-auto font-medium leading-relaxed">Enter your travel details and let SafarAI craft a personalized itinerary in seconds.</p>
      </div>

      <div className="grid lg:grid-cols-[1.1fr,0.9fr] gap-10 items-start">
        <TripForm onSubmit={handleGenerate} loading={loading} />

        <aside className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-6 space-y-4"
          >
            <h3 className="text-xl font-display font-bold text-slate-900">Trip signals</h3>
            <div className="space-y-3 text-sm text-slate-600 font-semibold">
              <div className="flex items-center justify-between bg-white/80 border border-white/70 rounded-xl px-4 py-3">
                <span>Best months</span>
                <span className="text-slate-900">Apr / May / Oct</span>
              </div>
              <div className="flex items-center justify-between bg-white/80 border border-white/70 rounded-xl px-4 py-3">
                <span>Ideal pace</span>
                <span className="text-slate-900">4-6 hrs/day</span>
              </div>
              <div className="flex items-center justify-between bg-white/80 border border-white/70 rounded-xl px-4 py-3">
                <span>Safety trend</span>
                <span className="text-emerald-600">Stable</span>
              </div>
            </div>
          </motion.div>
          <div className="bg-white/80 border border-white/70 rounded-[2rem] p-6 shadow-lg">
            <h4 className="text-lg font-display font-bold text-slate-900">What you get</h4>
            <ul className="mt-4 space-y-3 text-slate-600 font-medium list-disc list-inside">
              <li>Day-by-day activity blocks</li>
              <li>Hotel picks and cost ranges</li>
              <li>Local transit guidance</li>
              <li>Travel tips and safety notes</li>
            </ul>
          </div>
        </aside>
      </div>

      {errorMsg && (
        <div className="mt-8 p-5 bg-rose-50 text-rose-700 border border-rose-200 rounded-2xl font-medium text-base text-center">
          {errorMsg}
        </div>
      )}
    </div>
  );
}
