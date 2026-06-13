import { useState, useEffect } from 'react';
import { Menu, X, Phone, ShieldCheck, MapPin, Footprints } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { STORE_INFO } from '../data';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export default function Header({ currentTab, setCurrentTab }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Showroom' },
    { id: 'about', label: 'About Us' },
    { id: 'location', label: 'Find Us' },
    { id: 'contact', label: 'Inquire' },
  ];

  const handleTabClick = (tabId: string) => {
    setCurrentTab(tabId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/95 backdrop-blur-md border-b border-geo-border shadow-xs' 
        : 'bg-white/90 backdrop-blur-xs border-b border-geo-border'
    }`}>
      {/* Top micro banner for trusted badge */}
      <div className="bg-geo-black text-white text-xs py-2 px-6 flex justify-between items-center tracking-widest font-display border-b border-geo-border/10">
        <div className="flex items-center gap-1.5 text-[9px] md:text-[10px] uppercase font-bold">
          <ShieldCheck size={13} className="text-white" />
          <span>100% Authentic Authorized Footwear Showroom</span>
        </div>
        <div className="hidden sm:flex items-center gap-6 text-[9px] md:text-[10px] font-bold uppercase">
          <span className="flex items-center gap-1 text-gray-305">
            <MapPin size={12} /> Bapu Bazar, Udaipur
          </span>
          <span className="flex items-center gap-1 text-gray-305">
            <Phone size={12} /> {STORE_INFO.phones[0].display}
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        {/* Brand Logo - Styled Text Based */}
        <button 
          onClick={() => handleTabClick('home')}
          className="flex items-center gap-3.5 focus:outline-hidden group cursor-pointer text-left"
          id="btn-brand-logo"
        >
          <div className="bg-geo-black text-white p-2 rounded-xs group-hover:scale-105 transition-transform duration-300 shadow-xs flex items-center justify-center">
            <Footprints size={18} className="stroke-[1.75]" />
          </div>
          <div className="flex flex-col items-start leading-none">
            <span className="font-display font-black text-2xl tracking-tighter uppercase leading-none text-geo-black">
              StepInn
            </span>
            <span className="text-[9px] uppercase tracking-[0.3em] text-geo-black opacity-50 font-bold ml-0.5 mt-0.5">
              Footwear
            </span>
          </div>
        </button>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex space-x-10 text-xs font-bold uppercase tracking-widest">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                className={`relative py-2 pb-1 transition-colors cursor-pointer hover:text-geo-black ${
                  isActive ? 'text-geo-black font-extrabold border-b-2 border-geo-black' : 'text-gray-400 font-medium'
                }`}
                id={`nav-${item.id}`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* CTA Button and Hamburger */}
        <div className="flex items-center gap-3">
          <a
            href={`tel:${STORE_INFO.phones[0].value}`}
            className="hidden lg:flex items-center gap-2 bg-geo-black hover:bg-neutral-800 text-white font-display text-xs tracking-widest uppercase px-6 py-3.5 transition-all font-bold rounded-none shadow-xs border border-transparent"
            id="header-cta-tel"
          >
            <Phone size={14} />
            <span>Call Store</span>
          </a>

          {/* Hamburger button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md text-neutral-600 hover:text-neutral-900 focus:outline-hidden"
            id="mobile-drawer-toggle"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (Fully animated sliding menu overlay) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white border-b border-neutral-200 absolute top-full left-0 w-full shadow-lg z-40 px-4 py-6 flex flex-col space-y-4"
          >
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => {
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabClick(item.id)}
                    className={`text-left w-full px-4 py-3 text-sm font-display tracking-widest uppercase font-medium rounded-none transition-colors ${
                      isActive ? 'bg-neutral-50 text-neutral-900 border-l-2 border-neutral-900' : 'text-neutral-500 hover:bg-neutral-50'
                    }`}
                    id={`mobile-nav-${item.id}`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="h-px bg-neutral-100 my-2" />

            <div className="flex flex-col gap-2 px-4 text-xs text-neutral-500 space-y-1">
              <p className="font-semibold text-neutral-800">Visit Showroom:</p>
              <p>65-66, Bapu Bazar, Opp. Airtel Office, Udaipur, Rajasthan</p>
              <p className="pt-2 font-semibold text-neutral-800">Call Us:</p>
              <p>{STORE_INFO.phones[0].display}</p>
              <p>{STORE_INFO.phones[1].display}</p>
            </div>

            <div className="flex gap-2 w-full px-2 pt-2">
              <a
                href={`tel:${STORE_INFO.phones[0].value}`}
                className="flex-1 text-center bg-neutral-900 text-white font-display text-xs py-3 tracking-widest uppercase font-medium"
              >
                Call Now
              </a>
              <a
                href={STORE_INFO.whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="flex-1 text-center bg-emerald-600 text-white font-display text-xs py-3 tracking-widest uppercase font-medium"
              >
                WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
