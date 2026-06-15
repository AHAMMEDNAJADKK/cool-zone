import { useState } from 'react';
import { useStore } from '../store/store';
import { Phone, MessageCircle, AlertTriangle, Check, Clock } from 'lucide-react';

export default function Emergency() {
  const navigateTo = useStore((state) => state.navigateTo);
  const updateBookingCache = useStore((state) => state.updateBookingCache);

  // Emergency Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('AC Emergency Service');
  const [situation, setSituation] = useState('');
  const [address, setAddress] = useState('');
  const [locality, setLocality] = useState('Malappuram');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleEmergencySubmit = async (e) => {
    e.preventDefault();
    if (!name || !phone || !situation || !address) {
      setErrorMsg('Please enter all required fields');
      return;
    }
    setErrorMsg('');
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: name,
          customerPhone: phone,
          customerWhatsapp: phone,
          serviceType: service,
          description: `EMERGENCY CALL-OUT: ${situation}`,
          address,
          locality,
          appointmentDate: new Date().toISOString().slice(0, 10),
          timeSlot: 'Immediate (24/7)',
          package: 'basic',
          preferredContactMethod: 'phone',
          emergencyService: true
        })
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Failed to submit booking');
      } else {
        // Redirect to confirmation screen
        updateBookingCache({
          confirmationNumber: data.confirmationNumber,
          customerName: data.customerName,
          customerPhone: data.customerPhone,
          serviceType: data.serviceType,
          appointmentDate: data.appointmentDate,
          timeSlot: data.timeSlot,
          address: data.address,
          estimatedCost: data.estimatedCost,
          emergencyService: true
        });
        navigateTo('/book/confirmation');
      }
    } catch (err) {
      setErrorMsg('Network error. Please call the hotline.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-16 bg-white">
      {/* Banner */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="bg-red-600 text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-center gap-6 shadow-xl relative overflow-hidden pulse-red-glow">
          <div className="space-y-2 relative z-10 text-center md:text-left">
            <span className="bg-white/20 text-white font-extrabold text-[10px] px-3.5 py-1 rounded-full uppercase tracking-wider">🚨 Available 24/7/365</span>
            <h1 className="font-poppins font-extrabold text-2xl sm:text-3xl">Emergency Home Appliance Repair</h1>
            <p className="text-xs sm:text-sm text-red-100 max-w-xl">
              Midnight AC breakdown? Fridge stopped cooling? We dispatch technicians immediately across Malappuram district.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full sm:w-auto relative z-10">
            <a href="tel:+918139091615" className="bg-white hover:bg-gray-100 text-red-600 font-extrabold px-6 py-3.5 rounded-full shadow-md flex items-center justify-center gap-2 cursor-pointer text-xs uppercase tracking-wider">
              <Phone className="w-4 h-4" />
              <span>Call Hotline Now</span>
            </a>
            <a href="https://wa.me/918139091615?text=URGENT%20SERVICE%20REQUIRED" className="bg-[#25D366] hover:bg-[#20ba56] text-white font-extrabold px-6 py-3.5 rounded-full shadow-md flex items-center justify-center gap-2 text-xs uppercase tracking-wider">
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Alert</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Grid: Checklist & Surcharges */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <h2 className="font-poppins font-bold text-xl text-dark-blue flex items-center gap-2">
              <Clock className="w-5 h-5 text-red-500" />
              <span>Response Times & Zones</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold text-dark-blue/80">
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                <p className="text-primary-green mb-1">🏙️ Urban Malappuram</p>
                <p className="text-gray-400 font-normal font-light">Technician arrives in 30 - 45 Minutes.</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                <p className="text-primary-green mb-1">🏡 Suburban Localities</p>
                <p className="text-gray-400 font-normal font-light">Technician arrives in 45 - 60 Minutes.</p>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50/50 border border-yellow-200/50 rounded-2xl p-6 space-y-3">
            <h4 className="font-poppins font-bold text-sm text-yellow-700 flex items-center gap-1.5">
              <AlertTriangle className="w-5 h-5 text-yellow-700" />
              <span>Emergency Pricing Transparency</span>
            </h4>
            <p className="text-xs text-yellow-800 leading-relaxed font-light">
              Emergency dispatch calls incur a flat surcharge fee of <strong>₹300 - ₹500</strong> on top of standard diagnostics. However, if you proceed with our suggested repairs, this surcharge is completely waived! We believe in transparent fixed-quote pricing.
            </p>
          </div>

          {/* Checklist */}
          <div className="space-y-4">
            <h3 className="font-poppins font-bold text-base text-dark-blue">Quick Pre-Call Checklist</h3>
            <ul className="space-y-2.5 text-xs text-dark-blue/70 font-light">
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-primary-green shrink-0 mt-0.5" />
                <span>Verify that the main electrical switch is turned on and fuse boxes are functional.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-primary-green shrink-0 mt-0.5" />
                <span>Check for any warning error codes appearing on the appliance front display panel.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-primary-green shrink-0 mt-0.5" />
                <span>For safety, please disconnect power supplies if there is water leakage or sparks.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Grid: Form */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-xs premium-shadow">
          <h3 className="font-poppins font-bold text-base text-dark-blue mb-4 pb-2 border-b border-gray-100">
            Instant Booking Dispatch
          </h3>

          <form onSubmit={handleEmergencySubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Your Name*</label>
              <input
                type="text"
                required
                placeholder="Enter full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Phone / WhatsApp Number*</label>
              <input
                type="tel"
                required
                maxLength={10}
                placeholder="10-digit number"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g,''))}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Appliance Type*</label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
              >
                <option value="AC Emergency Service">Air Conditioner (AC)</option>
                <option value="Refrigerator Emergency Repair">Refrigerator / Fridge</option>
                <option value="Washing Machine Emergency Repair">Washing Machine</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Locality/Area in Malappuram*</label>
              <select
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
              >
                <option value="Malappuram">Malappuram City</option>
                <option value="Manjeri">Manjeri</option>
                <option value="Perinthalmanna">Perinthalmanna</option>
                <option value="Ponnani">Ponnani</option>
                <option value="Tirur">Tirur</option>
                <option value="Nilambur">Nilambur</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Describe Emergency Situation*</label>
              <textarea
                rows={2}
                required
                placeholder="e.g. AC spark, fridge compressor burning smell"
                value={situation}
                onChange={(e) => setSituation(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Complete Home Address*</label>
              <textarea
                rows={3}
                required
                placeholder="House name, street name, landmark"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
              />
            </div>

            {errorMsg && (
              <p className="text-xs text-red-500 font-semibold">{errorMsg}</p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 rounded-full shadow-md transition-all text-xs uppercase tracking-wider cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? 'Requesting Dispatch...' : 'Dispatch Technician Now'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
