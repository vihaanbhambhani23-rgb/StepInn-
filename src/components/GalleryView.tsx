import { useState, useMemo } from 'react';
import { Search, Info, SlidersHorizontal, MessageSquare, X, Check, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SHOWCASE_PRODUCTS, GALLERY_CATEGORIES, STORE_INFO } from '../data';
import { ProductItem } from '../types';

export default function GalleryView() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [selectedSize, setSelectedSize] = useState<number | null>(8); // Default most common shoe size 8

  // Filter logic
  const filteredProducts = useMemo(() => {
    return SHOWCASE_PRODUCTS.filter((product) => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch = 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Premium prefilled WhatsApp URL builder
  const getWhatsAppInquiryUrl = (product: ProductItem, size: number | null) => {
    const sizeText = size ? ` in size ${size} (UK/India)` : '';
    const text = `Hi StepInn Footwear, I viewed your online showcase and I'm interested in checking the stock availability for "${product.name}"${sizeText}. Could you please advise if this is currently available at your Bapu Bazar showroom? Thank you!`;
    return `https://wa.me/919983488116?text=${encodeURIComponent(text)}`;
  };

  const availableSizes = [6, 7, 8, 9, 10, 11];

  return (
    <div className="bg-white min-h-screen pt-32 pb-24 font-sans text-geo-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Gallery Title Block */}
        <div className="border-b border-geo-border pb-10 mb-12 space-y-4">
          <p className="text-neutral-400 text-[10px] font-display tracking-[0.25em] uppercase font-bold">StepInn Curated Catalog</p>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div className="space-y-2">
              <h1 className="font-display font-black text-3xl md:text-5xl text-geo-black uppercase tracking-tight">
                Our Collections
              </h1>
              <p className="text-neutral-500 text-sm max-w-2xl leading-relaxed">
                Explore our premium authorized showroom lineup. Find high-cushion trainers, pristine leather formals, outdoor adventure sandals, and playful kids footwear.
              </p>
            </div>

            {/* Quick alert about how to purchase */}
            <div className="bg-[#fafafa] border border-geo-border p-5 max-w-sm text-xs text-neutral-600 flex items-start gap-3">
              <Info size={16} className="text-geo-black shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong>Showroom Showcase:</strong> We sell directly through our Bapu Bazar, Udaipur store. Click on any shoe card to verify sizes or check live availability via WhatsApp instantly.
              </p>
            </div>
          </div>
        </div>

        {/* Search and Filters Controls */}
        <div className="mb-10 space-y-6">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            {/* Search Input block */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
              <input
                type="text"
                placeholder="Search by brand, category, style (e.g. Campus, Oxford)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-14 py-3.5 border border-geo-border focus:border-geo-black focus:outline-hidden text-sm bg-white transition-colors uppercase font-bold text-xs tracking-wider placeholder:text-neutral-300"
                id="search-shoe-input"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] text-neutral-400 hover:text-geo-black font-extrabold tracking-widest uppercase"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Total items stats counter */}
            <div className="flex items-center gap-2 text-[10px] text-neutral-400 font-bold uppercase tracking-widest self-end md:self-auto py-2">
              <SlidersHorizontal size={14} className="text-neutral-400" />
              <span>Showing {filteredProducts.length} of {SHOWCASE_PRODUCTS.length} curated designs</span>
            </div>
          </div>

          {/* Categories Scrollable Tabs */}
          <div className="flex flex-wrap gap-2.5 border-b border-geo-border pb-6">
            {GALLERY_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`filter-${cat.id}`}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-5 py-3 text-[10px] font-display font-bold uppercase tracking-widest transition-colors cursor-pointer ${
                    isActive 
                      ? 'bg-geo-black text-white shadow-xs' 
                      : 'bg-white text-neutral-500 hover:text-geo-black border border-geo-border'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty state conditional renderer */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-24 bg-white border border-dashed border-geo-border">
            <p className="text-neutral-400 text-xs uppercase tracking-widest font-bold mb-4">No footwear matching your search details or category filters.</p>
            <button
              onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              className="text-[10px] font-display uppercase tracking-widest text-geo-black font-extrabold underline"
              id="reset-gallery-filters"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* Products Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <motion.div
              layout
              key={product.id}
              className="group bg-white border border-geo-border hover:border-geo-black shadow-xs hover:shadow-sm transition-all duration-300 flex flex-col justify-between"
              id={`product-card-${product.id}`}
            >
              {/* Product Card Image Container */}
              <div 
                className="relative overflow-hidden aspect-square bg-[#fafafa] border-b border-geo-border cursor-pointer animate-fade-in"
                onClick={() => setSelectedProduct(product)}
              >
                {/* Float Category Tag */}
                <span className="absolute top-3 left-3 z-10 bg-white text-geo-black text-[9px] uppercase tracking-widest px-2.5 py-1 font-bold border border-geo-border">
                  {product.categoryLabel}
                </span>

                {/* Highly Desirable specific tag */}
                {product.tag && (
                  <span className="absolute top-3 right-3 z-10 bg-geo-black text-white text-[9px] uppercase tracking-widest px-2.5 py-1 font-bold italic">
                    {product.tag}
                  </span>
                )}

                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Hover overlay quick peek */}
                <div className="absolute inset-0 bg-neutral-900/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-geo-black border border-geo-border font-display text-[10px] tracking-widest uppercase px-4 py-3 font-bold shadow-xs">
                    View Specifications
                  </span>
                </div>
              </div>

              {/* Product Info Block */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-[9px] uppercase font-mono tracking-widest text-[#a3a3a3] font-bold">
                      {product.brand}
                    </span>
                    {product.priceRange && (
                      <span className="text-[10px] font-bold text-neutral-500 tracking-wider uppercase font-display">
                        {product.priceRange}
                      </span>
                    )}
                  </div>
                  
                  <h3 
                    onClick={() => setSelectedProduct(product)}
                    className="font-display font-bold text-base text-geo-black tracking-tight group-hover:text-black line-clamp-1 block cursor-pointer uppercase"
                  >
                    {product.name}
                  </h3>
                  
                  <p className="text-xs text-neutral-500 leading-relaxed line-clamp-2">
                    {product.description}
                  </p>
                </div>

                {/* Direct Action */}
                <div className="pt-2 flex gap-2">
                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="flex-1 bg-white hover:bg-[#fafafa] text-geo-black py-3 text-[10px] font-display tracking-widest uppercase transition-colors text-center border border-geo-border font-bold cursor-pointer"
                    id={`view-details-btn-${product.id}`}
                  >
                    Details
                  </button>
                  <a
                    href={getWhatsAppInquiryUrl(product, null)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-shrink-0 bg-geo-black hover:bg-emerald-600 text-white p-3.5 transition-colors flex items-center justify-center group/wa"
                    title="Inquire on WhatsApp"
                    id={`wa-inquire-${product.id}`}
                  >
                    <MessageSquare size={13} className="group-hover/wa:rotate-6 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Banner reminding customer of visit */}
        <div className="mt-20 bg-[#fafafa] border border-geo-border p-8 md:p-12 text-center max-w-4xl mx-auto space-y-5">
          <h3 className="font-display font-black text-xl text-geo-black uppercase tracking-tight">Looking for a specific model or custom size?</h3>
          <p className="text-neutral-500 text-xs max-w-lg mx-auto leading-relaxed">
            Since our physical catalog is extremely vast and updates daily with fresh premium seasonal stock, we encourage writing to us or dropping by our physical Udaipur showroom directly.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row justify-center gap-4">
            <a href={`tel:${STORE_INFO.phones[0].value}`} className="bg-geo-black text-white font-display text-xs px-6 py-4 tracking-widest uppercase font-bold text-center">
              Call Showroom
            </a>
            <a href={STORE_INFO.whatsappLink} target="_blank" rel="noreferrer" className="bg-emerald-600 bg-[#128c7e] hover:bg-[#25d366] text-white font-display text-xs px-6 py-4 tracking-widest uppercase flex items-center justify-center gap-1 font-bold text-center">
              WhatsApp Custom Support
            </a>
          </div>
        </div>

      </div>

      {/* RETAIL PRODUCT INFORMATION MODAL DETAIL VIEW */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            {/* Dark background overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 bg-neutral-950/70 backdrop-blur-xs"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 15 }}
              className="bg-white border border-geo-border max-w-3xl w-full relative shadow-sm overflow-hidden z-10"
              id="shoe-detail-modal"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-20 w-8 h-8 bg-white border border-geo-border text-geo-black hover:bg-[#fafafa] flex items-center justify-center cursor-pointer font-bold"
                id="close-modal-btn"
                aria-label="Close details"
              >
                <X size={15} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Large Photo block */}
                <div className="relative aspect-square bg-[#fafafa] border-r border-geo-border">
                  <img
                    src={selectedProduct.imageUrl}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  
                  <span className="absolute bottom-4 left-4 bg-geo-black text-white text-[9px] uppercase tracking-widest px-3 py-1 font-bold">
                    {selectedProduct.brand} Original
                  </span>
                </div>

                {/* specifications details and WhatsApp actions */}
                <div className="p-6 md:p-8 flex flex-col justify-between">
                  <div className="space-y-5">
                    <div>
                      <span className="text-[9px] font-mono tracking-widest uppercase text-neutral-400 block mb-1 font-bold">
                        {selectedProduct.categoryLabel}
                      </span>
                      <h2 className="font-display font-black text-xl md:text-2xl text-geo-black tracking-tight uppercase leading-none">
                        {selectedProduct.name}
                      </h2>
                    </div>

                    <p className="text-neutral-510 text-xs text-neutral-500 leading-relaxed">
                      {selectedProduct.description}
                    </p>

                    {/* Highly premium specs checklist */}
                    <div className="space-y-1.5 bg-[#fafafa] border border-geo-border p-4 text-[11px] text-neutral-600 font-bold uppercase tracking-wider">
                      <div className="flex items-center gap-2">
                        <Check size={12} className="text-geo-black" />
                        <span>Fixed genuine rate guarantee</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check size={12} className="text-geo-black" />
                        <span>Original brand packaging box</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check size={12} className="text-geo-black" />
                        <span>Try-on fitting helper at Bapu Bazar</span>
                      </div>
                    </div>

                    {/* Interactive size selector simulation */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-wider">
                        <span className="font-display text-geo-black">Size Availability (UK/India)</span>
                        <span className="text-neutral-400">Selected: {selectedSize}</span>
                      </div>
                      
                      <div className="grid grid-cols-6 gap-2">
                        {availableSizes.map((sz) => {
                          const isSelectedSize = selectedSize === sz;
                          return (
                            <button
                              key={sz}
                              onClick={() => setSelectedSize(sz)}
                              className={`py-2 text-[10px] font-display text-center transition-colors font-bold cursor-pointer border ${
                                isSelectedSize 
                                  ? 'bg-geo-black text-white border-geo-black' 
                                  : 'bg-white text-neutral-500 hover:text-geo-black border-geo-border'
                              }`}
                              id={`size-btn-${sz}`}
                            >
                              {sz}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Submit WhatsApp Size inquiry */}
                  <div className="pt-6 mt-6 border-t border-geo-border">
                    <a
                      href={getWhatsAppInquiryUrl(selectedProduct, selectedSize)}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full bg-emerald-600 bg-[#128c7e] hover:bg-[#25d366] text-white py-3.5 px-4 font-display text-xs tracking-widest uppercase font-bold transition-all inline-flex items-center justify-center gap-2 border border-[#128c7e]"
                      id="modal-wa-submit-btn"
                    >
                      <MessageSquare size={14} />
                      <span>Inquire stock for size {selectedSize}</span>
                      <ArrowRight size={12} />
                    </a>
                    
                    <p className="text-[9px] uppercase tracking-wider text-center text-neutral-400 mt-2.5 font-bold">
                      Redirects to live showroom support with specifications.
                    </p>
                  </div>

                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
