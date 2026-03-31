import { useLocation, Link } from 'react-router-dom';
import ItineraryCard from '../components/ItineraryCard';
import PlaceCard from '../components/PlaceCard';

export default function TripResult() {
  const location = useLocation();
  const stored = sessionStorage.getItem('safarai_trip');
  const errorNotice = sessionStorage.getItem('safarai_error');
  const fallbackTrip = stored ? JSON.parse(stored) : null;
  const trip = location.state || fallbackTrip;

  if (!trip) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-24 text-center">
        <h1 className="text-4xl font-display font-extrabold text-slate-900">No trip found</h1>
        <p className="text-slate-600 mt-4">Create a new trip to see your AI itinerary.</p>
        <Link to="/create" className="inline-flex mt-8 bg-brand text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-orange-500/30">
          Create a Trip
        </Link>
      </div>
    );
  }

  const { destination, days, budget, style, itinerary, source } = trip;

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-12">
      <header className="space-y-4 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400 font-bold">Trip Results</p>
        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900">{destination} Itinerary</h1>
        <p className="text-slate-600 text-lg">{days} days · {budget} · {style}</p>
        {source && (
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400 font-semibold">Source: {source}</p>
        )}
      </header>

      {errorNotice && (
        <div className="bg-amber-50 border border-amber-200 text-amber-700 rounded-2xl p-4 text-center font-medium">
          {errorNotice}
        </div>
      )}

      <section className="space-y-6">
        <h2 className="text-2xl font-display font-bold text-slate-900">Hotel Recommendations</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(itinerary.hotels || []).map((hotel, index) => (
            <PlaceCard
              key={index}
              name={hotel.name}
              address={hotel.address}
              rating={hotel.rating}
              description={hotel.description}
              price={hotel.price}
            />
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-display font-bold text-slate-900">Day-by-day Plan</h2>
        <div className="space-y-8">
          {(itinerary.itinerary || []).map((day, index) => (
            <ItineraryCard key={index} day={day} />
          ))}
        </div>
      </section>

      {Array.isArray(itinerary.tips) && itinerary.tips.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-display font-bold text-slate-900">Travel Tips</h2>
          <div className="bg-white/90 border border-white/70 rounded-3xl p-6 shadow-lg">
            <ul className="space-y-2 text-slate-600 font-medium list-disc list-inside">
              {itinerary.tips.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}
