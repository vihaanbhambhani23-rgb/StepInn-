import { ShieldCheck, Award, MapPin, Smile } from 'lucide-react';
import { motion } from 'motion/react';
import { STORE_INFO, BRANDS } from '../data';

export default function AboutView() {
  const values = [
    {
      icon: <ShieldCheck size={24} className="text-geo-black" />,
      title: "100% Genuine Retail",
      desc: "We stand as Udaipur's safe sanctuary for authentic footwear. Every single pair of Campus, Skechers, or our curated Heels and Bellies comes packed in the original cardboard packaging, complete with authentic verification labels from authorized distributorships."
    },
    {
      icon: <Award size={24} className="text-geo-black" />,
      title: "Quality Over Quantities",
      desc: "Our inventory is curated by hand. We reject brittle materials, sub-standard cushions, and flimsy arches. Only footwear that survives our strict internal checklist for durable construction and orthotic comfort makes it to our Bapu Bazar display shelfs."
    },
    {
      icon: <Smile size={24} className="text-geo-black" />,
      title: "Customer Satisfaction",
      desc: "We treat every customer who sets foot in our showroom as family. Our patient showroom assistants will bring as many sizes or models as you want to try, ensuring you leave with absolute comfort and a smile."
    },
    {
      icon: <MapPin size={24} className="text-geo-black" />,
      title: "Primacy & Convenience",
      desc: "Located on main roadside at shop number 65-66, Bapu Bazar, Opp. Airtel Office, Udaipur. Our store is exceptionally simple to reach, surrounded by major retail hubs with dedicated parking access."
    }
  ];

  return (
    <div className="bg-white min-h-screen pt-32 pb-24 font-sans text-geo-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* About Title Header Block */}
        <div className="border-b border-geo-border pb-10 mb-16 space-y-4 text-center md:text-left">
          <p className="text-neutral-400 text-[10px] font-display tracking-[0.25em] uppercase font-bold">About StepInn Footwear</p>
          <h1 className="font-display font-black text-3xl md:text-5xl text-geo-black uppercase tracking-tight">
            About Us
          </h1>
          <p className="text-neutral-500 text-sm max-w-2xl leading-relaxed">
            Discover our journey in Udaipur, Rajasthan, built upon consistent customer hospitality, high quality, and a profound understanding of anatomical comfort.
          </p>
        </div>

        {/* Narrative columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          
          {/* Photo side with dynamic style bounds */}
          <div className="relative">
            <div className="relative aspect-4/5 bg-white border border-geo-border p-4 max-w-md mx-auto shadow-xs">
              <img 
                src="https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop" 
                alt="Shoe Boutique aesthetics" 
                className="w-full h-full object-cover grayscale-0.2" 
                referrerPolicy="no-referrer"
                id="about-heritage-img"
              />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-xs p-6 border border-geo-border shadow-xs max-w-xs text-center">
                <p className="font-display text-[9px] tracking-widest text-[#a3a3a3] uppercase mb-1 font-bold">OUR CORE MOTTO</p>
                <p className="font-serif font-semibold text-lg text-geo-black italic">"Step comfortably, walk proudly, and live elegantly."</p>
              </div>
            </div>
            
            {/* Minimal line details for architectural aesthetics */}
            <div className="absolute -top-6 -left-6 w-24 h-24 border-t-2 border-l-2 border-geo-border z-[-1]" />
            <div className="absolute -bottom-6 -right-6 w-24 h-24 border-b-2 border-r-2 border-geo-border z-[-1]" />
          </div>

          {/* Core Story text columns */}
          <div className="space-y-6">
            <div className="space-y-3">
              <span className="font-display font-bold text-xs tracking-widest uppercase text-neutral-400">AUTHENTIC VALUE ADVOCATES</span>
              <h2 className="font-display font-black text-2.5xl md:text-3xl text-geo-black leading-none uppercase">
                Crafting Trust Across Every Generation of Customers
              </h2>
            </div>

            <p className="text-neutral-600 text-sm leading-relaxed">
              Founded as a modest family shoe showroom in the iconic market center of <strong>Bapu Bazar, Udaipur</strong>, StepInn Footwear was envisioned as an anti-replica zone. While large shopping malls disconnected customer service and standalone stores frequently pushed duplicate replicas, we made a pledge: <strong>only authentic product boxes directly from verified company distributors</strong>.
            </p>

            <p className="text-neutral-600 text-sm leading-relaxed">
              We understood early on that a generic shoe merely covers a foot, but a carefully selected footwear style protects your back, aligns your stride, and elevates daily confidence. Hence, we established direct supply partnerships with India's prominent active brands like <strong>Campus</strong>, global comfort leaders like <strong>Skechers</strong>, alongside dedicated releases of comfortable <strong>Heels</strong> and everyday classic <strong>Bellies</strong>.
            </p>

            <blockquote className="border-l-4 border-geo-black pl-5 py-2 italic text-xs text-neutral-500 leading-relaxed font-sans">
              "We don't focus merely on immediate retail transactions. We focus on decades-long customer relationships. When a grandfather returns to buy sneakers for his grandchild from our showroom cupboard, we consider our business successfully realized."
              <span className="block font-bold text-[10px] text-geo-black uppercase tracking-widest mt-2.5 not-italic">— Showroom Management</span>
            </blockquote>
          </div>

        </div>

        {/* Core Value Pillars Grid Block */}
        <div className="bg-[#fafafa] border border-geo-border p-10 md:p-16 mb-20 space-y-12">
          
          <div className="text-center space-y-4 max-w-xl mx-auto">
            <h2 className="font-display font-black text-2.5xl text-geo-black uppercase tracking-tight">Our Four Cornerstones of Service</h2>
            <div className="w-12 h-[3px] bg-geo-black mx-auto" />
            <p className="text-neutral-500 text-[10px] uppercase font-bold tracking-wider">A promise of absolute clarity and comfort on every purchase</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            {values.map((v, i) => (
              <div 
                key={i}
                className="bg-white border border-geo-border p-6 shadow-xs hover:shadow-sm transition-shadow flex gap-4"
              >
                <div className="shrink-0 pt-0.5">{v.icon}</div>
                <div className="space-y-2">
                  <h3 className="font-display font-black text-sm text-geo-black uppercase tracking-widest">{v.title}</h3>
                  <p className="text-xs text-neutral-500 leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Udaipur Local Pride statement banner */}
        <div className="border border-geo-border p-8 md:p-12 flex flex-col md:flex-row justify-between items-center gap-8 bg-white shadow-xs max-w-5xl mx-auto">
          <div className="space-y-2 text-center md:text-left">
            <p className="text-[10px] uppercase font-mono tracking-widest text-[#a3a3a3] font-bold">Serving the beautiful Lake City</p>
            <h3 className="font-display font-black text-lg text-geo-black uppercase">Curious to feel the materials in person?</h3>
            <p className="text-xs text-neutral-500 leading-relaxed max-w-xl">
              We welcome you to visit the physical store, experience our airy fitting benches and select your exact favorite colorways in Bapu Bazar today.
            </p>
          </div>
          <div className="shrink-0 w-full md:w-auto text-center">
            <a 
              href={`tel:${STORE_INFO.phones[0].value}`}
              className="inline-block w-full md:w-auto bg-geo-black hover:bg-neutral-800 text-white font-display text-xs tracking-widest px-8 py-4.5 transition-colors uppercase font-bold text-center"
            >
              Call Our Desk
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
