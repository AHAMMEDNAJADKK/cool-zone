import { useState } from 'react';
import LeafletMap from '../components/LeafletMap';
import { Phone, MessageCircle, Mail, MapPin, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [prefContact, setPrefContact] = useState('phone');
  const [priority, setPriority] = useState('normal');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !phone || !subject || !message) {
      setError('Please fill in all required fields');
      return;
    }
    setError('');
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      setName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
      setTimeout(() => setSuccess(false), 5000);
    }, 1200);
  };

  const coverageAreas = [
    "Malappuram City", "Manjeri", "Perinthalmanna", "Tirur", 
    "Ponnani", "Nilambur", "Kottakkal", "Kondotty", 
    "Valanchery", "Edappal", "Tanur", "Parappanangadi"
  ];

  return (
    <div className="py-16 bg-white">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 text-center mb-20 space-y-3">
        <span className="text-[10px] font-bold text-primary-green uppercase tracking-widest block font-inter">Home &gt; Contact</span>
        <h1 className="font-poppins font-extrabold text-3xl sm:text-4xl text-dark-blue tracking-tight">
          Contact Our Service Center
        </h1>
        <div className="h-1 w-20 bg-primary-green mx-auto rounded-full"></div>
        <p className="text-sm text-dark-blue/60 max-w-xl mx-auto leading-relaxed font-light">
          Have questions about pricing, warranties, or service areas? Send us a message or contact our Malappuram hotline directly.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Contact Info & Map */}
        <div className="lg:col-span-6 space-y-8">
          {/* Quick Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold text-dark-blue">
            <a href="tel:+918139091615" className="p-4 border border-gray-100 rounded-xl hover:border-primary-green/50 transition-all flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-green/10 text-primary-green rounded-lg flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Phone Hotline</p>
                <p className="text-sm font-bold">+91 8139091615</p>
              </div>
            </a>

            <a href="https://wa.me/918139091615" target="_blank" rel="noopener noreferrer" className="p-4 border border-gray-100 rounded-xl hover:border-primary-green/50 transition-all flex items-center gap-3">
              <div className="w-10 h-10 bg-green-50 text-[#25D366] rounded-lg flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">WhatsApp chat</p>
                <p className="text-sm font-bold">+91 8139091615</p>
              </div>
            </a>

            <a href="mailto:info@coolzone.com" className="p-4 border border-gray-100 rounded-xl hover:border-primary-green/50 transition-all flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-green/10 text-primary-green rounded-lg flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Email Support</p>
                <p className="text-sm font-bold">info@coolzone.com</p>
              </div>
            </a>

            <div className="p-4 border border-gray-100 rounded-xl flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-green/10 text-primary-green rounded-lg flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Main Territory</p>
                <p className="text-xs font-bold leading-tight">Malappuram District, Kerala</p>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="space-y-3">
            <h3 className="font-poppins font-bold text-xs text-dark-blue uppercase tracking-wider">Coverage Map</h3>
            <div className="h-64 rounded-2xl overflow-hidden border border-gray-100 shadow-xs">
              <LeafletMap center={[11.0721, 76.0740]} zoom={10} serviceAreas={true} />
            </div>
          </div>

          {/* local areas */}
          <div className="space-y-3">
            <h4 className="font-poppins font-bold text-xs text-dark-blue uppercase tracking-wider">Areas Served</h4>
            <div className="flex flex-wrap gap-2">
              {coverageAreas.map((area, idx) => (
                <span key={idx} className="bg-gray-50 text-dark-blue/80 text-[10px] font-semibold px-3 py-1 rounded-full border border-gray-100">
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-xs premium-shadow">
          <h3 className="font-poppins font-bold text-base text-dark-blue mb-6 pb-2 border-b border-gray-100">
            Send us a Message
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Full Name*</label>
                <input
                  type="text"
                  required
                  placeholder="Enter name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Email Address*</label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Phone Number*</label>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  placeholder="10-digit phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g,''))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Subject*</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Subscription package details"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Preferred Contact</label>
                <div className="flex gap-4 text-xs font-semibold">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="prefContact"
                      checked={prefContact === 'phone'}
                      onChange={() => setPrefContact('phone')}
                      className="text-primary-green focus:ring-primary-green animate-none"
                    />
                    <span>Phone Call</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="prefContact"
                      checked={prefContact === 'email'}
                      onChange={() => setPrefContact('email')}
                      className="text-primary-green focus:ring-primary-green animate-none"
                    />
                    <span>Email</span>
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Inquiry Urgency</label>
                <div className="flex gap-4 text-xs font-semibold">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="priority"
                      checked={priority === 'normal'}
                      onChange={() => setPriority('normal')}
                      className="text-primary-green focus:ring-primary-green animate-none"
                    />
                    <span>Normal</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="priority"
                      checked={priority === 'urgent'}
                      onChange={() => setPriority('urgent')}
                      className="text-primary-green focus:ring-primary-green animate-none"
                    />
                    <span className="text-red-500">Urgent</span>
                  </label>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Message Text*</label>
              <textarea
                rows={4}
                required
                placeholder="Write your comments or questions..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
              />
            </div>

            {error && (
              <p className="text-xs text-red-500 font-semibold">{error}</p>
            )}

            {success && (
              <p className="text-xs text-green-600 font-semibold bg-green-50 p-3 rounded-lg border border-green-200 flex items-center gap-1.5 animate-fade-in">
                <CheckCircle className="w-4.5 h-4.5 shrink-0" />
                <span>Message Sent Successfully! We will reply inside 1-2 hours.</span>
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary-green hover:bg-primary-green/90 text-white font-bold py-3 rounded-full shadow-md transition-all text-xs uppercase tracking-wider cursor-pointer disabled:opacity-50 flex items-center justify-center gap-1.5"
            >
              <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
