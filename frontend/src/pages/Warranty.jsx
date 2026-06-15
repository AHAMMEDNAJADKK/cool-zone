import { useState } from 'react';
import { Check, ShieldCheck, FileText, ArrowRight } from 'lucide-react';

export default function Warranty() {
  // Claims form state
  const [appointmentId, setAppointmentId] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [claimReason, setClaimReason] = useState('');
  const [description, setDescription] = useState('');
  const [warrantyType, setWarrantyType] = useState('90days');
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleClaimSubmit = async (e) => {
    e.preventDefault();
    if (!appointmentId || !customerName || !claimReason || !description) {
      setErrorMsg('All fields are required');
      setStatusMsg('');
      return;
    }
    setErrorMsg('');
    setStatusMsg('');
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/warranty', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appointmentId,
          customerName,
          claimReason,
          description,
          warrantyType
        })
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Failed to submit claim');
      } else {
        setStatusMsg(`Claim Filed Successfully! Claim Reference: ${data.claimNumber}. Our technician will contact you in under 4 hours.`);
        // Reset form
        setAppointmentId('');
        setCustomerName('');
        setClaimReason('');
        setDescription('');
      }
    } catch (err) {
      setErrorMsg('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownloadCertificate = () => {
    const cardContent = `=========================================
COOL ZONE WARRANTY CERTIFICATE
Malappuram District, Kerala, India
=========================================
Issued To: ${customerName || 'Valued Customer'}
Warranty Status: Active
Policy Plan: ${warrantyType === '30days' ? 'Basic (30 Days Parts)' : warrantyType === '90days' ? 'Standard (90 Days Parts & Labor)' : 'Premium (6 Months Guarantee)'}
Support Hotline: +91 8139091615
=========================================
Thank you for choosing Cool Zone!`;

    const blob = new Blob([cardContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `coolzone-warranty-certificate.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="py-16 bg-white">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 text-center mb-20 space-y-3">
        <span className="text-[10px] font-bold text-primary-green uppercase tracking-widest block font-inter">Home &gt; Warranty</span>
        <h1 className="font-poppins font-extrabold text-3xl sm:text-4xl text-dark-blue tracking-tight">
          Warranty Protection Plans
        </h1>
        <div className="h-1 w-20 bg-primary-green mx-auto rounded-full"></div>
        <p className="text-sm text-dark-blue/60 max-w-xl mx-auto leading-relaxed font-light">
          Reliable coverage policies built on quality repairs and genuine manufacturer components.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Warranty tiers & Guidelines */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <h2 className="font-poppins font-bold text-xl sm:text-2xl text-dark-blue flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-primary-green" />
              <span>Coverage Guidelines</span>
            </h2>
            <p className="text-xs sm:text-sm text-dark-blue/70 leading-relaxed font-light">
              We stand behind the quality of our repairs. If a replaced component fails due to manufacturing defects during your coverage period, we will swap it for free.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="border border-gray-100 rounded-xl p-5 bg-gray-50/50">
              <h3 className="font-poppins font-bold text-xs text-dark-blue mb-2 uppercase tracking-wider">Basic (30 Days)</h3>
              <ul className="space-y-1.5 text-[11px] text-dark-blue/75 font-semibold">
                <li className="flex items-center gap-1"><Check className="w-3.5 h-3.5 text-primary-green" /> Replaced parts cost</li>
                <li className="flex items-center gap-1 text-red-500 font-bold">✗ Service labor fee</li>
              </ul>
            </div>
            <div className="border-2 border-primary-green rounded-xl p-5 bg-white relative">
              <span className="absolute -top-3 left-4 bg-primary-green text-white font-bold text-[9px] px-2 py-0.5 rounded">Standard</span>
              <h3 className="font-poppins font-bold text-xs text-dark-blue mb-2 uppercase tracking-wider">Standard (90 Days)</h3>
              <ul className="space-y-1.5 text-[11px] text-dark-blue/75 font-semibold">
                <li className="flex items-center gap-1"><Check className="w-3.5 h-3.5 text-primary-green" /> Replaced parts cost</li>
                <li className="flex items-center gap-1"><Check className="w-3.5 h-3.5 text-primary-green" /> Re-repair labor free</li>
                <li className="flex items-center gap-1"><Check className="w-3.5 h-3.5 text-primary-green" /> 1 follow-up call</li>
              </ul>
            </div>
            <div className="border border-gray-100 rounded-xl p-5 bg-gray-50/50">
              <h3 className="font-poppins font-bold text-xs text-dark-blue mb-2 uppercase tracking-wider">Premium (6 Months)</h3>
              <ul className="space-y-1.5 text-[11px] text-dark-blue/75 font-semibold">
                <li className="flex items-center gap-1"><Check className="w-3.5 h-3.5 text-primary-green" /> Full replacement</li>
                <li className="flex items-center gap-1"><Check className="w-3.5 h-3.5 text-primary-green" /> 24/7 priority call</li>
                <li className="flex items-center gap-1"><Check className="w-3.5 h-3.5 text-primary-green" /> Annual checkups</li>
              </ul>
            </div>
          </div>

          <div className="bg-red-50/30 p-6 rounded-xl border border-red-100/50 space-y-3">
            <h4 className="font-poppins font-bold text-sm text-red-600">Warranty Exclusions</h4>
            <ul className="space-y-2 text-xs text-dark-blue/75 font-light">
              <li>• Damage due to severe power surges or electrical fluctuations.</li>
              <li>• Physical accidents, user handling errors, or accidental spills.</li>
              <li>• Interference or unauthorized repair attempts by third-party technicians.</li>
              <li>• Normal wear and tear of appliance exterior cabinet or plastics.</li>
            </ul>
          </div>
        </div>

        {/* Claim Submission Form */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-xs premium-shadow">
          <h3 className="font-poppins font-bold text-base text-dark-blue mb-6 pb-2 border-b border-gray-100 flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary-green" />
            <span>File a Warranty Claim</span>
          </h3>

          <form onSubmit={handleClaimSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Appointment Confirmation ID*</label>
              <input
                type="text"
                placeholder="e.g. CZ-20260615-321"
                value={appointmentId}
                onChange={(e) => setAppointmentId(e.target.value.toUpperCase())}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Registered Customer Name*</label>
              <input
                type="text"
                placeholder="Name entered during booking"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Warranty Plan*</label>
              <select
                value={warrantyType}
                onChange={(e) => setWarrantyType(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green bg-white"
              >
                <option value="30days">Basic Warranty (30 Days)</option>
                <option value="90days">Standard Warranty (90 Days)</option>
                <option value="6months">Premium Warranty (6 Months)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Claim Reason / Faulty Part*</label>
              <input
                type="text"
                placeholder="e.g. Compressor noise, cooling coil failure"
                value={claimReason}
                onChange={(e) => setClaimReason(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Problem Description*</label>
              <textarea
                rows={3}
                placeholder="Please describe what is happening in detail..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green"
              />
            </div>

            {errorMsg && (
              <p className="text-xs text-red-500 font-semibold">{errorMsg}</p>
            )}

            {statusMsg && (
              <div className="space-y-3">
                <p className="text-xs text-green-600 font-semibold bg-green-50 p-3 rounded-lg border border-green-200">
                  {statusMsg}
                </p>
                <button
                  type="button"
                  onClick={handleDownloadCertificate}
                  className="w-full bg-dark-blue hover:bg-dark-blue/90 text-white font-bold py-2.5 rounded-full text-xs flex items-center justify-center gap-1.5 cursor-pointer uppercase tracking-wider"
                >
                  <FileText className="w-4 h-4" />
                  <span>Download Warranty Card</span>
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary-green hover:bg-primary-green/90 text-white font-bold py-3 rounded-full shadow-md transition-all disabled:opacity-50 flex items-center justify-center gap-1.5 cursor-pointer text-xs uppercase tracking-wide"
            >
              <span>{isSubmitting ? 'Filing Claim...' : 'Register Claim'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
