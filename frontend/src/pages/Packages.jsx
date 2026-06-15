import { useStore } from '../store/store';
import { Check, X, Phone, MessageCircle } from 'lucide-react';

export default function Packages() {
  const navigateTo = useStore((state) => state.navigateTo);

  const handleChoose = () => {
    navigateTo('/book');
  };

  const rows = [
    { name: "Monthly Subscription Cost", basic: "₹0 (Fixed per visit)", standard: "₹799 / Month", premium: "₹1299 / Month", highlight: true },
    { name: "Service Response Time", basic: "4 - 6 Hours", standard: "2 - 4 Hours", premium: "1 - 2 Hours (24/7)", highlight: false },
    { name: "Service Visit Charges", basic: "₹499 Call-out Fee", standard: "Free (Unlimited)", premium: "Free (Unlimited)", highlight: false },
    { name: "Replaced Parts Warranty", basic: "30 Days", standard: "90 Days", premium: "180 Days", highlight: false },
    { name: "Labor Charge Coverage", basic: "Not Included", standard: "Included (Free)", premium: "Included (Free)", highlight: false },
    { name: "Annual Maintenance Call", basic: "No", standard: "1 Free Visit / Year", premium: "2 Free Visits / Year", highlight: false },
    { name: "Spare Parts Discount", basic: "0%", standard: "10% Off", premium: "20% Off", highlight: false },
    { name: "24/7 Emergency Dispatch", basic: "No", standard: "No", premium: "Yes (Priority)", highlight: false },
    { name: "Replacement Guarantee", basic: "No", standard: "No", premium: "Yes (Full)", highlight: false },
  ];

  return (
    <div className="py-16 bg-white">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 text-center mb-20 space-y-3">
        <span className="text-[10px] font-bold text-primary-green uppercase tracking-widest block font-inter">Home &gt; Packages</span>
        <h1 className="font-poppins font-extrabold text-3xl sm:text-4xl text-dark-blue tracking-tight">
          Maintenance Packages
        </h1>
        <div className="h-1 w-20 bg-primary-green mx-auto rounded-full"></div>
        <p className="text-sm text-dark-blue/60 max-w-xl mx-auto leading-relaxed font-light">
          Compare our service parameters and select the optimal protection plan for your home.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Comparison Table */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-xs mb-16 max-w-5xl mx-auto">
          <div className="overflow-x-auto text-xs sm:text-sm text-dark-blue">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-dark-blue font-bold text-center">
                  <th className="p-4 sm:p-5 text-left font-poppins">Feature Parameters</th>
                  <th className="p-4 sm:p-5 font-poppins">Basic Package</th>
                  <th className="p-4 sm:p-5 font-poppins text-primary-green bg-light-green/5">Standard Package</th>
                  <th className="p-4 sm:p-5 font-poppins">Premium Package</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {rows.map((row, idx) => (
                  <tr key={idx} className={`text-center ${row.highlight ? 'bg-gray-50/50 font-bold' : ''}`}>
                     <td className="p-4 text-left font-semibold text-dark-blue/80">{row.name}</td>
                     <td className="p-4 text-dark-blue/60 font-light">{row.basic}</td>
                     <td className="p-4 text-primary-green font-bold bg-light-green/5">{row.standard}</td>
                     <td className="p-4 text-dark-blue/60 font-light">{row.premium}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="text-center bg-gray-50/20">
                  <td className="p-5"></td>
                  <td className="p-5">
                    <button onClick={handleChoose} className="border border-primary-green text-primary-green hover:bg-primary-green hover:text-white font-bold py-2 px-5 rounded-full text-xs transition-colors cursor-pointer uppercase tracking-wider">
                      Basic Plan
                    </button>
                  </td>
                  <td className="p-5 bg-light-green/5">
                    <button onClick={handleChoose} className="bg-primary-green hover:bg-primary-green/90 text-white font-bold py-2.5 px-6 rounded-full text-xs shadow-md transition-all cursor-pointer uppercase tracking-wider">
                      Standard Plan
                    </button>
                  </td>
                  <td className="p-5">
                    <button onClick={handleChoose} className="border border-primary-green text-primary-green hover:bg-primary-green hover:text-white font-bold py-2 px-5 rounded-full text-xs transition-colors cursor-pointer uppercase tracking-wider">
                      Premium Plan
                    </button>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Detailed Package Description Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 max-w-5xl mx-auto">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs space-y-4">
            <h3 className="font-poppins font-bold text-base text-dark-blue">Basic Plan Details</h3>
            <p className="text-xs text-dark-blue/60 leading-relaxed font-light">
              Ideal for customers seeking occasional one-time doorstep diagnostics. Pay only for what you require, when you require it. Includes a 30-day parts replacement warranty.
            </p>
            <ul className="space-y-2 text-xs font-semibold text-dark-blue/70">
              <li className="flex items-center gap-1.5"><Check className="w-4 h-4 text-primary-green" /> Single appliances diagnostics</li>
              <li className="flex items-center gap-1.5"><Check className="w-4 h-4 text-primary-green" /> 30-day parts protection</li>
              <li className="flex items-center gap-1.5 text-gray-400 font-light"><X className="w-4 h-4 text-gray-300" /> Free labor costs</li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-2xl border-2 border-primary-green shadow-sm space-y-4 relative">
            <span className="absolute -top-3 left-6 bg-primary-green text-white font-bold text-[9px] px-3 py-1 rounded-full uppercase tracking-wider">Most Selected</span>
            <h3 className="font-poppins font-bold text-base text-dark-blue">Standard Plan Details</h3>
            <p className="text-xs text-dark-blue/60 leading-relaxed font-light">
              Our standard subscription package is best for typical households. Covers unlimited visits and zero service labor charges. Includes a free annual maintenance checkup.
            </p>
            <ul className="space-y-2 text-xs font-semibold text-dark-blue/70">
              <li className="flex items-center gap-1.5"><Check className="w-4 h-4 text-primary-green" /> Unlimited diagnostic callouts</li>
              <li className="flex items-center gap-1.5"><Check className="w-4 h-4 text-primary-green" /> 90-day parts & labor protection</li>
              <li className="flex items-center gap-1.5"><Check className="w-4 h-4 text-primary-green" /> 10% discount on spares</li>
              <li className="flex items-center gap-1.5"><Check className="w-4 h-4 text-primary-green" /> 1 free annual maintenance</li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs space-y-4">
            <h3 className="font-poppins font-bold text-base text-dark-blue">Premium Plan Details</h3>
            <p className="text-xs text-dark-blue/60 leading-relaxed font-light">
              VIP care providing absolute peace-of-mind. Covers all major kitchen & room appliances, 24/7 priority emergency response, full replacement guarantee, and 20% off all spares.
            </p>
            <ul className="space-y-2 text-xs font-semibold text-dark-blue/70">
              <li className="flex items-center gap-1.5"><Check className="w-4 h-4 text-primary-green" /> 1-2 hours emergency dispatch</li>
              <li className="flex items-center gap-1.5"><Check className="w-4 h-4 text-primary-green" /> 180-day replacement warranty</li>
              <li className="flex items-center gap-1.5"><Check className="w-4 h-4 text-primary-green" /> 20% discount on spares</li>
              <li className="flex items-center gap-1.5"><Check className="w-4 h-4 text-primary-green" /> Dedicated senior engineer</li>
            </ul>
          </div>
        </div>

        {/* Dynamic FAQ / CTA */}
        <div className="bg-gray-50 rounded-2xl p-8 max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 border border-gray-100 text-center sm:text-left">
          <div className="space-y-2">
            <h3 className="font-poppins font-bold text-lg text-dark-blue">Flexible Plan Options</h3>
            <p className="text-xs text-dark-blue/60 max-w-lg font-light leading-relaxed">
              You can upgrade, downgrade, or cancel subscription packages at any time without locking periods. Need custom business plans for hotels or office blocks in Malappuram?
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <a href="tel:+918139091615" className="bg-primary-green hover:bg-primary-green/90 text-white font-bold p-3 rounded-full shadow-md flex items-center justify-center cursor-pointer text-xs">
              <Phone className="w-4 h-4" />
            </a>
            <a href="https://wa.me/918139091615" target="_blank" rel="noopener noreferrer" className="bg-[#25D366] hover:bg-[#20ba56] text-white font-bold px-5 py-3 rounded-full shadow-md flex items-center gap-1.5 text-xs uppercase tracking-wider">
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
