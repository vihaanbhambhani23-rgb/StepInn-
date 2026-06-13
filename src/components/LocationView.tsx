import { MapPin, Compass, Phone, MessageSquare, Clock, Landmark, Navigation2 } from 'lucide-react';
import { motion } from 'motion/react';
import { STORE_INFO } from '../data';

export default function LocationView() {
  const directionsTips = [
    {
      landmark: "From Surajpole Circle",
      desc: "Drive straight towards Bapu Bazar Road. After about 300 meters, look closely towards your right-hand side. StepInn Footwear is prominently situated at shop number 65-66, perfectly visible from the main street."
    },
    {
      landmark: "From Delhi Gate Circle",
      desc: "Take the Bapu Bazar exit heading south-east. Proceed through the bustling market strip. Our showroom sits comfortably on the left-hand side, directly opposite the famous Bapu Bazar shopper parking lot."
    }
  ];

  return (
    <div className="bg-white min-h-screen pt-32 pb-24 font-sans text-geo-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Title Block */}
        <div className="border-b border-geo-border pb-10 mb-12 space-y-4">
          <p className="text-neutral-400 text-[10px] font-display tracking-[0.25em] uppercase font-bold">StepInn Showroom Address</p>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div className="space-y-2">
              <h1 className="font-display font-black text-3xl md:text-5xl text-geo-black uppercase tracking-tight">
                Find Our Showroom
              </h1>
              <p className="text-neutral-500 text-sm max-w-2xl leading-relaxed">
                StepInn Footwear is conveniently located on the primary shopping street of Bapu Bazar, Udaipur, Rajasthan. Drop by to explore or buy.
              </p>
            </div>

            {/* Quick map action buttons */}
            <div className="flex flex-wrap gap-2 w-full md:w-auto">
              <a
                href={STORE_INFO.googleMapsDirectionsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 md:flex-initial text-center bg-geo-black hover:bg-neutral-800 text-white font-display text-xs tracking-widest uppercase font-bold px-6 py-4.5 transition-colors flex items-center justify-center gap-2 shadow-xs"
                id="main-open-maps-directions"
              >
                <Navigation2 size={14} />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>
        </div>

        {/* Dynamic Map and Side Information Panel Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mb-16">
          
          {/* Column 1: Embedded IFrame (7 spans of grid) */}
          <div className="lg:col-span-7 bg-[#fafafa] border border-geo-border p-2 min-h-[400px] md:min-h-[500px] flex flex-col justify-between">
            <div className="w-full h-full relative aspect-video lg:aspect-auto">
              <iframe
                title="StepInn Footwear Udaipur Google Maps Pin"
                src={STORE_INFO.locationEmbeddingUrl}
                className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-300 min-h-[380px] lg:min-h-[480px]"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                id="embedded-google-maps"
              />
            </div>
          </div>

          {/* Column 2: Specific visual address details and hours cards (5 spans of grid) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Store details component */}
            <div className="bg-geo-black text-white p-8 md:p-10 space-y-6 flex-1 border border-geo-border/20">
              <div className="space-y-2">
                <span className="text-neutral-400 font-mono text-[9px] tracking-widest uppercase block font-bold">Store Location Details</span>
                <h3 className="font-display font-black text-xl uppercase tracking-widest">StepInn Footwear, Udaipur</h3>
              </div>

              <div className="space-y-4 text-sm text-neutral-300">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-white shrink-0 mt-1" />
                  <p className="leading-relaxed text-xs uppercase font-semibold tracking-wider">
                    65-66, Bapu Bazar, <br />
                    Opp. Airtel Office, <br />
                    Udaipur, Rajasthan, India <br />
                    Pin Code: 313001
                  </p>
                </div>

                <div className="h-px bg-neutral-800" />

                <div className="flex items-center gap-3">
                  <Clock size={16} className="text-white shrink-0" />
                  <div>
                    <p className="font-bold text-xs uppercase tracking-widest">{STORE_INFO.openingHours}</p>
                    <p className="text-[11px] text-neutral-400 uppercase tracking-wider font-bold">All sizes and showroom catalog items on display</p>
                  </div>
                </div>
              </div>

              {/* Instant telephone calls and messages panel */}
              <div className="pt-6 border-t border-neutral-800 grid grid-cols-2 gap-3">
                <a
                  href={`tel:${STORE_INFO.phones[0].value}`}
                  className="bg-white/10 hover:bg-white hover:text-[#1a1a1a] transition-colors text-center font-display text-[10px] tracking-widest uppercase py-3.5 font-bold"
                  id="loc-call-anchor"
                >
                  <Phone size={12} className="inline mr-1" /> Call Store
                </a>
                <a
                  href={STORE_INFO.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-emerald-600 bg-[#128c7e] hover:bg-[#25d366] text-white transition-colors text-center font-display text-[10px] tracking-widest uppercase py-3.5 font-bold border border-[#128c7e]"
                  id="loc-wa-anchor"
                >
                  <MessageSquare size={12} className="inline mr-1" /> WhatsApp
                </a>
              </div>
            </div>

            {/* Travel helpers landmark suggestions */}
            <div className="bg-[#fafafa] border border-geo-border p-8">
              <div className="flex items-center gap-2 mb-4">
                <Landmark size={18} className="text-geo-black" />
                <h4 className="font-display font-bold text-[10px] uppercase tracking-widest text-geo-black">
                  Landmark Navigation Tips
                </h4>
              </div>

              <div className="space-y-4 text-xs text-neutral-600 leading-relaxed">
                {directionsTips.map((tip, idx) => (
                  <div key={idx} className="space-y-1">
                    <p className="font-bold text-geo-black flex items-center gap-1.5 uppercase text-[10px] tracking-wider">
                      <Compass size={12} className="text-neutral-400" />
                      {tip.landmark}
                    </p>
                    <p>{tip.desc}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Small aesthetic safety card */}
        <div className="bg-[#fafafa] border-l-4 border-geo-black p-6 text-neutral-700 text-xs leading-relaxed max-w-4xl mx-auto uppercase font-bold tracking-wider">
          We recommended calling or dropsourcing a direct size inquiry before arriving if you are commuting from far-off districts like Rajsamand, Chittorgarh, or Dungarpur. Our showroom desk can check physical size shelves for you in advance!
        </div>

      </div>
    </div>
  );
}
