import { useState, useEffect } from 'react';
import { useStore } from '../store/store';
import { translations } from '../store/translations';
import { CheckCircle, Phone, MessageCircle, Download, MapPin, Clock } from 'lucide-react';

export default function Confirmation() {
  const language = useStore((state) => state.language);
  const bookingCache = useStore((state) => state.bookingCache);
  const navigateTo = useStore((state) => state.navigateTo);
  const t = translations[language];

  // Timer countdown: 45 minutes
  const [timeLeft, setTimeLeft] = useState(2700); 

  useEffect(() => {
    if (timeLeft <= 0) return;
    const interval = setInterval(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleDownloadReceipt = () => {
    const receiptContent = `-----------------------------------------
COOL ZONE APPOINTMENT RECEIPT
-----------------------------------------
Confirmation #: ${bookingCache.confirmationNumber || 'CZ-MOCK-001'}
Customer Name: ${bookingCache.name || 'Customer'}
Service Category: ${bookingCache.serviceType || 'AC Servicing'}
Booked Date: ${bookingCache.appointmentDate || 'Today'}
Time Slot: ${bookingCache.timeSlot || 'Immediate'}
Service Location: ${bookingCache.address || 'Malappuram'}
Estimated Billing: Rs. ${bookingCache.estimatedCost || 499}
-----------------------------------------
Thank you for choosing Cool Zone!
WhatsApp Support: +91 8139091615`;

    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `coolzone-receipt-${bookingCache.confirmationNumber || 'CZ-MOCK-001'}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleTrackTech = () => {
    // Navigate to tracking page with ID
    navigateTo('/track');
  };

  const name = bookingCache.name || 'Valued Customer';
  const confNum = bookingCache.confirmationNumber || 'CZ-20260615-101';
  const service = bookingCache.serviceType || 'AC Repair';
  const date = bookingCache.appointmentDate || '2026-06-16';
  const time = bookingCache.timeSlot || '12 PM - 3 PM';
  const address = bookingCache.address || 'Malappuram';
  const phone = bookingCache.phone || '+91 8139091615';

  const waMessage = `Hi ${name}, your appointment at Cool Zone has been confirmed!

📅 Date: ${date}
🕐 Time: ${time}
🔧 Service: ${service}
📍 Location: ${address}

Confirmation #: ${confNum}

Your technician will contact you 30 minutes before arrival. Thank you for choosing Cool Zone!`;

  return (
    <div className="py-12 bg-white max-w-xl mx-auto px-4">
      {/* Success Banner */}
      <div className="text-center space-y-3 mb-10">
        <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto border-2 border-green-200">
          <CheckCircle className="w-10 h-10 text-green-500" />
        </div>
        <h1 className="font-poppins font-extrabold text-2xl sm:text-3xl text-dark-blue">
          Appointment Booked!
        </h1>
        <p className="text-xs text-green-600 font-semibold bg-green-50 p-2.5 rounded-lg border border-green-150 inline-block">
          ✓ Confirmation message sent to WhatsApp
        </p>
      </div>

      {/* Confirmation Details Card */}
      <div className="bg-white border border-light-gray rounded-2xl p-6 shadow-sm mb-6 space-y-4">
        <h3 className="font-poppins font-bold text-sm text-dark-blue uppercase tracking-wider border-b border-light-gray pb-2">
          Appointment Confirmation
        </h3>

        <div className="space-y-2.5 text-xs text-dark-blue/80">
          <div className="flex justify-between">
            <span className="text-gray-400">Confirmation ID:</span>
            <span className="font-bold">{confNum}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Service Category:</span>
            <span className="font-bold">{service}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Date:</span>
            <span className="font-bold">{date}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Time Slot:</span>
            <span className="font-bold">{time}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Billing Cost:</span>
            <span className="font-bold text-primary-green text-sm">₹{bookingCache.estimatedCost || 499}</span>
          </div>
          <div className="border-t border-gray-100 pt-2.5 flex items-start gap-1">
            <MapPin className="w-4 h-4 text-primary-green shrink-0 mt-0.5" />
            <span><strong>Address:</strong> {address}</span>
          </div>
        </div>
      </div>

      {/* Countdown Timer */}
      <div className="bg-[#2C3E50] text-white p-6 rounded-2xl mb-8 flex items-center justify-between gap-4 shadow">
        <div className="space-y-1">
          <h4 className="font-poppins font-bold text-xs text-light-green uppercase tracking-wider">Technician Assignment</h4>
          <p className="text-[10px] text-gray-300">Assigning nearest engineer in Malappuram...</p>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-xl font-bold bg-dark-blue/60 px-3 py-1.5 rounded-lg text-light-green shrink-0">
          <Clock className="w-5 h-5 animate-pulse" />
          <span>{formatTime(timeLeft)}</span>
        </div>
      </div>

      {/* WhatsApp Preview */}
      <div className="bg-gray-50 border border-light-gray rounded-2xl p-6 mb-8 space-y-3">
        <h4 className="font-poppins font-bold text-xs text-dark-blue uppercase tracking-wider flex items-center gap-1">
          <MessageCircle className="w-4 h-4 text-[#25D366]" />
          <span>WhatsApp Message Preview</span>
        </h4>
        <div className="bg-white border border-gray-150 p-4 rounded-xl text-xs text-dark-blue/80 italic font-mono whitespace-pre-line leading-relaxed">
          {waMessage}
        </div>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={handleDownloadReceipt}
          className="border-2 border-primary-green text-primary-green hover:bg-primary-green hover:text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-xs transition-colors"
        >
          <Download className="w-4 h-4" />
          <span>Download Receipt</span>
        </button>

        <button
          onClick={handleTrackTech}
          className="bg-primary-green hover:bg-primary-green/90 text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-md transition-colors"
        >
          <Clock className="w-4 h-4 animate-spin" />
          <span>Track Location</span>
        </button>
      </div>
    </div>
  );
}
