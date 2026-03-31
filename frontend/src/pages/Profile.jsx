import { useState } from 'react';

export default function Profile() {
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    homeAirport: '',
    travelStyle: 'Adventure'
  });

  const handleChange = (event) => {
    setProfile({ ...profile, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    localStorage.setItem('safarai_profile', JSON.stringify(profile));
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400 font-bold">Profile</p>
        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 mt-4">Travel preferences</h1>
        <p className="text-slate-600 mt-4 text-lg">Keep your profile updated for smarter itinerary suggestions.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white/80 border border-white/70 rounded-[2rem] p-8 md:p-12 shadow-xl space-y-8">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <label className="text-sm font-semibold text-slate-600">Full name</label>
            <input
              name="name"
              value={profile.name}
              onChange={handleChange}
              placeholder="Jane Traveler"
              className="w-full bg-white border border-slate-200 rounded-2xl p-4 text-base font-semibold text-slate-900 outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-200/60"
            />
          </div>
          <div className="space-y-3">
            <label className="text-sm font-semibold text-slate-600">Email</label>
            <input
              name="email"
              value={profile.email}
              onChange={handleChange}
              placeholder="jane@example.com"
              className="w-full bg-white border border-slate-200 rounded-2xl p-4 text-base font-semibold text-slate-900 outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-200/60"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <label className="text-sm font-semibold text-slate-600">Home airport</label>
            <input
              name="homeAirport"
              value={profile.homeAirport}
              onChange={handleChange}
              placeholder="SFO"
              className="w-full bg-white border border-slate-200 rounded-2xl p-4 text-base font-semibold text-slate-900 outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-200/60"
            />
          </div>
          <div className="space-y-3">
            <label className="text-sm font-semibold text-slate-600">Preferred travel style</label>
            <select
              name="travelStyle"
              value={profile.travelStyle}
              onChange={handleChange}
              className="w-full bg-white border border-slate-200 rounded-2xl p-4 text-base font-semibold text-slate-900 outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-200/60"
            >
              <option>Adventure</option>
              <option>Culture</option>
              <option>Relaxation</option>
              <option>Food</option>
              <option>Family</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-2xl p-5">
          <div>
            <p className="text-sm font-semibold text-slate-700">Profile data</p>
            <p className="text-xs text-slate-500">Stored locally for this MVP.</p>
          </div>
          <button className="bg-brand text-white px-6 py-3 rounded-xl font-bold">Save</button>
        </div>
      </form>
    </div>
  );
}
