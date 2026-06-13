import { useState, useEffect } from 'react';
import { MessageSquare, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { STORE_INFO } from '../data';

export default function WhatsAppFloating() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show premium tooltip after 3 seconds to prompt customer action
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="mb-3 bg-white text-neutral-900 px-4 py-3 rounded-md shadow-xl border border-neutral-100 max-w-xs text-xs pointer-events-auto relative flex items-start gap-4 pr-7"
          >
            <div>
              <p className="font-semibold text-neutral-950 font-display uppercase tracking-wider text-[10px] mb-0.5 text-emerald-600">
                StepInn Live Assistance
              </p>
              <p className="text-neutral-600 leading-relaxed font-sans">
                Hey! Looking for a specific size or brand collections? Chat with us directly now!
              </p>
            </div>
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute top-2 right-2 text-neutral-400 hover:text-neutral-900 cursor-pointer"
              id="dismiss-whatsapp-tooltip"
              aria-label="Dismiss message"
            >
              <X size={14} />
            </button>
            {/* Tiny talk arrow down */}
            <div className="absolute right-6 -bottom-1.5 w-3 h-3 bg-white border-r border-b border-neutral-100 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={STORE_INFO.whatsappLink}
        target="_blank"
        rel="noreferrer"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-lg transition-colors duration-200 pointer-events-auto relative group"
        id="whatsapp-floating-btn"
        title="Chat with StepInn on WhatsApp"
        aria-label="WhatsApp"
      >
        <MessageSquare size={26} className="fill-current group-hover:rotate-6 transition-transform" />
        
        {/* Radar ping effect */}
        <span className="absolute inset-0 rounded-full bg-emerald-500 ping opacity-25 animate-ping z-[-1]" />
      </motion.a>
    </div>
  );
}
