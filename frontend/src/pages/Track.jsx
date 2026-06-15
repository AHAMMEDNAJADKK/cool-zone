import { useState, useEffect } from 'react';
import LeafletMap from '../components/LeafletMap';
import { Phone, MapPin, Star } from 'lucide-react';

export default function Track() {
  const [searchCode, setSearchCode] = useState('');
  const [isTracking, setIsTracking] = useState(false);
  const [error, setError] = useState('');

  // Simulation parameters
  const clientCoords = { lat: 11.0740, lng: 76.0720 }; // Customer: Malappuram Civil Station
  const [techCoords, setTechCoords] = useState({ lat: 11.0420, lng: 76.0950 }); // Starting point: Manjeri road intersection
  const [distance, setDistance] = useState(3.8); // Km
  const [eta, setEta] = useState(14); // Minutes
  const [statusIdx, setStatusIdx] = useState(2); // 2 = En Route

  const statuses = [
    { label: "Appointment Confirmed", done: true },
    { label: "Technician Assigned", done: true },
    { label: "En Route to Your Location", active: true },
    { label: "Arriving Soon", active: false },
    { label: "On Site", active: false }
  ];

  const handleTrackSubmit = (e) => {
    e.preventDefault();
    if (!searchCode.trim()) {
      setError('Please enter a confirmation code');
      return;
    }
    setError('');
    setIsTracking(true);
    // Restart simulation
    setTechCoords({ lat: 11.0420, lng: 76.0950 });
    setDistance(3.8);
    setEta(14);
    setStatusIdx(2);
  };

  useEffect(() => {
    if (!isTracking || distance <= 0.1) return;

    const interval = setInterval(() => {
      setTechCoords(prev => {
        // Move 15% closer to client coordinates
        const latDiff = clientCoords.lat - prev.lat;
        const lngDiff = clientCoords.lng - prev.lng;
        
        const nextLat = prev.lat + latDiff * 0.15;
        const nextLng = prev.lng + lngDiff * 0.15;

        // Calculate next distance
        setDistance(d => {
          const nextD = Math.max(0.1, Number((d - 0.55).toFixed(1)));
          
          // Calculate ETA proportionally
          setEta(Math.max(1, Math.ceil(nextD * 3.5)));
          
          // Update status index based on proximity
          if (nextD <= 0.5) {
            setStatusIdx(4); // Arrived
          } else if (nextD <= 1.5) {
            setStatusIdx(3); // Arriving Soon
          }
          
          return nextD;
        });

        return { lat: nextLat, lng: nextLng };
      });
    }, 4500);

    return () => clearInterval(interval);
  }, [isTracking, distance]);

  // Leaflet markers mapping
  const mapMarkers = [
    { lat: clientCoords.lat, lng: clientCoords.lng, popupText: "Your Home Address", iconType: "client" },
    { lat: techCoords.lat, lng: techCoords.lng, popupText: "Technician: Muhammed Shafi", iconType: "tech" }
  ];

  return (
    <div className="py-16 bg-white max-w-5xl mx-auto px-6">
      {/* Search Panel if not actively tracking */}
      {!isTracking ? (
        <div className="max-w-md mx-auto text-center space-y-6 py-16">
          <div className="w-12 h-12 bg-primary-green/10 text-primary-green rounded-full flex items-center justify-center mx-auto">
            <MapPin className="w-6 h-6 animate-pulse" />
          </div>
          <div className="space-y-2">
            <h1 className="font-poppins font-extrabold text-2xl text-dark-blue">
              Track Your Technician
            </h1>
            <p className="text-xs text-dark-blue/60 leading-relaxed font-light">
              Enter your appointment confirmation code (e.g. CZ-20260615-###) to locate your assigned technician on OpenStreetMap in real time.
            </p>
          </div>

          <form onSubmit={handleTrackSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                required
                placeholder="e.g. CZ-20260615-101"
                value={searchCode}
                onChange={(e) => setSearchCode(e.target.value.toUpperCase())}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-primary-green text-center font-bold tracking-widest text-dark-blue bg-white"
              />
              {error && <p className="text-xs text-red-500 font-semibold mt-1.5">{error}</p>}
            </div>

            <button
              type="submit"
              className="w-full bg-primary-green hover:bg-primary-green/90 text-white font-bold py-3.5 rounded-full shadow-md transition-all text-xs uppercase tracking-wider cursor-pointer"
            >
              Start Live Tracking
            </button>
          </form>
        </div>
      ) : (
        /* Active Tracking Screen */
        <div className="space-y-8 animate-fade-in">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-100 pb-5">
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Tracking Code: {searchCode}</span>
              <h1 className="font-poppins font-extrabold text-2xl text-dark-blue">Muhammed Shafi is En Route</h1>
            </div>
            
            <button 
              onClick={() => setIsTracking(false)} 
              className="text-xs font-semibold text-primary-green hover:underline cursor-pointer border border-primary-green px-4 py-1.5 rounded-full"
            >
              Search Different Code
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Map Frame */}
            <div className="lg:col-span-8 h-[420px] rounded-2xl overflow-hidden shadow-xs border border-gray-100 relative">
              <LeafletMap 
                center={[clientCoords.lat, clientCoords.lng]} 
                zoom={13} 
                markers={mapMarkers} 
                showRoute={distance > 0.1} 
              />
            </div>

            {/* Status Detail Dashboard */}
            <div className="lg:col-span-4 flex flex-col justify-between bg-gray-50 border border-gray-150 rounded-2xl p-6 space-y-6 shadow-xs">
              {/* ETA Widget */}
              <div className="bg-white p-5 rounded-xl border border-gray-100 text-center space-y-1 shadow-xs">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Estimated Arrival</span>
                <div className="flex items-center justify-center gap-1.5 text-primary-green font-poppins font-extrabold text-3xl">
                  {distance <= 0.1 ? (
                    <span className="text-primary-green uppercase text-2xl tracking-wider">ARRIVED</span>
                  ) : (
                    <>
                      <span>{eta}</span>
                      <span className="text-lg font-normal">MINS</span>
                    </>
                  )}
                </div>
                <span className="text-[10px] font-semibold text-dark-blue/50 block mt-1">
                  {distance <= 0.1 ? 'Technician is at your doorstep' : `${distance} km away • Updates every 30 seconds`}
                </span>
              </div>

              {/* Status Timeline */}
              <div className="space-y-4">
                <h4 className="font-poppins font-bold text-xs text-dark-blue uppercase tracking-wider">Service Timeline</h4>
                
                <div className="space-y-3.5 text-xs font-semibold text-dark-blue">
                  {statuses.map((stat, i) => {
                    const isDone = i < statusIdx;
                    const isActive = i === statusIdx;
                    return (
                      <div key={i} className="flex items-center gap-3">
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] shrink-0 font-bold ${
                          isDone 
                            ? 'bg-primary-green text-white' 
                            : isActive ? 'bg-primary-green/20 text-primary-green ring-2 ring-primary-green border border-white' : 'bg-gray-200 text-gray-400'
                        }`}>
                          {isDone ? '✓' : i + 1}
                        </span>
                        <span className={isDone ? 'text-gray-400 font-normal font-light' : isActive ? 'text-primary-green font-bold' : 'text-dark-blue/50 font-normal font-light'}>
                          {stat.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Tech profile card */}
              <div className="bg-white p-4 rounded-xl border border-gray-100 flex items-center gap-3 shadow-xs">
                <span className="w-10 h-10 bg-primary-green/10 text-primary-green rounded-full flex items-center justify-center font-bold font-poppins shrink-0">
                  MS
                </span>
                <div className="flex-1">
                  <h5 className="font-poppins font-bold text-xs text-dark-blue leading-tight">Muhammed Shafi</h5>
                  <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-semibold">
                    <span>AC Specialist</span>
                    <span className="flex items-center gap-0.5 text-yellow-500 font-bold bg-yellow-50 px-1.5 rounded">
                      4.9 <Star className="w-2.5 h-2.5 fill-current" />
                    </span>
                  </div>
                </div>
                <a href="tel:+918139091615" className="bg-primary-green hover:bg-primary-green/90 text-white p-2 rounded-full transition-colors cursor-pointer">
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
