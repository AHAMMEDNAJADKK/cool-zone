import { useState, useEffect, useRef } from 'react';
import { useStore } from '../store/store';
import { 
  Airplay, 
  Tv, 
  RotateCw, 
  Check, 
  Star, 
  Clock, 
  ShieldCheck, 
  MapPin, 
  ArrowRight, 
  ShieldAlert,
  Phone
} from 'lucide-react';

export default function Home() {
  const navigateTo = useStore((state) => state.navigateTo);
  const [reviews, setReviews] = useState([]);
  
  // Scroll animation states
  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [loadedCount, setLoadedCount] = useState(0);

  const totalFrames = 240;

  // Load reviews from API
  useEffect(() => {
    fetch('/api/reviews')
      .then(res => res.json())
      .then(data => setReviews(data.slice(0, 3)))
      .catch(e => console.error('Failed to load reviews:', e));
  }, []);

  // Preload frames in the background
  useEffect(() => {
    const loadedImages = [];
    
    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      const frameNum = String(i).padStart(3, '0');
      img.src = `/images/hero-section/ezgif-frame-${frameNum}.jpg`;
      img.onload = () => {
        setLoadedCount(prev => prev + 1);
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  // Calculate scroll progress relative to the sticky wrapper height
  useEffect(() => {
    const handleScroll = () => {
      const hero = heroRef.current;
      if (!hero) return;
      
      const rect = hero.getBoundingClientRect();
      const scrollHeight = hero.offsetHeight - window.innerHeight;
      
      const scrolled = -rect.top;
      let progress = scrolled / scrollHeight;
      progress = Math.max(0, Math.min(1, progress));
      
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Draw frame on canvas (draws directly to canvas resolution for retina display sharpness)
  const drawFrame = (frameIndex) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let img = images[frameIndex];

    // Fallback: If target frame is not loaded, look for nearest loaded frame
    if (!img || !img.complete || img.naturalWidth === 0) {
      let nearestIndex = -1;
      let minDiff = Infinity;
      for (let i = 0; i < images.length; i++) {
        const tempImg = images[i];
        if (tempImg && tempImg.complete && tempImg.naturalWidth !== 0) {
          const diff = Math.abs(i - frameIndex);
          if (diff < minDiff) {
            minDiff = diff;
            nearestIndex = i;
          }
        }
      }
      if (nearestIndex !== -1) {
        img = images[nearestIndex];
      }
    }

    if (img && img.complete && img.naturalWidth !== 0) {
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const imgWidth = img.naturalWidth;
      const imgHeight = img.naturalHeight;

      const imgRatio = imgWidth / imgHeight;
      const canvasRatio = canvasWidth / canvasHeight;

      let drawWidth = canvasWidth;
      let drawHeight = canvasHeight;
      let offsetX = 0;
      let offsetY = 0;

      // Object-cover style resizing
      if (imgRatio > canvasRatio) {
        drawWidth = canvasHeight * imgRatio;
        offsetX = (canvasWidth - drawWidth) / 2;
      } else {
        drawHeight = canvasWidth / imgRatio;
        offsetY = (canvasHeight - drawHeight) / 2;
      }

      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    }
  };

  // Adjust canvas physical pixel dimensions ONLY on window resize (resolves clearing/lag bottleneck)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      
      // Draw frame immediately after resize
      const frameIndex = Math.floor(scrollProgress * (totalFrames - 1));
      drawFrame(frameIndex);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [images]);

  // Separate draw effect (scroll only redraws context - high performance 60fps rendering)
  useEffect(() => {
    const frameIndex = Math.floor(scrollProgress * (totalFrames - 1));
    drawFrame(frameIndex);
  }, [scrollProgress, images, loadedCount]);

  // Interpolation helper functions for text fading and translations based on progress
  const getOpacityForStage = (progress, start, end) => {
    const fadeInRange = 0.08;
    const fadeOutRange = 0.08;
    
    if (progress < start - fadeInRange) return 0;
    if (progress > end + fadeOutRange) return 0;
    if (progress >= start && progress <= end) return 1;
    
    if (progress < start) {
      return (progress - (start - fadeInRange)) / fadeInRange;
    } else {
      return 1 - (progress - end) / fadeOutRange;
    }
  };

  const getTranslateYForStage = (progress, start, end) => {
    const fadeInRange = 0.08;
    const fadeOutRange = 0.08;
    
    if (progress < start - fadeInRange) return 20;
    if (progress > end + fadeOutRange) return -20;
    if (progress >= start && progress <= end) return 0;
    
    if (progress < start) {
      const ratio = (progress - (start - fadeInRange)) / fadeInRange;
      return 20 * (1 - ratio);
    } else {
      const ratio = (progress - end) / fadeOutRange;
      return -20 * ratio;
    }
  };

  return (
    <div className="relative overflow-x-hidden">
      {/* Scroll-Based Sticky Hero Section */}
      <section ref={heroRef} className="relative -mt-20 h-[280vh] bg-[#0E1726]">
        <div className="sticky top-0 w-full h-[100dvh] overflow-hidden flex items-center justify-center">
          {/* Canvas Element for Frames */}
          <canvas ref={canvasRef} className="w-full h-full absolute inset-0 opacity-75 object-cover" />

          {/* Premium Ambient Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0E1726]/80 via-[#0E1726]/30 to-[#0E1726]" />
          <div className="absolute inset-0 bg-black/10" />

          {/* Mouse Scroll indicator */}
          <div 
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1.5 transition-all duration-500 z-20"
            style={{ opacity: scrollProgress > 0.12 ? 0 : 0.7 }}
          >
            <span className="text-[10px] text-white/50 font-bold tracking-widest uppercase">Scroll down to explore</span>
            <div className="w-5 h-8 border-2 border-white/20 rounded-full flex justify-center p-1">
              <div className="w-1 h-2 bg-white rounded-full animate-scroll-dot" />
            </div>
          </div>

          {/* Side Progress Timeline indicator */}
          <div className="absolute right-6 sm:right-10 top-1/2 transform -translate-y-1/2 flex flex-col gap-4 z-20 hidden sm:flex">
            {[
              { label: 'Elite Care', start: 0, end: 0.16 },
              { label: 'AC Maintenance', start: 0.28, end: 0.48 },
              { label: 'Refrigerators', start: 0.58, end: 0.78 },
              { label: 'Washing Machines', start: 0.86, end: 1.0 }
            ].map((step, idx) => {
              const isActive = scrollProgress >= step.start - 0.05 && scrollProgress <= step.end + 0.05;
              return (
                <div key={idx} className="flex items-center gap-3 justify-end group">
                  <span className={`text-[10px] font-bold uppercase tracking-wider transition-all duration-300 ${isActive ? 'text-primary-green opacity-100' : 'text-white/30 opacity-0 group-hover:opacity-65'}`}>
                    {step.label}
                  </span>
                  <div className={`w-2 h-2 rounded-full border transition-all duration-300 ${isActive ? 'bg-primary-green border-primary-green scale-125' : 'bg-transparent border-white/20'}`} />
                </div>
              );
            })}
          </div>

          {/* Text Overlays Stage-by-Stage */}
          <div className="relative max-w-4xl mx-auto px-6 text-center z-10 flex flex-col items-center justify-center h-full w-full pt-20 lg:pt-0">
            {/* Stage 1: Welcome (Progress 0% to 16%) */}
            <div 
              className="absolute transition-all duration-500 flex flex-col items-center gap-4 w-full max-w-[280px] xs:max-w-xs sm:max-w-md md:max-w-xl"
              style={{
                opacity: getOpacityForStage(scrollProgress, 0, 0.16),
                transform: `translateY(${getTranslateYForStage(scrollProgress, 0, 0.16)}px)`,
                pointerEvents: scrollProgress <= 0.20 ? 'auto' : 'none'
              }}
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-green/10 border border-primary-green/20 text-primary-green text-[10px] sm:text-xs font-bold tracking-wider uppercase">
                Premium Doorstep Care
              </span>
              <h1 className="font-poppins font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white leading-tight tracking-tight">
                COOL<span className="text-primary-green">ZONE</span>
              </h1>
              <p className="text-xs sm:text-sm md:text-base text-white/70 leading-relaxed font-light">
                Professional repair and maintenance solutions engineered for longevity. Scroll down to see our specialties in action.
              </p>
            </div>

            {/* Stage 2: AC Repair (Progress 28% to 48%) */}
            <div 
              className="absolute transition-all duration-500 flex flex-col items-center gap-4 w-full max-w-[280px] xs:max-w-xs sm:max-w-md md:max-w-xl"
              style={{
                opacity: getOpacityForStage(scrollProgress, 0.28, 0.48),
                transform: `translateY(${getTranslateYForStage(scrollProgress, 0.28, 0.48)}px)`,
                pointerEvents: scrollProgress >= 0.24 && scrollProgress <= 0.52 ? 'auto' : 'none'
              }}
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-green/10 border border-primary-green/20 text-primary-green text-[10px] sm:text-xs font-bold tracking-wider uppercase">
                Expert HVAC Team
              </span>
              <h2 className="font-poppins font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white leading-tight">
                Air Conditioning Service
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-white/70 leading-relaxed font-light">
                From deep foam jet wash to compressor repairs, gas refilling, and cooling cleanup, we guarantee ice-cold performance.
              </p>
            </div>

            {/* Stage 3: Refrigerator (Progress 58% to 78%) */}
            <div 
              className="absolute transition-all duration-500 flex flex-col items-center gap-4 w-full max-w-[280px] xs:max-w-xs sm:max-w-md md:max-w-xl"
              style={{
                opacity: getOpacityForStage(scrollProgress, 0.58, 0.78),
                transform: `translateY(${getTranslateYForStage(scrollProgress, 0.58, 0.78)}px)`,
                pointerEvents: scrollProgress >= 0.54 && scrollProgress <= 0.82 ? 'auto' : 'none'
              }}
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-green/10 border border-primary-green/20 text-primary-green text-[10px] sm:text-xs font-bold tracking-wider uppercase">
                Cooling Restoration
              </span>
              <h2 className="font-poppins font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white leading-tight">
                Refrigerator Repair
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-white/70 leading-relaxed font-light">
                Compressor diagnostic failures, defrost sensors, cooling gas recharging, and gasket seal optimizations.
              </p>
            </div>

            {/* Stage 4: Washing Machines & CTA (Progress 86% to 100%) */}
            <div 
              className="absolute transition-all duration-500 flex flex-col items-center gap-3 sm:gap-4 w-full max-w-[280px] xs:max-w-xs sm:max-w-md md:max-w-xl"
              style={{
                opacity: getOpacityForStage(scrollProgress, 0.86, 1.0),
                transform: `translateY(${getTranslateYForStage(scrollProgress, 0.86, 1.0)}px)`,
                pointerEvents: scrollProgress >= 0.82 ? 'auto' : 'none'
              }}
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-green/10 border border-primary-green/20 text-primary-green text-[10px] sm:text-xs font-bold tracking-wider uppercase">
                Washer Overhaul
              </span>
              <h2 className="font-poppins font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white leading-tight">
                Washing Machines
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-white/70 leading-relaxed font-light">
                PCB motherboard swaps, drum bearing repairs, suspension spring reconstruction, and drain pumps unclogging.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 pt-3 w-full justify-center items-center">
                <button 
                  onClick={() => navigateTo('/book')}
                  className="w-full sm:w-[180px] md:w-[200px] text-center bg-primary-green hover:bg-primary-green/90 text-white font-bold px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all cursor-pointer text-[10px] sm:text-xs uppercase tracking-wider"
                >
                  Schedule Service
                </button>
                <button 
                  onClick={() => navigateTo('/track')}
                  className="w-full sm:w-[180px] md:w-[200px] text-center border border-white/30 text-white hover:bg-white hover:text-dark-blue font-semibold px-6 py-3 rounded-full transition-all cursor-pointer text-[10px] sm:text-xs uppercase tracking-wider"
                >
                  Track Booking
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="py-24 px-6 sm:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
          <span className="text-primary-green text-xs font-bold uppercase tracking-wider">Expertise Areas</span>
          <h2 className="font-poppins font-extrabold text-3xl text-dark-blue tracking-tight">
            Our Premium Services
          </h2>
          <p className="text-sm text-dark-blue/60 max-w-lg mx-auto">
            Professional repair and maintenance solutions engineered for longevity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* AC Service Card */}
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-xs hover:border-primary-green/50 transition-all duration-300 premium-shadow-hover flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-primary-green/10 text-primary-green rounded-xl flex items-center justify-center">
                <Airplay className="w-6 h-6" />
              </div>
              <h3 className="font-poppins font-bold text-xl text-dark-blue">Air Conditioning</h3>
              <p className="text-sm text-dark-blue/70 leading-relaxed font-light">Complete split & window AC repair, deep gas refilling, and professional coil cleanup.</p>
              <ul className="space-y-2.5 text-xs text-dark-blue/70 font-semibold pt-2">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary-green" /> Gas refilling & pressure check</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary-green" /> Deep foam jet cleaning</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary-green" /> Compressor diagnostic & swap</li>
              </ul>
            </div>
            <button onClick={() => navigateTo('/services')} className="mt-8 text-left inline-flex items-center gap-1.5 text-xs font-bold text-primary-green hover:gap-2.5 transition-all cursor-pointer">
              <span>Learn More</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Refrigerator Card */}
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-xs hover:border-primary-green/50 transition-all duration-300 premium-shadow-hover flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-primary-green/10 text-primary-green rounded-xl flex items-center justify-center">
                <Tv className="w-6 h-6" />
              </div>
              <h3 className="font-poppins font-bold text-xl text-dark-blue">Refrigerators</h3>
              <p className="text-sm text-dark-blue/70 leading-relaxed font-light">Compressor servicing, double-door defrosting failures, cooling restoration, and gas leaks.</p>
              <ul className="space-y-2.5 text-xs text-dark-blue/70 font-semibold pt-2">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary-green" /> Compressor repair & replacements</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary-green" /> Defrost timer & thermostat checks</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary-green" /> Door gasket seal optimization</li>
              </ul>
            </div>
            <button onClick={() => navigateTo('/services')} className="mt-8 text-left inline-flex items-center gap-1.5 text-xs font-bold text-primary-green hover:gap-2.5 transition-all cursor-pointer">
              <span>Learn More</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Washing Machine Card */}
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-xs hover:border-primary-green/50 transition-all duration-300 premium-shadow-hover flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-primary-green/10 text-primary-green rounded-xl flex items-center justify-center">
                <RotateCw className="w-6 h-6" />
              </div>
              <h3 className="font-poppins font-bold text-xl text-dark-blue">Washing Machines</h3>
              <p className="text-sm text-dark-blue/70 leading-relaxed font-light">Top & front load motor repairs, drum suspension rebuilding, and motherboard PCB fixes.</p>
              <ul className="space-y-2.5 text-xs text-dark-blue/70 font-semibold pt-2">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary-green" /> Drum & bearing rebuilds</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary-green" /> Drainage pump unclogging</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary-green" /> PCB card repairs & firmware</li>
              </ul>
            </div>
            <button onClick={() => navigateTo('/services')} className="mt-8 text-left inline-flex items-center gap-1.5 text-xs font-bold text-primary-green hover:gap-2.5 transition-all cursor-pointer">
              <span>Learn More</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Service Packages Section */}
      <section className="bg-gray-50/50 py-24 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-primary-green text-xs font-bold uppercase tracking-wider">Pricing Plans</span>
            <h2 className="font-poppins font-extrabold text-3xl text-dark-blue tracking-tight">
              Maintenance Packages
            </h2>
            <p className="text-sm text-dark-blue/60 max-w-lg mx-auto">
              Select the perfect service package tailored to protect your home.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Basic Package */}
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-xs flex flex-col justify-between">
              <div>
                <h3 className="font-poppins font-bold text-lg text-dark-blue mb-1">Basic Package</h3>
                <span className="font-poppins font-extrabold text-3xl text-primary-green block mb-6">₹499<span className="text-xs text-dark-blue/60 font-medium">/service</span></span>
                
                <ul className="space-y-4 border-t border-gray-100 pt-6 text-sm text-dark-blue/70">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary-green shrink-0" /> Basic Diagnosis & Troubleshooting</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary-green shrink-0" /> 30-Day Replaced Parts Warranty</li>
                  <li className="flex items-center gap-2 text-gray-400 line-through"><Check className="w-4 h-4 text-gray-300 shrink-0" /> Priority Support Dispatch</li>
                </ul>
              </div>
              <button onClick={() => navigateTo('/book')} className="mt-8 w-full text-center border border-primary-green text-primary-green hover:bg-primary-green hover:text-white font-bold py-3 rounded-full transition-all cursor-pointer text-xs uppercase tracking-wider">
                Select Plan
              </button>
            </div>

            {/* Standard Package */}
            <div className="bg-white p-8 rounded-2xl border-2 border-primary-green shadow-xl relative flex flex-col justify-between transform md:-translate-y-2">
              <span className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary-green text-white font-bold text-[10px] uppercase px-4 py-1.5 rounded-full tracking-wider shadow-md">
                ⭐ Recommended
              </span>
              <div>
                <h3 className="font-poppins font-bold text-lg text-dark-blue mb-1">Standard Package</h3>
                <span className="font-poppins font-extrabold text-3xl text-primary-green block mb-6">₹799<span className="text-xs text-dark-blue/60 font-medium">/month</span></span>
                
                <ul className="space-y-4 border-t border-gray-100 pt-6 text-sm text-dark-blue/70">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary-green shrink-0" /> Complete Diagnosis & Cleaning</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary-green shrink-0" /> 90-Day Parts & Labor Warranty</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary-green shrink-0" /> Unlimited Service Calls</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary-green shrink-0" /> 10% Off Replacement Spares</li>
                </ul>
              </div>
              <button onClick={() => navigateTo('/book')} className="mt-8 w-full text-center bg-primary-green hover:bg-primary-green/90 text-white font-bold py-3.5 rounded-full shadow-md transition-colors cursor-pointer text-xs uppercase tracking-wider">
                Select Plan
              </button>
            </div>

            {/* Premium Package */}
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-xs flex flex-col justify-between">
              <div>
                <h3 className="font-poppins font-bold text-lg text-dark-blue mb-1">Premium Package</h3>
                <span className="font-poppins font-extrabold text-3xl text-primary-green block mb-6">₹1299<span className="text-xs text-dark-blue/60 font-medium">/month</span></span>
                
                <ul className="space-y-4 border-t border-gray-100 pt-6 text-sm text-dark-blue/70">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary-green shrink-0" /> Unlimited Repairs (All Appliances)</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary-green shrink-0" /> 180-Day Comprehensive Warranty</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary-green shrink-0" /> 20% Off Parts + Free Maintenance</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary-green shrink-0" /> Priority 24/7 Technician Dispatch</li>
                </ul>
              </div>
              <button onClick={() => navigateTo('/book')} className="mt-8 w-full text-center border border-primary-green text-primary-green hover:bg-primary-green hover:text-white font-bold py-3 rounded-full transition-all cursor-pointer text-xs uppercase tracking-wider">
                Select Plan
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Service Panel */}
      <section className="bg-red-50/50 py-16 px-6 sm:px-8 border-y border-red-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-3 max-w-3xl text-center md:text-left">
            <span className="bg-red-600 text-white font-bold text-[10px] uppercase px-3 py-1 rounded-full inline-flex items-center gap-1 shadow-xs">
              <ShieldAlert className="w-3.5 h-3.5" />
              24/7 Hotline
            </span>
            <h2 className="font-poppins font-extrabold text-2xl sm:text-3xl text-dark-blue leading-tight">
              Midnight Breakdown? Get Emergency Dispatch
            </h2>
            <p className="text-dark-blue/70 text-sm leading-relaxed max-w-2xl font-light">
              Do not worry about late-night failures. Our emergency crew is on standby to assist you at any hour. Typical arrival is under 45 minutes in Malappuram.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full sm:w-auto">
            <a href="tel:+918139091615" className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-3.5 rounded-full shadow-lg transition-all text-center text-xs uppercase tracking-wider flex items-center justify-center gap-2">
              <Phone className="w-4 h-4" />
              <span>Call +91 8139091615</span>
            </a>
          </div>
        </div>
      </section>

      {/* Trust & Transparency */}
      <section className="py-24 px-6 sm:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
          <span className="text-primary-green text-xs font-bold uppercase tracking-wider">Why Choose Us</span>
          <h2 className="font-poppins font-extrabold text-3xl text-dark-blue tracking-tight">
            Designed for Trust
          </h2>
          <p className="text-sm text-dark-blue/60 max-w-lg mx-auto">
            We deliver clarity, efficiency, and expert professionalism on every single call.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs hover:border-primary-green/30 transition-all duration-300">
            <div className="w-10 h-10 bg-primary-green/10 rounded-xl flex items-center justify-center mb-4 text-primary-green">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-poppins font-semibold text-base text-dark-blue mb-2">Licensed Experts</h3>
            <p className="text-xs text-dark-blue/60 leading-relaxed font-light">Certified diagnostic technicians with a minimum of 5 years field experience.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs hover:border-primary-green/30 transition-all duration-300">
            <div className="w-10 h-10 bg-primary-green/10 rounded-xl flex items-center justify-center mb-4 text-primary-green">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="font-poppins font-semibold text-base text-dark-blue mb-2">Same-Day Dispatch</h3>
            <p className="text-xs text-dark-blue/60 leading-relaxed font-light">Submit your request by 12:00 PM to receive service callout on the same day.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs hover:border-primary-green/30 transition-all duration-300">
            <div className="w-10 h-10 bg-primary-green/10 rounded-xl flex items-center justify-center mb-4 text-primary-green">
              <Star className="w-5 h-5" />
            </div>
            <h3 className="font-poppins font-semibold text-base text-dark-blue mb-2">Upfront Quotes</h3>
            <p className="text-xs text-dark-blue/60 leading-relaxed font-light">Zero hidden fees. We provide a full estimate beforehand so there are no surprises.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs hover:border-primary-green/30 transition-all duration-300">
            <div className="w-10 h-10 bg-primary-green/10 rounded-xl flex items-center justify-center mb-4 text-primary-green">
              <MapPin className="w-5 h-5" />
            </div>
            <h3 className="font-poppins font-semibold text-base text-dark-blue mb-2">GPS Fleet Tracking</h3>
            <p className="text-xs text-dark-blue/60 leading-relaxed font-light">Track your technician live on a map once their service dispatch begins.</p>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="bg-gray-50/30 py-24 px-6 sm:px-8 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-primary-green text-xs font-bold uppercase tracking-wider">Testimonials</span>
            <h2 className="font-poppins font-extrabold text-3xl text-dark-blue tracking-tight">
              Verified Client Reviews
            </h2>
            <p className="text-sm text-dark-blue/60 max-w-lg mx-auto">
              Real feedback from homeowners around Malappuram district.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {reviews.map((rev) => (
              <div key={rev._id || rev.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col justify-between">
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
            ))}
          </div>

          <div className="text-center">
            <button onClick={() => navigateTo('/reviews')} className="border border-primary-green text-primary-green hover:bg-primary-green hover:text-white font-bold px-8 py-3 rounded-full transition-all cursor-pointer text-xs uppercase tracking-wider">
              Read More Reviews
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
