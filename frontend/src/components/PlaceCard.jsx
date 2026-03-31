import { MapPin, Star } from 'lucide-react';

export default function PlaceCard({ name, address, rating, description, price }) {
  return (
    <div className="bg-white/90 border border-white/70 rounded-3xl p-6 shadow-lg space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900">{name}</h3>
          {address && (
            <p className="text-sm text-slate-500 mt-1 flex items-center gap-2">
              <MapPin size={14} />
              {address}
            </p>
          )}
        </div>
        {rating && (
          <div className="text-sm font-semibold text-amber-600 flex items-center gap-1">
            <Star size={16} />
            {rating}
          </div>
        )}
      </div>
      {description && <p className="text-sm text-slate-600">{description}</p>}
      {price && (
        <span className="inline-flex items-center bg-orange-50 text-orange-700 text-xs font-bold px-3 py-1 rounded-full">
          {price}
        </span>
      )}
    </div>
  );
}
