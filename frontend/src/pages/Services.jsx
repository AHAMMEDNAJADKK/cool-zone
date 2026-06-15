import { useState } from 'react';
import { useStore } from '../store/store';
import { Check, Phone, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';

export default function Services() {
  const navigateTo = useStore((state) => state.navigateTo);
  const updateBookingCache = useStore((state) => state.updateBookingCache);

  // Accordion state
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleBookService = (service) => {
    updateBookingCache({ serviceType: service });
    navigateTo('/book');
  };

  const faqItems = [
    {
      q: "How often should I service my air conditioner in Kerala?",
      a: "Due to high humidity and dust levels in Kerala, we recommend a basic cleaning wash every 3 months and a comprehensive deep servicing once a year (typically just before the summer season starts)."
    },
    {
      q: "My refrigerator is making a buzzing sound. Is it dangerous?",
      a: "A buzzing sound usually indicates that the compressor is working hard or the evaporator fan is rubbing against ice buildup. While not dangerous, it can lead to compressor failure if ignored. We advise scheduling a technician inspection."
    },
    {
      q: "Why is water remaining in my washing machine drum after a wash?",
      a: "This is usually caused by a clogged drain pump filter, a bent drain hose, or a failing drain pump motor. You can check the pump filter at the bottom front of your machine, or call our team for quick assistance."
    },
    {
      q: "Do you use genuine spare parts for replacement?",
      a: "Yes! Cool Zone only uses 100% original manufacturer-approved spare parts. All replaced components come with our official warranty (30 days to 6 months depending on the part)."
    }
  ];

  return (
    <div className="py-16 bg-white">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-6 text-center mb-20 space-y-3">
        <span className="text-[10px] font-bold text-primary-green uppercase tracking-widest block">Home &gt; Services</span>
        <h1 className="font-poppins font-extrabold text-3xl sm:text-4xl text-dark-blue tracking-tight">
          Professional Appliance Services
        </h1>
        <div className="h-1 w-20 bg-primary-green mx-auto rounded-full"></div>
        <p className="text-sm text-dark-blue/60 max-w-xl mx-auto leading-relaxed font-light">
          Reliable repairs, diagnostics, and maintenance for major home appliances in Malappuram district. Certified experts and same-day home visits.
        </p>
      </div>

      {/* Services Breakdown */}
      <div className="max-w-7xl mx-auto px-6 space-y-28">
        {/* AC Repair */}
        <section id="ac" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-b border-gray-100 pb-20">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-poppins font-bold text-2xl sm:text-3xl text-dark-blue border-l-4 border-primary-green pl-4">
              Air Conditioning Repair & Maintenance
            </h2>
            <p className="text-sm text-dark-blue/75 leading-relaxed font-light">
              Our AC technicians are equipped with modern HVAC tools to troubleshoot cooling dropouts, compressor failures, gas leakage, and noise problems. We handle all major brands (Voltas, Daikin, LG, Samsung, Blue Star, Lloyd, etc.) for Split and Window units.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "AC Compressor Repair & Swaps",
                "Copper Pipeline Gas Leak Fix & Refills",
                "Deep Foam Cleanup & Wet Wash",
                "Indoors/Outdoors Fan Motor Repair",
                "Thermostat & PCB Panel Repair",
                "New AC Units Installation & Demounting"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-dark-blue/80">
                  <Check className="w-4 h-4 text-primary-green shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Pricing Table */}
            <div className="bg-gray-50/50 rounded-2xl p-6 border border-gray-100 shadow-xs">
              <h4 className="font-poppins font-bold text-xs text-dark-blue mb-4 uppercase tracking-wider">Estimated Rates (AC Services)</h4>
              <div className="overflow-x-auto text-xs text-dark-blue/70">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-200 font-bold text-dark-blue/50">
                      <th className="pb-2">Service Component</th>
                      <th className="pb-2">Avg Duration</th>
                      <th className="pb-2 text-right">Cost Range</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr>
                      <td className="py-2.5">AC Basic Inspection & Cleaning</td>
                      <td className="py-2.5">1 - 2 Hours</td>
                      <td className="py-2.5 text-right font-semibold text-dark-blue">₹499 - ₹799</td>
                    </tr>
                    <tr>
                      <td className="py-2.5">Full Gas Leak Charging (R32/R410)</td>
                      <td className="py-2.5">2 - 3 Hours</td>
                      <td className="py-2.5 text-right font-semibold text-dark-blue">₹1500 - ₹2500</td>
                    </tr>
                    <tr>
                      <td className="py-2.5">PCB Motherboard Repair</td>
                      <td className="py-2.5">2 - 4 Hours</td>
                      <td className="py-2.5 text-right font-semibold text-dark-blue">₹1200 - ₹2200</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <button 
                onClick={() => handleBookService('AC Repair & Maintenance')}
                className="bg-primary-green hover:bg-primary-green/90 text-white font-bold px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer text-[11px] uppercase tracking-wider"
              >
                Book AC Service
              </button>
              <a href="tel:+918139091615" className="border border-primary-green text-primary-green hover:bg-primary-green/5 text-white font-bold px-6 py-3 rounded-full transition-all text-[11px] uppercase tracking-wider flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" />
                <span>Call Hotline</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-100 space-y-6">
            <h3 className="font-poppins font-bold text-base text-dark-blue">Our Repair Process</h3>
            <div className="space-y-5 text-xs">
              <div className="flex gap-3">
                <span className="w-5 h-5 rounded-full bg-primary-green/10 text-primary-green font-bold flex items-center justify-center shrink-0">1</span>
                <div>
                  <h5 className="font-bold text-dark-blue mb-0.5">Request Submission</h5>
                  <p className="text-dark-blue/60 font-light">Book online or call our coordinator. Select your timing.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="w-5 h-5 rounded-full bg-primary-green/10 text-primary-green font-bold flex items-center justify-center shrink-0">2</span>
                <div>
                  <h5 className="font-bold text-dark-blue mb-0.5">Technician Diagnostics</h5>
                  <p className="text-dark-blue/60 font-light">A certified professional arrives, inspects, and quotes the price.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="w-5 h-5 rounded-full bg-primary-green/10 text-primary-green font-bold flex items-center justify-center shrink-0">3</span>
                <div>
                  <h5 className="font-bold text-dark-blue mb-0.5">Service Execution</h5>
                  <p className="text-dark-blue/60 font-light">Repairs completed on-site with genuine spare parts.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="w-5 h-5 rounded-full bg-primary-green/10 text-primary-green font-bold flex items-center justify-center shrink-0">4</span>
                <div>
                  <h5 className="font-bold text-dark-blue mb-0.5">Post-Test & Warranty</h5>
                  <p className="text-dark-blue/60 font-light">Verification of cooling, quick billing, and digital warranty activation.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Refrigerator Repair */}
        <section id="fridge" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-b border-gray-100 pb-20">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-poppins font-bold text-2xl sm:text-3xl text-dark-blue border-l-4 border-primary-green pl-4">
              Refrigerator Diagnostic & Repair
            </h2>
            <p className="text-sm text-dark-blue/75 leading-relaxed font-light">
              If your double-door or single-door refrigerator is not cooling, dripping water, or showing thermostat failures, our specialized cooling engineers will restore cooling efficiency. We repair major brands including LG, Samsung, Whirlpool, Godrej, Bosch, and Haier.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "Compressor Repair & Starter Relay Swaps",
                "Defrost Timer & Thermal Sensor Replacements",
                "Evaporator Fan Motor Repair",
                "Gas Leak Detection & Recharging",
                "Internal Thermostat Calibrations",
                "Magnetic Door Seal Gasket Replacement"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-dark-blue/80">
                  <Check className="w-4 h-4 text-primary-green shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Pricing Table */}
            <div className="bg-gray-50/50 rounded-2xl p-6 border border-gray-100 shadow-xs">
              <h4 className="font-poppins font-bold text-xs text-dark-blue mb-4 uppercase tracking-wider">Estimated Rates (Refrigerator Services)</h4>
              <div className="overflow-x-auto text-xs text-dark-blue/70">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-200 font-bold text-dark-blue/50">
                      <th className="pb-2">Service Component</th>
                      <th className="pb-2">Avg Duration</th>
                      <th className="pb-2 text-right">Cost Range</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr>
                      <td className="py-2.5">Fridge Diagnosis Visit</td>
                      <td className="py-2.5">1 Hour</td>
                      <td className="py-2.5 text-right font-semibold text-dark-blue">₹350 - ₹499</td>
                    </tr>
                    <tr>
                      <td className="py-2.5">Evaporator Coil Fan Replacement</td>
                      <td className="py-2.5">1 - 2 Hours</td>
                      <td className="py-2.5 text-right font-semibold text-dark-blue">₹650 - ₹1200</td>
                    </tr>
                    <tr>
                      <td className="py-2.5">New Compressor Installation</td>
                      <td className="py-2.5">3 - 4 Hours</td>
                      <td className="py-2.5 text-right font-semibold text-dark-blue">₹2500 - ₹4500</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <button 
                onClick={() => handleBookService('Refrigerator Repair')}
                className="bg-primary-green hover:bg-primary-green/90 text-white font-bold px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer text-[11px] uppercase tracking-wider"
              >
                Book Refrigerator Service
              </button>
              <a href="tel:+918139091615" className="border border-primary-green text-primary-green hover:bg-primary-green/5 text-white font-bold px-6 py-3 rounded-full transition-all text-[11px] uppercase tracking-wider flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" />
                <span>Call Hotline</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-100 space-y-6">
            <h3 className="font-poppins font-bold text-base text-dark-blue">Common Problems</h3>
            <div className="space-y-4 text-xs font-semibold text-dark-blue/80">
              <div className="p-4 bg-white rounded-xl border border-gray-100">
                <p className="text-red-500 mb-0.5">🚨 Fridge Compartment is Warm</p>
                <p className="text-gray-500 font-light text-[11px]">Possible failed evaporator fan motor or blocked air vents.</p>
              </div>
              <div className="p-4 bg-white rounded-xl border border-gray-100">
                <p className="text-red-500 mb-0.5">🚨 Water Leaking on the Floor</p>
                <p className="text-gray-500 font-light text-[11px]">Clogged defrost drain line or failing water inlet valve.</p>
              </div>
              <div className="p-4 bg-white rounded-xl border border-gray-100">
                <p className="text-red-500 mb-0.5">🚨 Continuous Loud Running Noises</p>
                <p className="text-gray-500 font-light text-[11px]">Condenser coils require clean-up forcing the compressor to overheat.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Washing Machine */}
        <section id="washer" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-20">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-poppins font-bold text-2xl sm:text-3xl text-dark-blue border-l-4 border-primary-green pl-4">
              Washing Machine Repair & Overhaul
            </h2>
            <p className="text-sm text-dark-blue/75 leading-relaxed font-light">
              If your top-load or front-load washing machine is vibrating heavily, showing drainage blockages, or failed to start, our experienced home-appliance specialists will resolve it. We repair all brands including IFB, Bosch, LG, Samsung, Whirlpool, and Godrej.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "Drive Belt, Pulley & Bearing Replacements",
                "Evaporator Suspension Springs & Shockers",
                "Drain Pump Motor & Inlet Valves Unclogging",
                "Digital PCB Panel / Motherboard Servicing",
                "Washing Machine Tub Decalcification Cleanup",
                "Door Latch & Rubber Boot Seal Swap"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-dark-blue/80">
                  <Check className="w-4 h-4 text-primary-green shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Pricing Table */}
            <div className="bg-gray-50/50 rounded-2xl p-6 border border-gray-100 shadow-xs">
              <h4 className="font-poppins font-bold text-xs text-dark-blue mb-4 uppercase tracking-wider">Estimated Rates (Washing Machine Services)</h4>
              <div className="overflow-x-auto text-xs text-dark-blue/70">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-200 font-bold text-dark-blue/50">
                      <th className="pb-2">Service Component</th>
                      <th className="pb-2">Avg Duration</th>
                      <th className="pb-2 text-right">Cost Range</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr>
                      <td className="py-2.5">Diagnosis Call & Drum Descaling</td>
                      <td className="py-2.5">1 - 2 Hours</td>
                      <td className="py-2.5 text-right font-semibold text-dark-blue">₹499 - ₹799</td>
                    </tr>
                    <tr>
                      <td className="py-2.5">Drain Pump / Inlet Valve Replacement</td>
                      <td className="py-2.5">1 - 2 Hours</td>
                      <td className="py-2.5 text-right font-semibold text-dark-blue">₹750 - ₹1300</td>
                    </tr>
                    <tr>
                      <td className="py-2.5">Main Drive Motor / Drum Tub Swap</td>
                      <td className="py-2.5">2 - 4 Hours</td>
                      <td className="py-2.5 text-right font-semibold text-dark-blue">₹1500 - ₹3500</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <button 
                onClick={() => handleBookService('Washing Machine Repair')}
                className="bg-primary-green hover:bg-primary-green/90 text-white font-bold px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer text-[11px] uppercase tracking-wider"
              >
                Book Washer Service
              </button>
              <a href="tel:+918139091615" className="border border-primary-green text-primary-green hover:bg-primary-green/5 text-white font-bold px-6 py-3 rounded-full transition-all text-[11px] uppercase tracking-wider flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" />
                <span>Call Hotline</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-100 space-y-6">
            <h3 className="font-poppins font-bold text-base text-dark-blue">Premium Standards</h3>
            <ul className="space-y-4 text-xs font-semibold text-dark-blue/70 font-light">
              <li className="flex items-center gap-2">✓ Certified washing machine field engineers</li>
              <li className="flex items-center gap-2">✓ Replaced components carry official manufacturer warranty</li>
              <li className="flex items-center gap-2">✓ Professional drum descaling solutions</li>
              <li className="flex items-center gap-2">✓ Fixed diagnostic call rates (deducted from final repair bills)</li>
            </ul>
          </div>
        </section>
      </div>

      {/* Accordion FAQs Section */}
      <section className="bg-gray-50/50 py-20 px-6 mt-12 border-t border-gray-100">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h2 className="font-poppins font-extrabold text-2xl text-dark-blue">Frequently Asked Questions</h2>
            <div className="h-1 w-12 bg-primary-green mx-auto rounded-full"></div>
          </div>

          <div className="space-y-4">
            {faqItems.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-xs">
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full px-6 py-4.5 flex justify-between items-center text-left font-semibold text-sm text-dark-blue hover:text-primary-green transition-colors cursor-pointer"
                  >
                    <span>{item.q}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 border-t border-gray-50 pt-3.5 text-xs text-dark-blue/70 leading-relaxed font-light bg-gray-50/20">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
