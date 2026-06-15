import { useState, useEffect } from 'react';
import { Star, FileText, CheckCircle } from 'lucide-react';

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [activeTab, setActiveTab] = useState('all'); // all, website, google, facebook

  // Form State
  const [name, setName] = useState('');
  const [service, setService] = useState('AC Repair & Maintenance');
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = () => {
    fetch('/api/reviews')
      .then(res => res.json())
      .then(data => setReviews(data))
      .catch(e => console.error(e));
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!name || !title || !comment) {
      setError('Please fill in all required fields');
      return;
    }
    setError('');
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: name,
          serviceType: service,
          serviceRating: rating,
          reviewTitle: title,
          reviewText: comment
        })
      });

      if (res.ok) {
        setSuccess(true);
        setName('');
        setTitle('');
        setComment('');
        setRating(5);
        setTimeout(() => setSuccess(false), 5000);
      } else {
        const errData = await res.json();
        setError(errData.error || 'Failed to submit review');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredReviews = activeTab === 'all' 
    ? reviews 
    : reviews.filter(r => r.source === activeTab);

  return (
    <div className="py-16 bg-white">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 text-center mb-20 space-y-3">
        <span className="text-[10px] font-bold text-primary-green uppercase tracking-widest block font-inter">Home &gt; Reviews</span>
        <h1 className="font-poppins font-extrabold text-3xl sm:text-4xl text-dark-blue tracking-tight">
          Client Feedback & Reviews
        </h1>
        <div className="h-1 w-20 bg-primary-green mx-auto rounded-full"></div>
        <p className="text-sm text-dark-blue/60 max-w-xl mx-auto leading-relaxed font-light">
          Real reviews and verification cards from homeowners across Malappuram.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Reviews Listing */}
        <div className="lg:col-span-7 space-y-6">
          {/* Metrics summary banner */}
          <div className="bg-gray-50/50 border border-gray-100 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-around gap-6 text-center sm:text-left">
            <div>
              <span className="font-poppins font-extrabold text-5xl text-dark-blue block mb-1">4.8</span>
              <div className="flex items-center justify-center sm:justify-start gap-0.5 text-yellow-500 mb-1">
                {[1,2,3,4,5].map(n => <Star key={n} className="w-5 h-5 fill-current" />)}
              </div>
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wide">Average Rating (560+ Reviews)</span>
            </div>

            <div className="border-t sm:border-t-0 sm:border-l border-gray-200 pt-6 sm:pt-0 sm:pl-8 space-y-2 text-xs font-semibold text-dark-blue/70 w-full sm:w-auto">
              <div className="flex items-center gap-2">
                <span>Google Maps</span>
                <span className="text-yellow-500">★★★★★</span>
                <span className="text-gray-400">4.9/5</span>
              </div>
              <div className="flex items-center gap-2">
                <span>Facebook Pages</span>
                <span className="text-yellow-500">★★★★☆</span>
                <span className="text-gray-400">4.7/5</span>
              </div>
              <div className="flex items-center gap-2">
                <span>Direct Website</span>
                <span className="text-yellow-500">★★★★★</span>
                <span className="text-gray-400">4.8/5</span>
              </div>
            </div>
          </div>

          {/* Source Filter Tabs */}
          <div className="flex border-b border-gray-100 text-xs sm:text-sm font-semibold">
            {[
              { id: 'all', label: 'All Reviews' },
              { id: 'website', label: 'Website Verified' },
              { id: 'google', label: 'Google Reviews' },
              { id: 'facebook', label: 'Facebook' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-3.5 px-4 border-b-2 transition-all cursor-pointer ${
                  activeTab === tab.id 
                    ? 'border-primary-green text-primary-green' 
                    : 'border-transparent text-dark-blue/60 hover:text-primary-green'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* List */}
          <div className="space-y-4">
            {filteredReviews.length === 0 ? (
              <div className="text-center py-12 text-gray-400 font-semibold text-xs">
                No reviews found for this channel.
              </div>
            ) : (
              filteredReviews.map((rev) => (
                <div key={rev._id || rev.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col justify-between hover:border-primary-green/50 transition-all duration-300">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm text-dark-blue">{rev.customerName}</span>
                      <span className="text-[10px] bg-light-green/20 text-primary-green px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                        {rev.source}
                      </span>
                    </div>
                    <div className="flex text-yellow-500 gap-0.5">
                      {Array.from({ length: rev.serviceRating || 5 }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <p className="font-poppins font-bold text-sm text-dark-blue leading-snug">{rev.reviewTitle}</p>
                    <p className="text-xs text-dark-blue/70 italic leading-relaxed">"{rev.reviewText}"</p>
                  </div>
                  <div className="border-t border-gray-100 pt-4 mt-6 flex items-center justify-between text-[10px] font-semibold text-gray-400">
                    <span>Appliance: {rev.serviceType}</span>
                    <span className="text-green-500 uppercase tracking-wide flex items-center gap-0.5">
                      ✓ Verified
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Review Submission Form */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-xs premium-shadow">
          <h3 className="font-poppins font-bold text-base text-dark-blue mb-6 pb-2 border-b border-gray-100 flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary-green" />
            <span>Write a Review</span>
          </h3>

          <form onSubmit={handleReviewSubmit} className="space-y-4">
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
              <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Service Performed*</label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
              >
                <option value="AC Repair & Maintenance">AC Repair & Maintenance</option>
                <option value="AC Installation">AC Installation</option>
                <option value="Refrigerator Repair">Refrigerator Repair</option>
                <option value="Washing Machine Repair">Washing Machine Repair</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Service Rating*</label>
              <div className="flex items-center gap-1.5 pt-1">
                {[1,2,3,4,5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setRating(n)}
                    className="p-1 hover:scale-110 transition-transform cursor-pointer"
                  >
                    <Star className={`w-6 h-6 ${n <= rating ? 'fill-yellow-500 text-yellow-500' : 'text-gray-300'}`} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Review Headline*</label>
              <input
                type="text"
                required
                placeholder="Summarize your experience"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-dark-blue/70 mb-1.5">Detailed Review*</label>
              <textarea
                rows={4}
                required
                placeholder="How was the technician? Did it resolve the issue?"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
              />
            </div>

            {error && (
              <p className="text-xs text-red-500 font-semibold">{error}</p>
            )}

            {success && (
              <p className="text-xs text-green-600 font-semibold bg-green-50 p-3 rounded-lg border border-green-200 flex items-center gap-1.5">
                <CheckCircle className="w-4.5 h-4.5 shrink-0" />
                <span>Review submitted! It will appear after admin approval.</span>
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary-green hover:bg-primary-green/90 text-white font-bold py-3 rounded-full shadow-md transition-all text-xs uppercase tracking-wider cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
