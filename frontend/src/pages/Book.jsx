import { useState, useEffect } from 'react';
import { useStore } from '../store/store';
import { Check, ArrowLeft, ArrowRight, Calendar, User, MapPin, Wrench, ShieldAlert } from 'lucide-react';

export default function Book() {
  const navigateTo = useStore((state) => state.navigateTo);
  const bookingCache = useStore((state) => state.bookingCache);
  const updateBookingCache = useStore((state) => state.updateBookingCache);
  const clearBookingCache = useStore((state) => state.clearBookingCache);
  const loadBookingCache = useStore((state) => state.loadBookingCache);

  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState({});

  // Form Fields State (initialized from Zustand Cache if available)
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [sameAsPhone, setSameAsPhone] = useState(false);
  const [email, setEmail] = useState('');
  const [service, setService] = useState('AC Repair & Maintenance');
  const [problem, setProblem] = useState('');
  const [severity, setSeverity] = useState('moderate');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('12 PM - 3 PM');
  const [address, setAddress] = useState('');
  const [locality, setLocality] = useState('');
  const [landmark, setLandmark] = useState('');
  const [contactPref, setContactPref] = useState('both');
  const [selectedPkg, setSelectedPkg] = useState('basic');
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [agreedCancel, setAgreedCancel] = useState(false);

  // Sync cache on mount
  useEffect(() => {
    loadBookingCache();
  }, [loadBookingCache]);

  // Update local states when cache loads
  useEffect(() => {
    if (bookingCache.name) setName(bookingCache.name);
    if (bookingCache.phone) setPhone(bookingCache.phone);
    if (bookingCache.whatsapp) setWhatsapp(bookingCache.whatsapp);
    if (bookingCache.email) setEmail(bookingCache.email);
    if (bookingCache.serviceType) setService(bookingCache.serviceType);
    if (bookingCache.description) setProblem(bookingCache.description);
    if (bookingCache.locality) setLocality(bookingCache.locality);
    if (bookingCache.address) setAddress(bookingCache.address);
    if (bookingCache.appointmentDate) setDate(bookingCache.appointmentDate);
  }, [bookingCache]);

  // Auto-save changes to store cache
  const saveStateToCache = () => {
    updateBookingCache({
      name, phone, whatsapp, email,
      serviceType: service,
      description: problem,
      locality, address,
      appointmentDate: date
    });
  };

  const handleNext = () => {
    if (validateStep()) {
      saveStateToCache();
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  const validateStep = () => {
    const err = {};
    if (currentStep === 1) {
      if (!name || name.length < 3) err.name = "Enter a valid name (min 3 chars)";
      if (!phone || phone.length < 10) err.phone = "Enter a valid 10-digit phone number";
      if (!sameAsPhone && (!whatsapp || whatsapp.length < 10)) err.whatsapp = "Enter a valid WhatsApp number";
    } else if (currentStep === 2) {
      if (!problem || problem.length < 10) err.problem = "Describe your issue in detail (min 10 chars)";
    } else if (currentStep === 3) {
      if (!date) err.date = "Select a preferred service date";
    } else if (currentStep === 4) {
      if (!address || address.length < 10) err.address = "Complete address is required (min 10 chars)";
      if (!locality) err.locality = "Select your locality/area in Malappuram";
    } else if (currentStep === 7) {
      if (!agreedTerms || !agreedCancel) err.consent = "You must agree to the service terms and cancellation policies";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleBookingSubmit = async () => {
    saveStateToCache();
    const payload = {
      customerName: name,
      customerPhone: phone,
      customerWhatsapp: sameAsPhone ? phone : whatsapp,
      serviceType: service,
      description: `[Severity: ${severity}] ${problem}`,
      address: `${address}${landmark ? ' (Landmark: ' + landmark + ')' : ''}`,
      locality,
      appointmentDate: date,
      timeSlot,
      package: selectedPkg,
      preferredContactMethod: contactPref
    };

    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      
      if (res.ok) {
        // Clear cached state
        clearBookingCache();
        
        // Cache created booking parameters for receipt page
        updateBookingCache({
          confirmationNumber: data.confirmationNumber,
          customerName: data.customerName,
          customerPhone: data.customerPhone,
          serviceType: data.serviceType,
          appointmentDate: data.appointmentDate,
          timeSlot: data.timeSlot,
          address: data.address,
          estimatedCost: data.estimatedCost,
          emergencyService: false
        });
        navigateTo('/book/confirmation');
      } else {
        alert(data.error || 'Failed to submit booking');
      }
    } catch (e) {
      alert('Network error. Failed to book appointment.');
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <h3 className="font-poppins font-bold text-base text-dark-blue flex items-center gap-2 border-b border-gray-100 pb-3">
              <User className="w-5 h-5 text-primary-green" />
              <span>Step 1: Contact Information</span>
            </h3>
            
            <div>
              <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Full Name*</label>
              <input
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
              />
              {errors.name && <span className="text-[10px] text-red-500 font-semibold">{errors.name}</span>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Phone Number*</label>
              <input
                type="tel"
                maxLength={10}
                placeholder="10-digit phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g,''))}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
              />
              {errors.phone && <span className="text-[10px] text-red-500 font-semibold">{errors.phone}</span>}
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs font-semibold text-dark-blue/80 cursor-pointer">
                <input
                  type="checkbox"
                  checked={sameAsPhone}
                  onChange={(e) => {
                    setSameAsPhone(e.target.checked);
                    if (e.target.checked) setWhatsapp(phone);
                  }}
                  className="rounded text-primary-green focus:ring-primary-green"
                />
                <span>WhatsApp number is same as phone number</span>
              </label>

              {!sameAsPhone && (
                <div>
                  <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">WhatsApp Number*</label>
                  <input
                    type="tel"
                    maxLength={10}
                    placeholder="10-digit WhatsApp number"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value.replace(/\D/g,''))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
                  />
                  {errors.whatsapp && <span className="text-[10px] text-red-500 font-semibold">{errors.whatsapp}</span>}
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Email Address</label>
              <input
                type="email"
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
              />
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-4">
            <h3 className="font-poppins font-bold text-base text-dark-blue flex items-center gap-2 border-b border-gray-100 pb-3">
              <Wrench className="w-5 h-5 text-primary-green" />
              <span>Step 2: Appliance & Problem Details</span>
            </h3>

            <div>
              <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Service Type*</label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
              >
                <option value="AC Repair & Maintenance">AC Repair & Maintenance</option>
                <option value="Refrigerator Repair">Refrigerator Repair</option>
                <option value="Washing Machine Repair">Washing Machine Repair</option>
              </select>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-semibold text-dark-blue/70">Describe the Issue*</label>
                <span className="text-[10px] text-gray-400 font-semibold">{500 - problem.length} chars left</span>
              </div>
              <textarea
                rows={4}
                maxLength={500}
                placeholder="Describe your issue... e.g. AC not blowing cold air, Refrigerator making constant buzzing sounds..."
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
              />
              {errors.problem && <span className="text-[10px] text-red-500 font-semibold">{errors.problem}</span>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-dark-blue/70 mb-2">Issue Severity</label>
              <div className="grid grid-cols-2 gap-3 text-xs">
                {[
                  { id: 'low', label: 'Not urgent (Routine check)' },
                  { id: 'moderate', label: 'Moderate (Using, but faulty)' },
                  { id: 'high', label: 'Urgent (Not working)' },
                  { id: 'critical', label: 'Critical (Leaking or sparking)' }
                ].map(sev => (
                  <label key={sev.id} className={`flex items-center gap-2 p-3 border rounded-xl cursor-pointer ${
                    severity === sev.id ? 'border-primary-green bg-light-green/10 text-primary-green font-bold' : 'border-gray-200 text-dark-blue/80'
                  }`}>
                    <input
                      type="radio"
                      name="severity"
                      value={sev.id}
                      checked={severity === sev.id}
                      onChange={() => setSeverity(sev.id)}
                      className="text-primary-green focus:ring-primary-green"
                    />
                    <span>{sev.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-4">
            <h3 className="font-poppins font-bold text-base text-dark-blue flex items-center gap-2 border-b border-gray-100 pb-3">
              <Calendar className="w-5 h-5 text-primary-green" />
              <span>Step 3: Appointment Date & Time</span>
            </h3>

            <div>
              <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Preferred Date*</label>
              <input
                type="date"
                min={new Date().toISOString().slice(0, 10)}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
              />
              {errors.date && <span className="text-[10px] text-red-500 font-semibold">{errors.date}</span>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-dark-blue/70 mb-2">Preferred Time Slot*</label>
              <div className="grid grid-cols-2 gap-3 text-xs">
                {[
                  { id: '9 AM - 12 PM', label: '🌅 9 AM - 12 PM' },
                  { id: '12 PM - 3 PM', label: '☀️ 12 PM - 3 PM' },
                  { id: '3 PM - 6 PM', label: '🌤️ 3 PM - 6 PM' },
                  { id: '6 PM - 9 PM', label: '🌙 6 PM - 9 PM' }
                ].map(slot => (
                  <label key={slot.id} className={`flex items-center gap-2 p-3 border rounded-xl cursor-pointer ${
                    timeSlot === slot.id ? 'border-primary-green bg-light-green/10 text-primary-green font-bold' : 'border-gray-200 text-dark-blue/80'
                  }`}>
                    <input
                      type="radio"
                      name="timeSlot"
                      value={slot.id}
                      checked={timeSlot === slot.id}
                      onChange={() => setTimeSlot(slot.id)}
                      className="text-primary-green focus:ring-primary-green animate-none"
                    />
                    <span>{slot.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-4">
            <h3 className="font-poppins font-bold text-base text-dark-blue flex items-center gap-2 border-b border-gray-100 pb-3">
              <MapPin className="w-5 h-5 text-primary-green" />
              <span>Step 4: Location & Address</span>
            </h3>

            <div>
              <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Locality/Area in Malappuram*</label>
              <select
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
              >
                <option value="">-- Select Locality --</option>
                <option value="Malappuram">Malappuram City</option>
                <option value="Manjeri">Manjeri</option>
                <option value="Perinthalmanna">Perinthalmanna</option>
                <option value="Ponnani">Ponnani</option>
                <option value="Tirur">Tirur</option>
                <option value="Nilambur">Nilambur</option>
              </select>
              {errors.locality && <span className="text-[10px] text-red-500 font-semibold">{errors.locality}</span>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Complete Address*</label>
              <textarea
                rows={3}
                placeholder="House name/number, street name, pincode"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
              />
              {errors.address && <span className="text-[10px] text-red-500 font-semibold">{errors.address}</span>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Landmark (Optional)</label>
              <input
                type="text"
                placeholder="e.g. Near town school, opposite bank..."
                value={landmark}
                onChange={(e) => setLandmark(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
              />
            </div>
          </div>
        );
      case 5:
        return (
          <div className="space-y-4">
            <h3 className="font-poppins font-bold text-base text-dark-blue flex items-center gap-2 border-b border-gray-100 pb-3">
              <Phone className="w-5 h-5 text-primary-green" />
              <span>Step 5: Communication Preferences</span>
            </h3>

            <div>
              <label className="block text-xs font-semibold text-dark-blue/70 mb-2">How should we contact you for updates?</label>
              <div className="space-y-2 text-xs">
                {[
                  { id: 'phone', label: '📞 Direct Phone Call' },
                  { id: 'whatsapp', label: '💬 WhatsApp Message Alerts' },
                  { id: 'both', label: '🔄 Both Call & WhatsApp (Recommended)' }
                ].map(pref => (
                  <label key={pref.id} className={`flex items-center gap-2.5 p-3 border rounded-xl cursor-pointer ${
                    contactPref === pref.id ? 'border-primary-green bg-light-green/10 text-primary-green font-bold' : 'border-gray-200 text-dark-blue/80'
                  }`}>
                    <input
                      type="radio"
                      name="contactPref"
                      value={pref.id}
                      checked={contactPref === pref.id}
                      onChange={() => setContactPref(pref.id)}
                      className="text-primary-green focus:ring-primary-green animate-none"
                    />
                    <span>{pref.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        );
      case 6:
        return (
          <div className="space-y-4">
            <h3 className="font-poppins font-bold text-base text-dark-blue border-b border-gray-100 pb-3">
              <span>Step 6: Choose Subscription Package</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold text-dark-blue">
              {[
                { id: 'basic', title: 'Basic Package', price: '₹499/Service', desc: 'Flat call-out fee. Standard diagnostic.' },
                { id: 'standard', title: 'Standard Package', price: '₹799/Month', desc: 'Includes free visits & 10% parts discount.' },
                { id: 'premium', title: 'Premium Package', price: '₹1299/Month', desc: '24/7 priority support & 20% parts discount.' }
              ].map(pkg => (
                <label key={pkg.id} className={`p-4 border rounded-xl flex flex-col justify-between cursor-pointer text-left ${
                  selectedPkg === pkg.id ? 'border-primary-green bg-light-green/10 text-primary-green ring-2 ring-primary-green' : 'border-gray-200'
                }`}>
                  <div className="space-y-2">
                    <input
                      type="radio"
                      name="pkgSelect"
                      value={pkg.id}
                      checked={selectedPkg === pkg.id}
                      onChange={() => setSelectedPkg(pkg.id)}
                      className="text-primary-green focus:ring-primary-green mb-1 animate-none"
                    />
                    <h5 className="font-poppins font-bold text-sm">{pkg.title}</h5>
                    <p className="font-extrabold text-lg text-primary-green">{pkg.price}</p>
                    <p className="text-[10px] text-gray-400 font-normal leading-relaxed">{pkg.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        );
      case 7:
        return (
          <div className="space-y-4">
            <h3 className="font-poppins font-bold text-base text-dark-blue flex items-center gap-2 border-b border-gray-100 pb-3">
              <ShieldAlert className="w-5 h-5 text-primary-green" />
              <span>Step 7: Consents & Terms</span>
            </h3>

            <div className="space-y-4 text-xs">
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreedTerms}
                  onChange={(e) => setAgreedTerms(e.target.checked)}
                  className="rounded text-primary-green focus:ring-primary-green mt-0.5"
                />
                <span>I confirm that the contact details and service address provided are accurate. I authorize Cool Zone to contact me.</span>
              </label>

              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreedCancel}
                  onChange={(e) => setAgreedCancel(e.target.checked)}
                  className="rounded text-primary-green focus:ring-primary-green mt-0.5"
                />
                <span>I agree to the cancellation policy. Bookings can be cancelled up to 4 hours before the slot, otherwise, diagnostics fees may apply.</span>
              </label>

              {errors.consent && <p className="text-[10px] text-red-500 font-semibold">{errors.consent}</p>}
            </div>
          </div>
        );
      case 8:
        return (
          <div className="space-y-4">
            <h3 className="font-poppins font-bold text-base text-dark-blue border-b border-gray-100 pb-3">
              <span>Step 8: Review & Confirm Booking</span>
            </h3>

            <div className="bg-gray-50 border border-gray-100 rounded-xl p-5 text-xs space-y-3 text-dark-blue/85">
              <div className="grid grid-cols-2 gap-2 border-b border-gray-200 pb-3">
                <span><strong>Customer Name:</strong> {name}</span>
                <span><strong>Phone Number:</strong> {phone}</span>
                <span><strong>WhatsApp Alert:</strong> {sameAsPhone ? phone : whatsapp}</span>
                <span><strong>Email:</strong> {email || 'None'}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 border-b border-gray-200 pb-3">
                <span><strong>Service Category:</strong> {service}</span>
                <span><strong>Severity:</strong> <span className="uppercase text-primary-green font-bold">{severity}</span></span>
                <span><strong>Selected Date:</strong> {date}</span>
                <span><strong>Time Slot:</strong> {timeSlot}</span>
              </div>
              <div className="border-b border-gray-200 pb-3">
                <p><strong>Service Location:</strong> {address}, {locality}</p>
                {landmark && <p><strong>Landmark:</strong> {landmark}</p>}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <span><strong>Contact Method:</strong> {contactPref.toUpperCase()}</span>
                <span><strong>Subscription Package:</strong> <span className="uppercase text-primary-green font-bold">{selectedPkg}</span></span>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="py-16 bg-white max-w-2xl mx-auto px-6">
      {/* Step Progress Bar */}
      <div className="flex items-center justify-between mb-8 text-[10px] sm:text-xs font-bold text-gray-400">
        {[1,2,3,4,5,6,7,8].map((s) => (
          <div key={s} className="flex items-center gap-1.5">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
              currentStep === s 
                ? 'bg-primary-green text-white scale-110 shadow-md' 
                : currentStep > s ? 'bg-primary-green/20 text-primary-green' : 'bg-gray-100 text-gray-400'
            }`}>
              {s}
            </span>
          </div>
        ))}
      </div>

      {/* Render current form step */}
      <div className="mb-8">{renderStep()}</div>

      {/* Action buttons */}
      <div className="flex justify-between items-center border-t border-gray-100 pt-6">
        {currentStep > 1 ? (
          <button
            onClick={handleBack}
            className="flex items-center gap-1.5 text-xs font-semibold text-dark-blue/60 hover:text-primary-green transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
        ) : (
          <div />
        )}

        {currentStep < 8 ? (
          <button
            onClick={handleNext}
            className="bg-primary-green hover:bg-primary-green/90 text-white font-bold py-2.5 px-6 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-md transition-all uppercase tracking-wider"
          >
            <span>Next</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={handleBookingSubmit}
            className="bg-primary-green hover:bg-primary-green/90 text-white font-bold py-3 px-8 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-md uppercase tracking-wider transition-all"
          >
            <Check className="w-4 h-4" />
            <span>Confirm Appointment</span>
          </button>
        )}
      </div>
    </div>
  );
}
