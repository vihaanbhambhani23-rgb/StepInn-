import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppFloating from './components/WhatsAppFloating';
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import LocationView from './components/LocationView';
import ContactView from './components/ContactView';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');

  const renderActiveView = () => {
    switch (currentTab) {
      case 'home':
        return <HomeView setCurrentTab={setCurrentTab} />;
      case 'about':
        return <AboutView />;
      case 'location':
        return <LocationView />;
      case 'contact':
        return <ContactView />;
      default:
        return <HomeView setCurrentTab={setCurrentTab} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900 selection:bg-neutral-950 selection:text-white" id="app-root">
      {/* Absolute top navbar */}
      <Header currentTab={currentTab} setCurrentTab={setCurrentTab} />

      {/* Main core transitions area */}
      <main className="flex-grow relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer Segment */}
      <Footer setCurrentTab={setCurrentTab} />

      {/* Sticky Premium Actions */}
      <WhatsAppFloating />
    </div>
  );
}
