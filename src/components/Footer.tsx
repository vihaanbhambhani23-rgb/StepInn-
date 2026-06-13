import { MapPin, Phone, Mail, Clock, ArrowUp } from 'lucide-react';
import { STORE_INFO, GALLERY_CATEGORIES } from '../data';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
}

export default function Footer({ setCurrentTab }: FooterProps) {
  const handlePageLink = (tabId: string) => {
    setCurrentTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-geo-black text-neutral-400 font-sans border-t border-geo-border">
      {/* Top detailed grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          
          {/* Column 1: Store Intro */}
          <div className="space-y-4">
            <h3 className="font-display font-black text-lg text-white tracking-[0.15em] uppercase">
              STEP<span className="text-neutral-500 font-bold">INN</span>
            </h3>
            <p className="text-xs leading-relaxed text-neutral-400 font-medium">
              The premier footwear showroom in Bapu Bazar, Udaipur. Handpicking exceptional style, premium durability, and athletic performance since inception. Discover authentic footwear for your entire family.
            </p>
            <div className="flex items-center gap-2 pt-4 text-[10px] uppercase text-neutral-400 font-bold border-t border-neutral-800">
              <Clock size={12} className="text-neutral-500" />
              <span>{STORE_INFO.openingHours}</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-display font-bold text-xs text-white tracking-[0.2em] uppercase mb-6">
              Showroom Index
            </h4>
            <ul className="space-y-3 text-[11px] uppercase tracking-wider font-bold">
              <li>
                <button 
                  onClick={() => handlePageLink('home')} 
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Showroom Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handlePageLink('about')} 
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handlePageLink('location')} 
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Store Directions
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handlePageLink('contact')} 
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Direct Inquiry Form
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Location & Contact */}
          <div className="space-y-4 text-sm">
            <h4 className="font-display font-bold text-xs text-white tracking-[0.2em] uppercase mb-6">
              Find Us & Contact
            </h4>
            <div className="flex items-start gap-3">
              <MapPin size={16} className="text-neutral-500 shrink-0 mt-0.5" />
              <p className="leading-relaxed text-xs text-neutral-400 font-semibold tracking-wider uppercase">
                {STORE_INFO.address}
              </p>
            </div>
            
            <div className="space-y-3 pt-4 border-t border-neutral-800">
              <div className="flex items-center gap-3">
                <Phone size={14} className="text-neutral-500" />
                <div className="flex flex-col text-xs text-neutral-300 font-bold uppercase tracking-wide">
                  <a href={`tel:${STORE_INFO.phones[0].value}`} className="hover:text-white">{STORE_INFO.phones[0].display}</a>
                  <a href={`tel:${STORE_INFO.phones[1].value}`} className="hover:text-white mt-0.5">{STORE_INFO.phones[1].display}</a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={14} className="text-neutral-500" />
                <div className="flex flex-col text-xs break-all text-neutral-300 font-medium">
                  <a href={`mailto:${STORE_INFO.emails[0]}`} className="hover:text-white text-[11px] md:text-xs">{STORE_INFO.emails[0]}</a>
                  <a href={`mailto:${STORE_INFO.emails[1]}`} className="hover:text-white text-[11px] md:text-xs mt-0.5">{STORE_INFO.emails[1]}</a>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Back to top row */}
        <div className="mt-16 pt-8 border-t border-neutral-850 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] uppercase font-bold tracking-widest text-[#a3a3a3]">
          <div>
            &copy; {currentYear} {STORE_INFO.name}. All rights reserved.
          </div>
          <div className="text-neutral-500 text-[9px]">
            Made with Premium Care &bull; Udaipur Fashion Hub
          </div>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
            id="go-to-top"
          >
            Back to Top <ArrowUp size={12} />
          </button>
        </div>
      </div>
    </footer>
  );
}
