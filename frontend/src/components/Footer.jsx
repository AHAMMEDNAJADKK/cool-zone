import { useStore } from '../store/store';
import { Phone, Mail, MapPin, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const navigateTo = useStore((state) => state.navigateTo);

  const handleLinkClick = (href, e) => {
    e.preventDefault();
    navigateTo(href);
  };

  return (
    <footer className="bg-[#1C2833] text-[#ECF0F1] pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Bio */}
          <div className="space-y-4">
            <div className="flex items-center gap-1.5">
              <span className="font-poppins font-extrabold text-xl tracking-tight text-white">
                COOL<span className="text-primary-green">ZONE</span>
              </span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              Your trusted home appliance repair and maintenance partner. Serving homeowners across Malappuram district with speed, integrity, and certified technicians.
            </p>
            <div className="flex items-center gap-1.5 text-primary-green pt-2">
              <ShieldCheck className="w-4.5 h-4.5" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary-green">
                Licensed Service Partner
              </span>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-poppins font-bold text-xs text-white uppercase tracking-wider mb-5">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400 font-light">
              <li><a href="/" onClick={(e) => handleLinkClick('/', e)} className="hover:text-primary-green transition-colors">Home Overview</a></li>
              <li><a href="/services" onClick={(e) => handleLinkClick('/services', e)} className="hover:text-primary-green transition-colors">Our Services</a></li>
              <li><a href="/packages" onClick={(e) => handleLinkClick('/packages', e)} className="hover:text-primary-green transition-colors">Service Packages</a></li>
              <li><a href="/warranty" onClick={(e) => handleLinkClick('/warranty', e)} className="hover:text-primary-green transition-colors">Warranty Protection</a></li>
              <li><a href="/reviews" onClick={(e) => handleLinkClick('/reviews', e)} className="hover:text-primary-green transition-colors">Customer Reviews</a></li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h4 className="font-poppins font-bold text-xs text-white uppercase tracking-wider mb-5">
              Support
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400 font-light">
              <li><a href="/contact" onClick={(e) => handleLinkClick('/contact', e)} className="hover:text-primary-green transition-colors">Contact Center</a></li>
              <li><a href="/track" onClick={(e) => handleLinkClick('/track', e)} className="hover:text-primary-green transition-colors">Track Technician</a></li>
              <li><a href="/emergency" onClick={(e) => handleLinkClick('/emergency', e)} className="hover:text-red-400 transition-colors font-medium">Emergency 24/7 Hotline</a></li>
              <li><span className="cursor-pointer hover:text-primary-green transition-colors">Privacy Statement</span></li>
              <li><span className="cursor-pointer hover:text-primary-green transition-colors">Terms & Conditions</span></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-poppins font-bold text-xs text-white uppercase tracking-wider mb-5">
              Office
            </h4>
            <ul className="space-y-3.5 text-xs text-gray-400 font-light">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-primary-green shrink-0 mt-0.5" />
                <a href="tel:+918139091615" className="hover:text-primary-green transition-colors font-semibold">+91 8139091615</a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-primary-green shrink-0 mt-0.5" />
                <a href="mailto:info@coolzone.com" className="hover:text-primary-green transition-colors">info@coolzone.com</a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-primary-green shrink-0 mt-0.5" />
                <span>Malappuram District, Kerala, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-12 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-gray-500 font-light">
          <div>
            Copyright © {new Date().getFullYear()} Cool Zone. All rights reserved.
          </div>
          
          <div className="flex flex-wrap items-center gap-4">
            <span className="border border-gray-800 rounded px-2 py-0.5 text-[9px] font-bold tracking-wider text-primary-green/80">
              🔒 SSL SECURE CONNECTION
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
