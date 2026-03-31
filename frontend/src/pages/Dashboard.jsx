import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CalendarDays, MapPin } from 'lucide-react';
import { apiCandidates, createApiClient } from '../lib/api';

export default function Dashboard() {
  const navigate = useNavigate();
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    const fetchTrips = async () => {
      for (const baseUrl of apiCandidates) {
        try {
          const api = createApiClient(baseUrl);
          const response = await api.get('/api/trips');
          setTrips(response.data || []);
          return;
        } catch (error) {
          // try next
        }
      }
    };

    fetchTrips();
  }, []);

  const handleViewTrip = (trip) => {
    let itinerary = trip.itinerary_data || trip.itinerary || null;
    if (typeof itinerary === 'string') {
      try {
        itinerary = JSON.parse(itinerary);
      } catch {
        itinerary = null;
      }
    }
    if (!itinerary) return;
    const payload = {
      destination: trip.destination,
      days: trip.duration || trip.days,
      budget: trip.budget,
      style: trip.style || 'Adventure',
      itinerary,
      source: trip.source || 'maps'
    };
    sessionStorage.setItem('safarai_trip', JSON.stringify(payload));
    navigate('/trip-result', { state: payload });
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-6 space-y-12">
      <header className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400 font-bold">Dashboard</p>
          <h1 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900">Your trips</h1>
          <p className="text-lg text-slate-600 font-medium max-w-2xl">Review recent itineraries and jump back into any trip.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/create" className="bg-brand text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-orange-500/30 hover:-translate-y-0.5 transition">Plan a New Trip</Link>
        </div>
      </header>

      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trips.length === 0 ? (
          <div className="bg-white/80 border border-white/70 rounded-3xl p-8 shadow-lg text-slate-600">
            No trips yet. Generate your first itinerary to see it here.
          </div>
        ) : (
          trips.map((trip, index) => (
            <div key={index} className="bg-white/90 border border-white/70 rounded-3xl p-6 shadow-lg space-y-4">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400 font-bold">Trip</p>
                <h3 className="text-2xl font-display font-bold text-slate-900 mt-2">{trip.destination || 'Trip Plan'}</h3>
              </div>
              <div className="space-y-2 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <CalendarDays size={16} />
                  {trip.duration || trip.days || 0} days
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={16} />
                  {trip.budget || 'Moderate'} budget
                </div>
              </div>
              <button
                onClick={() => handleViewTrip(trip)}
                className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold"
              >
                View Itinerary
              </button>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
