import { ArrowRight, Phone, MessageSquare, Compass, ShieldCheck, Award, ThumbsUp, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { STORE_INFO, BRANDS, REVIEWS } from '../data';

interface HomeViewProps {
  setCurrentTab: (tab: string) => void;
}

export default function HomeView({ setCurrentTab }: HomeViewProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="font-sans text-geo-black bg-white">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex flex-col justify-center pt-32 pb-20 overflow-hidden border-b border-geo-border">
        {/* Subtle grid background for high-end catalog effect */}
        <div className="absolute inset-0 grid-lines opacity-100 pointer-events-none" />
        
        {/* Soft abstract lighting/glow in side margins */}
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-neutral-100 rounded-full blur-3xl opacity-30 mix-blend-multiply" />
        <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-neutral-50 rounded-full blur-3xl opacity-20 mix-blend-multiply" />

        <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Text Intro */}
            <motion.div 
              className="lg:col-span-8 space-y-10"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-white border border-geo-border text-[9px] md:text-[10px] font-display tracking-[0.25em] text-geo-black uppercase font-bold">
                <span className="w-1.5 h-1.5 bg-geo-black animate-pulse" />
                UDAIPUR'S TRUSTED FOOTWEAR HUB
              </div>

              <div className="space-y-4">
                <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tighter text-geo-black leading-none uppercase">
                  {STORE_INFO.tagline}
                </h1>
                <p className="font-sans font-normal text-base md:text-lg text-neutral-600 max-w-2xl leading-relaxed">
                  {STORE_INFO.subtagline}. Handpicking exceptional aesthetics, original globally-trusted brands, and anatomic comfort with Udaipur's finest physical customer assistance since inception.
                </p>
              </div>

              {/* Call-to-actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <a
                  href={`tel:${STORE_INFO.phones[0].value}`}
                  className="flex items-center justify-center gap-2 bg-geo-black hover:bg-neutral-800 text-white font-display text-xs tracking-widest uppercase font-bold px-8 py-4.5 transition-colors shadow-xs group"
                  id="hero-call-now"
                >
                  <Phone size={14} />
                  <span>Call Now</span>
                  <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </a>

                <a
                  href={STORE_INFO.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 bg-white hover:bg-neutral-50 text-geo-black font-display text-xs tracking-widest uppercase font-bold px-8 py-4.5 transition-colors border border-geo-border"
                  id="hero-whatsapp-us"
                >
                  <MessageSquare size={14} className="text-emerald-600" />
                  <span>WhatsApp Us</span>
                </a>

                <a
                  href={STORE_INFO.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 bg-white hover:bg-neutral-50 text-neutral-800 font-display text-xs tracking-widest uppercase font-bold px-8 py-4.5 transition-colors border border-geo-border"
                  id="hero-get-directions"
                >
                  <Compass size={14} className="text-neutral-500" />
                  <span>Directions</span>
                </a>
              </div>

              {/* Micro specs */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-geo-border">
                <div>
                  <p className="font-display font-black text-2xl text-geo-black tracking-tight">100%</p>
                  <p className="text-[10px] uppercase tracking-wider text-neutral-500 font-bold">Authentic Stock</p>
                </div>
                <div>
                  <p className="font-display font-black text-2xl text-geo-black tracking-tight">20,000+</p>
                  <p className="text-[10px] uppercase tracking-wider text-neutral-500 font-bold">Happy Feet served</p>
                </div>
                <div>
                  <p className="font-display font-black text-2xl text-geo-black tracking-tight font-sans">4.8★</p>
                  <p className="text-[10px] uppercase tracking-wider text-neutral-500 font-bold">Patron rating</p>
                </div>
              </div>
            </motion.div>

            {/* Custom Modern Visual Art Overlay */}
            <motion.div 
              className="lg:col-span-4 lg:col-start-9 relative flex items-center justify-center"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <div className="relative aspect-[3/4] bg-white border border-geo-border p-3.5 shadow-xs max-w-[280px] sm:max-w-[310px] w-full mx-auto">
                <div className="absolute top-1.5 left-3 text-[8px] text-neutral-400 font-mono tracking-widest uppercase">STEPINN SHOWCASE</div>
                
                {/* Genuine Unsplash Footwear Photo representing elegant heels, decreased size */}
                <img 
                  src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800&auto=format&fit=crop" 
                  alt="Elegant Showcase heels" 
                  className="w-full h-full object-cover grayscale-0 block" 
                  referrerPolicy="no-referrer"
                  id="hero-highlight-img"
                />

                {/* Overlaid minimal designer badge */}
                <div className="absolute -bottom-5 -left-5 bg-geo-black text-white p-5 md:p-6 max-w-[220px] shadow-xs border border-geo-border/20 hidden sm:block">
                  <p className="font-display text-[8px] tracking-[0.25em] uppercase text-[#a3a3a3] mb-1.5 font-bold">NOW ON SHOWCASE</p>
                  <h3 className="font-display font-black text-md leading-none tracking-tight mb-2.5 uppercase">ELEGANT HEELS</h3>
                  <button 
                    onClick={() => {
                      setCurrentTab('contact');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="flex items-center gap-1.5 text-[9px] font-display uppercase tracking-widest text-[#f5f5f5] hover:text-white transition-colors font-bold cursor-pointer"
                  >
                    Inquire Sizing <ArrowRight size={10} />
                  </button>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. COMPACT VALUE INCENTIVES (HIGH END MINIMAL) */}
      <section className="bg-[#fafafa] border-b border-geo-border py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white border border-geo-border flex items-center justify-center text-geo-black shrink-0">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h4 className="font-display font-bold text-xs text-geo-black uppercase tracking-widest mb-1.5">Authentic Guarantee</h4>
                <p className="text-xs text-neutral-500 leading-relaxed">Direct partner of Campus, Skechers, Adidas, and Adda. No second-quality replicas, ever.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white border border-geo-border flex items-center justify-center text-geo-black shrink-0">
                <Award size={20} />
              </div>
              <div>
                <h4 className="font-display font-bold text-xs text-geo-black uppercase tracking-widest mb-1.5">Vast Curated Catalog</h4>
                <p className="text-xs text-neutral-500 leading-relaxed">Specially selected designs spanning sleek business formals, durable kids trainers, active sneakers and airy slip-ons.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white border border-geo-border flex items-center justify-center text-geo-black shrink-0">
                <ThumbsUp size={20} />
              </div>
              <div>
                <h4 className="font-display font-bold text-xs text-geo-black uppercase tracking-widest mb-1.5">Empathetic Assistance</h4>
                <p className="text-xs text-neutral-500 leading-relaxed">Our showroom assistants focus entirely on finding accurate sizes, arch profiles, and custom specifications for you.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED BRANDS SECTION */}
      <section className="bg-white py-24 border-b border-geo-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-display font-black text-3xl md:text-4xl text-geo-black uppercase tracking-tight">Our Curated Brands</h2>
            <div className="w-12 h-[3px] bg-geo-black mx-auto" />
            <p className="font-sans text-neutral-500 text-xs uppercase tracking-wider max-w-xl mx-auto leading-relaxed">
              StepInn brings global engineering and absolute comfort together. Browse authorized collections from the names you trust.
            </p>
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {BRANDS.map((brand) => (
              <motion.div
                key={brand.id}
                variants={itemVariants}
                className="bg-white border border-geo-border p-4.5 hover:shadow-sm hover:border-geo-black transition-all duration-350 flex flex-col justify-between group rounded-xs"
              >
                <div className="space-y-4">
                  {brand.imageUrl && (
                    <div className="aspect-[4/3] w-full overflow-hidden border border-geo-border bg-neutral-50 relative">
                      <img 
                        src={brand.imageUrl} 
                        alt={brand.name} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}
                  <div className="space-y-2">
                    <span className="font-display font-black text-lg text-geo-black block tracking-tight uppercase">
                      {brand.name}
                    </span>
                    <p className="text-xs text-neutral-500 leading-relaxed">
                      {brand.description}
                    </p>
                  </div>
                </div>
                
                <div className="pt-6">
                  <button
                    onClick={() => {
                      setCurrentTab('contact');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-[10px] font-display uppercase tracking-widest text-geo-black font-extrabold group-hover:underline transition-colors flex items-center gap-1 cursor-pointer"
                    id={`brand-learn-${brand.id}`}
                  >
                    Inquire Stock <ArrowRight size={10} />
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* 4. ABOUT STORE SECTION */}
      <section className="bg-[#fafafa] py-24 border-b border-geo-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Visual Column */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-square max-w-md mx-auto bg-white border border-geo-border p-3 shadow-xs">
                <img 
                  src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop" 
                  alt="StepInn Footwear Udaipur Showroom selection" 
                  className="w-full h-full object-cover grayscale-0.2"
                  referrerPolicy="no-referrer"
                  id="about-store-side-img"
                />
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-7 space-y-6">
              <h3 className="font-display font-bold text-neutral-400 uppercase tracking-[0.2em] text-xs">Udaipur's Footwear Hub</h3>
              <h2 className="font-display font-black text-3xl md:text-4xl text-geo-black leading-none uppercase">
                A Family Showroom Dedicated to Original Comfort
              </h2>
              <p className="text-neutral-600 text-sm leading-relaxed">
                StepInn Footwear is a highly regarded establishment situated at <strong>65-66, Bapu Bazar, Opp. Airtel Office, Udaipur, Rajasthan</strong>. For years, we have served the community as an authentic footwear destination, making quality shoes accessible to style-conscious men, women, and active young children.
              </p>
              <p className="text-neutral-600 text-sm leading-relaxed">
                We believe that every shoe tells a story. From formal events that deserve presidential leather oxfords to active tracks needing reliable shock absorption, we handpick our store inventory to suit local tastes, physical weather, and everyday ergonomic trends. Our strict focus on fixed transparent pricing, authentic manufacturer partners, and zero compromise on materials has made us Udaipur's default retail choice.
              </p>

              <div className="pt-4 flex flex-wrap gap-4">
                <button
                  onClick={() => {
                    setCurrentTab('about');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-geo-black text-white font-display text-xs tracking-widest uppercase px-6 py-4.5 hover:bg-neutral-800 transition-colors font-bold cursor-pointer"
                  id="about-learn-more"
                >
                  About Us
                </button>
                <button
                  onClick={() => {
                    setCurrentTab('location');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="border border-geo-border hover:border-geo-black text-geo-black bg-white font-display text-xs tracking-widest uppercase px-6 py-4.5 transition-colors font-bold"
                  id="about-find-location"
                >
                  Find Our Showroom
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. DYNAMIC CUSTOMER TESTIMONIALS */}
      <section className="bg-white py-24 border-b border-geo-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-display font-black text-3xl text-geo-black uppercase tracking-tight">Showroom Patron Testimonials</h2>
            <div className="w-12 h-[3px] bg-geo-black mx-auto" />
            <p className="text-neutral-400 text-[10px] tracking-widest uppercase font-bold">What our clients say about us in Udaipur</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((rev) => (
              <div 
                key={rev.id}
                className="bg-[#fafafa] border border-geo-border p-8 flex flex-col justify-between hover:border-geo-black transition-colors"
              >
                <div className="space-y-4">
                  {/* Rating Stars */}
                  <div className="flex gap-1 text-geo-black">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} size={14} className="fill-current" />
                    ))}
                  </div>
                  
                  <p className="text-neutral-600 text-xs leading-relaxed italic">
                    "{rev.comment}"
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-geo-border/50 flex justify-between items-center text-xs">
                  <span className="font-display font-bold text-geo-black uppercase tracking-widest text-[10px]">{rev.name}</span>
                  <span className="text-neutral-400 text-[10px] font-mono">{rev.date}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. PROMPT TO INQUIRE BAR */}
      <section className="bg-geo-black text-white py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
            <div className="space-y-2">
              <h3 className="font-display font-black text-2xl tracking-tighter uppercase">Need a customized fit design check?</h3>
              <p className="text-neutral-400 text-xs uppercase tracking-wider">
                Chat with a store specialist. Direct coordinate size checking, color variants querying and fast store assistance.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto shrink-0">
              <a
                href={STORE_INFO.whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="bg-emerald-605 bg-[#128c7e] hover:bg-[#25d366] font-display text-xs tracking-widest uppercase font-bold text-white px-8 py-4.5 text-center transition-colors border border-[#128c7e]"
                id="cta-whatsapp-bottom"
              >
                WhatsApp Chat
              </a>
              <button
                onClick={() => {
                  setCurrentTab('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-white hover:bg-neutral-100 font-display text-xs tracking-widest uppercase font-bold text-geo-black px-8 py-4.5 text-center transition-colors border border-transparent"
                id="cta-contact-bottom"
              >
                Inquire Now
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
