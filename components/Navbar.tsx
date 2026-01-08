import React, { useState, useEffect } from 'react';
import { Page } from '../types';
import { NAVIGATION_ITEMS, Icons } from '../constants';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent, page: Page) => {
    e.preventDefault();
    onNavigate(page);
    setIsMenuOpen(false);
  };

  return (
    <nav 
      className={`sticky top-0 z-[60] transition-all duration-300 ${
        isScrolled 
          ? 'bg-primary/95 shadow-2xl backdrop-blur-lg py-2' 
          : 'bg-primary py-3 md:py-4'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex justify-between items-center min-h-[48px] md:min-h-[64px]">
          
          {/* Branding Section - Logo + Horizontal Image (Increased Size) */}
          <div className="flex items-center flex-shrink-0">
            <a 
              href="#home" 
              onClick={(e) => handleLinkClick(e, Page.Home)}
              className="flex items-center gap-4 md:gap-6 group cursor-pointer"
            >
              <div className="h-12 w-12 md:h-20 md:w-20 bg-white p-1 rounded-xl shadow-lg transition-transform group-hover:scale-110">
                <img 
                  src="https://res.cloudinary.com/dkivpkaaj/image/upload/v1767434125/WhatsApp_Image_2026-01-03_at_14.13.46_vxghhe.jpg" 
                  alt="Vedant Crest" 
                  className="w-full h-full object-contain"
                />
              </div>
              <img 
                src="https://res.cloudinary.com/dkivpkaaj/image/upload/v1767875079/Screenshot_2026-01-08_at_5.43.29_PM_tj4tzd.png" 
                alt="Vedant High School" 
                className="h-12 md:h-20 w-auto object-contain brightness-110 contrast-110 transition-transform group-hover:scale-105"
              />
            </a>
          </div>

          {/* Navigation Menu (Desktop) */}
          <div className="hidden lg:flex items-center justify-center flex-grow px-8">
            <div className="flex items-center gap-x-8">
              {NAVIGATION_ITEMS.map((item) => (
                <a
                  key={item.page}
                  href={`#${item.page}`}
                  onClick={(e) => handleLinkClick(e, item.page as Page)}
                  className={`text-[10px] font-black uppercase tracking-[0.2em] transition-all py-1.5 relative group ${
                    currentPage === item.page ? 'text-brandOrange' : 'text-white/70 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span className={`absolute bottom-0 left-0 h-[2px] bg-brandYellow transition-all duration-300 ${
                    currentPage === item.page ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}></span>
                </a>
              ))}
            </div>
          </div>

          {/* CTA Action */}
          <div className="hidden lg:flex items-center flex-shrink-0">
            <button
              onClick={() => onNavigate(Page.Admissions)}
              className="bg-brandOrange text-white px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-brandRed transition-all shadow-xl active:scale-95 hover:-translate-y-0.5"
            >
              Enquire Now
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <Icons.Close /> : <Icons.Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div 
        className={`lg:hidden absolute top-full left-0 right-0 bg-primary/95 backdrop-blur-xl border-t border-white/5 transition-all duration-500 ease-in-out ${
          isMenuOpen ? 'opacity-100 translate-y-0 visible shadow-2xl' : 'opacity-0 -translate-y-4 invisible pointer-events-none'
        }`}
      >
        <div className="px-6 py-8 space-y-4">
          {NAVIGATION_ITEMS.map((item) => (
            <a
              key={item.page}
              href={`#${item.page}`}
              onClick={(e) => handleLinkClick(e, item.page as Page)}
              className={`block py-3 text-xs font-black tracking-[0.2em] uppercase transition-colors ${
                currentPage === item.page ? 'text-brandOrange' : 'text-white/60'
              }`}
            >
              {item.label}
            </a>
          ))}
          <div className="pt-4">
            <button
              onClick={() => {
                onNavigate(Page.Admissions);
                setIsMenuOpen(false);
              }}
              className="block w-full text-center bg-brandOrange text-white px-4 py-4 rounded-xl font-black text-xs tracking-widest uppercase shadow-2xl active:scale-95 transition-transform"
            >
              Admission Enquiry
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;