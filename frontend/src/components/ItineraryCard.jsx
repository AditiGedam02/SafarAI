import { Clock, MapPin, Ticket } from 'lucide-react';

export default function ItineraryCard({ day }) {
  return (
    <div className="bg-white/90 border border-white/70 rounded-3xl p-8 shadow-lg space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-slate-400 font-bold">{day.day}</p>
        <h3 className="text-2xl font-display font-bold text-slate-900 mt-2">{day.plan}</h3>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {(day.activities || []).map((activity, index) => (
          <div key={index} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-orange-600 text-sm font-semibold bg-orange-50 px-3 py-1 rounded-full w-fit">
              <Clock size={16} />
              {activity.time}
            </div>
            <div>
              <h4 className="text-lg font-bold text-slate-900">{activity.placeName}</h4>
              <p className="text-slate-600 text-sm mt-2">{activity.placeDetails}</p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-semibold text-slate-500">
              <span className="flex items-center gap-2 bg-slate-100 px-3 py-2 rounded-full">
                <Ticket size={14} />
                {activity.ticketPricing}
              </span>
              <span className="flex items-center gap-2 bg-slate-100 px-3 py-2 rounded-full">
                <MapPin size={14} />
                {activity.travelTime}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
