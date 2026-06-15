import { useState, useEffect } from 'react';
import { useStore } from '../store/store';
import { Menu, X, Phone, Lock } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  const currentPath = useStore((state) => state.currentPath);
  const navigateTo = useStore((state) => state.navigateTo);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Services', href: '/services' },
    { name: 'Packages', href: '/packages' },
    { name: 'Warranty Plan', href: '/warranty' },
    { name: 'Reviews', href: '/reviews' },
    { name: 'Track Booking', href: '/track' },
    { name: 'Contact', href: '/contact' }
  ];

  const handleLinkClick = (href, e) => {
    e.preventDefault();
    setIsOpen(false);
    navigateTo(href);
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/90 backdrop-blur-md border-b border-gray-100 py-3 shadow-xs' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-12">
          {/* Logo */}
          <a href="/" onClick={(e) => handleLinkClick('/', e)} className="flex items-center gap-1.5 group select-none">
            <span className="font-poppins font-extrabold text-2xl tracking-tight text-dark-blue group-hover:text-primary-green transition-colors duration-300">
              COOL<span className="text-primary-green">ZONE</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-7 xl:gap-8">
            {navItems.map((item) => {
              const isActive = currentPath === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(item.href, e)}
                  className={`text-[14px] font-semibold tracking-wide uppercase transition-all duration-200 hover:text-primary-green ${
                    isActive ? 'text-primary-green font-bold' : 'text-dark-blue/75'
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </div>

          {/* Right Side Controls */}
          <div className="hidden lg:flex items-center gap-6">
            {/* Phone link */}
            <a
              href="tel:+918139091615"
              className="flex items-center gap-2 text-sm font-semibold text-dark-blue hover:text-primary-green transition-colors duration-200"
            >
              <Phone className="w-4 h-4 text-primary-green" />
              <span>+91 8139091615</span>
            </a>

            {/* Book Now Button */}
            <button
              onClick={(e) => handleLinkClick('/book', e)}
              className="bg-primary-green text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-primary-green/90 transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer transform hover:-translate-y-0.5"
            >
              Book Service
            </button>

            {/* Admin Dashboard link */}
            <a
              href="/admin/login"
              onClick={(e) => handleLinkClick('/admin/login', e)}
              className="p-1.5 text-dark-blue/50 hover:text-primary-green transition-colors duration-200"
              title="Admin Panel"
            >
              <Lock className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-4">
            <a
              href="tel:+918139091615"
              className="p-2 text-dark-blue hover:text-primary-green transition-colors duration-200"
            >
              <Phone className="w-5 h-5 text-primary-green" />
            </a>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 text-dark-blue hover:text-primary-green transition-colors duration-200 cursor-pointer"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-y-0 right-0 z-50 w-72 bg-white shadow-2xl p-8 transition-transform duration-300 transform lg:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-between items-center mb-10 border-b border-gray-100 pb-5">
          <span className="font-poppins font-extrabold text-xl tracking-tight text-dark-blue">
            COOL<span className="text-primary-green">ZONE</span>
          </span>
          <button onClick={() => setIsOpen(false)} className="text-dark-blue hover:text-primary-green cursor-pointer">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex flex-col gap-5">
          {navItems.map((item) => {
            const isActive = currentPath === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(item.href, e)}
                className={`text-[15px] font-semibold tracking-wider uppercase transition-colors duration-200 ${
                  isActive ? 'text-primary-green font-bold' : 'text-dark-blue/80'
                }`}
              >
                {item.name}
              </a>
            );
          })}
        </div>

        <div className="flex flex-col gap-4 mt-10 border-t border-gray-100 pt-8">
          <button
            onClick={(e) => handleLinkClick('/book', e)}
            className="w-full bg-primary-green hover:bg-primary-green/90 text-white py-3 rounded-xl text-center text-xs font-bold uppercase tracking-wider shadow-md"
          >
            Book Service
          </button>

          <a
            href="tel:+918139091615"
            className="flex items-center justify-center gap-2 border border-gray-200 text-dark-blue py-3 rounded-xl text-sm font-semibold"
          >
            <Phone className="w-4 h-4 text-primary-green" />
            <span>Call +91 8139091615</span>
          </a>

          <a
            href="/admin/login"
            onClick={(e) => handleLinkClick('/admin/login', e)}
            className="flex items-center justify-center gap-2 text-dark-blue/50 hover:text-primary-green py-2 text-xs font-semibold"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Admin Portal</span>
          </a>
        </div>
      </div>
      
      {/* Background overlay for Mobile Drawer */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-xs lg:hidden"
        />
      )}
    </nav>
  );
}
