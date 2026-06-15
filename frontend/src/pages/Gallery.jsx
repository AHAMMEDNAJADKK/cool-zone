import { useState } from 'react';
import { useStore } from '../store/store';
import { translations } from '../store/translations';
import { X, ChevronLeft, ChevronRight, Wrench, Download, UploadCloud } from 'lucide-react';

export default function Gallery() {
  const language = useStore((state) => state.language);
  const navigateTo = useStore((state) => state.navigateTo);
  const t = translations[language];

  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  // Seed gallery items (Unsplash URLs representing professional AC / appliance repairs)
  const galleryItems = [
    { id: 1, type: 'ac', title: 'Split AC Installation', img: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&auto=format&fit=crop&q=80' },
    { id: 2, type: 'ac', title: 'Compressor Replacement', img: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?w=800&auto=format&fit=crop&q=80' },
    { id: 3, type: 'ac', title: 'Filter Deep Foam Clean', img: 'https://images.unsplash.com/photo-1621905252507-b354bc25edac?w=800&auto=format&fit=crop&q=80' },
    { id: 4, type: 'fridge', title: 'Thermostat Diagnostic', img: 'https://images.unsplash.com/photo-1571175432267-efb051b59f3b?w=800&auto=format&fit=crop&q=80' },
    { id: 5, type: 'fridge', title: 'Double Door Defrost Repair', img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80' },
    { id: 6, type: 'washer', title: 'Front Load Drum Assembly', img: 'https://images.unsplash.com/photo-1582730147233-ac8112440600?w=800&auto=format&fit=crop&q=80' },
    { id: 7, type: 'washer', title: 'Washer Pump Replacement', img: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=800&auto=format&fit=crop&q=80' },
    { id: 8, type: 'team', title: 'Cool Zone Office Workshop', img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80' }
  ];

  const filteredGallery = activeFilter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.type === activeFilter);

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const nextLightBox = () => setLightboxIndex((lightboxIndex + 1) % filteredGallery.length);
  const prevLightBox = () => setLightboxIndex((lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length);

  const handleUploadSubmit = (e) => {
    e.preventDefault();
    setUploadSuccess(true);
    setTimeout(() => setUploadSuccess(false), 4000);
  };

  return (
    <div className="py-12 bg-white">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 text-center mb-12 space-y-3">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest block font-inter">Home &gt; Gallery</span>
        <h1 className="font-poppins font-extrabold text-3xl sm:text-4xl text-dark-blue tracking-tight">
          {t.galleryTitle}
        </h1>
        <div className="h-1.5 w-24 bg-primary-green mx-auto rounded-full"></div>
        <p className="text-sm text-dark-blue/70 max-w-2xl mx-auto leading-relaxed">
          {t.gallerySubtitle}
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Gallery Area */}
        <div className="lg:col-span-8 space-y-6">
          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-6">
            {[
              { id: 'all', label: t.filterAll },
              { id: 'ac', label: t.filterAC },
              { id: 'fridge', label: t.filterFridge },
              { id: 'washer', label: t.filterWasher },
              { id: 'team', label: t.filterTeam }
            ].map(btn => (
              <button
                key={btn.id}
                onClick={() => setActiveFilter(btn.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold shadow-xs transition-colors cursor-pointer ${
                  activeFilter === btn.id 
                    ? 'bg-primary-green text-white' 
                    : 'bg-white border border-light-gray text-dark-blue hover:border-primary-green'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {filteredGallery.map((item, idx) => (
              <div 
                key={item.id} 
                onClick={() => openLightbox(idx)}
                className="group relative h-48 sm:h-56 rounded-2xl overflow-hidden shadow-xs cursor-pointer border border-light-gray hover:scale-102 hover:shadow-md transition-all duration-300"
              >
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-blue/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-xs text-white font-bold leading-tight font-poppins">{item.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar - Testimonial Upload */}
        <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-light-gray shadow-sm">
          <h3 className="font-poppins font-bold text-base text-dark-blue mb-4 pb-2 border-b border-light-gray">
            Share Your Experience
          </h3>
          <p className="text-xs text-dark-blue/70 mb-4 leading-relaxed">
            Did our technicians repair your appliance? Upload a photo of the working unit and get featured in our client gallery!
          </p>

          <form onSubmit={handleUploadSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-semibold text-dark-blue/70 mb-1">Your Name</label>
              <input
                type="text"
                required
                placeholder="Enter name"
                className="w-full border border-light-gray rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-dark-blue/70 mb-1">Upload Photo</label>
              <div className="border-2 border-dashed border-light-gray hover:border-primary-green rounded-xl p-6 flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors bg-gray-50/50">
                <UploadCloud className="w-8 h-8 text-primary-green" />
                <span className="text-[10px] font-bold text-dark-blue/60 uppercase">Choose File</span>
                <span className="text-[9px] text-gray-400">PNG, JPG up to 5MB</span>
              </div>
            </div>

            {uploadSuccess && (
              <p className="text-xs text-green-600 font-semibold bg-green-50 p-2.5 rounded-lg border border-green-200">
                Photo Submitted! Admin will review and approve.
              </p>
            )}

            <button type="submit" className="w-full bg-primary-green hover:bg-primary-green/90 text-white font-bold py-2.5 rounded-xl text-xs cursor-pointer">
              Submit Photo
            </button>
          </form>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 sm:p-8">
          <div className="flex justify-between items-center text-white shrink-0">
            <span className="text-xs sm:text-sm font-semibold">
              {lightboxIndex + 1} / {filteredGallery.length} • {filteredGallery[lightboxIndex].title}
            </span>
            <button onClick={closeLightbox} className="p-2 hover:bg-white/10 rounded-full text-white cursor-pointer">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 flex justify-between items-center gap-4 py-4 max-h-[70vh]">
            <button onClick={prevLightBox} className="p-3 bg-white/10 hover:bg-white/20 text-white rounded-full cursor-pointer">
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="max-w-[80vw] max-h-full flex items-center justify-center">
              <img 
                src={filteredGallery[lightboxIndex].img} 
                alt={filteredGallery[lightboxIndex].title} 
                className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-2xl border border-white/10"
              />
            </div>

            <button onClick={nextLightBox} className="p-3 bg-white/10 hover:bg-white/20 text-white rounded-full cursor-pointer">
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="text-center pb-2 shrink-0 flex justify-center gap-3">
            <button 
              onClick={() => { closeLightbox(); navigateTo('/book'); }}
              className="bg-primary-green hover:bg-primary-green/90 text-white font-bold px-6 py-2.5 rounded-lg text-xs tracking-wide shadow-md inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Wrench className="w-4 h-4" />
              <span>Book Service Like This</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
