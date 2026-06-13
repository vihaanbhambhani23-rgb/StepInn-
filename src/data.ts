import { Brand, ProductItem, Review, FaqItem } from './types';

export const STORE_INFO = {
  name: 'StepInn Footwear',
  tagline: 'Step Into Style with StepInn Footwear',
  subtagline: 'Premium Footwear for Men, Women & Kids',
  address: '65-66, Bapu Bazar, Opp. Airtel Office, Udaipur, Rajasthan, India, 313001',
  locationEmbeddingUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3628.261971775796!2d73.6934372758999!3d24.579198756193566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3967e560f64dc467%3A0xe9f7831d683bf1e0!2sBapu%20Bazar%2C%20Udaipur%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1718258000000!5m2!1sen!2sin',
  googleMapsDirectionsUrl: 'https://maps.google.com/?q=65-66,+Bapu+Bazar,+Udaipur,+Rajasthan',
  phones: [
    { display: '+91 99834 88116', value: '+919983488116', formatted: '919983488116' },
    { display: '+91 95095 77320', value: '+919509577320', formatted: '919509577320' }
  ],
  emails: [
    'vihaanbhambhani23@gmail.com',
    'ajuu80@yahoo.co.in'
  ],
  whatsappLink: 'https://wa.me/919983488116?text=Hello%20StepInn%20Footwear%20Udaipur%21%20I%20am%20inquiring%20about%20your%20footwear%20styles%2C%20sizes%20and%20stock%20availability%20at%20your%20showroom.%20Please%20assist%20me%20with%20this%20inquiry%21',
  openingHours: 'Mon - Sat: 11:00 AM - 9:30 PM | Sun: 11:00 AM - 7:00 PM'
};

export const BRANDS: Brand[] = [
  {
    id: 'campus',
    name: 'Campus',
    description: 'India\'s leading, energetic sports and activewear brand offering top-tier cushion technology for everyday agility.',
    imageUrl: '/src/assets/images/campus_shoes_1781361407722.jpg',
    style: 'border-l-2 border-orange-500 pl-4'
  },
  {
    id: 'skechers',
    name: 'Skechers',
    description: 'Global pioneer in comfort footwear with award-winning air-cooled memory foam insoles and athletic performance designs.',
    imageUrl: '/src/assets/images/skechers_shoes_1781361390412.jpg',
    style: 'border-l-2 border-blue-600 pl-4'
  },
  {
    id: 'heels',
    name: 'Heels',
    description: 'Sleek premium stilettos, stylish block heels, and party-wear sandals meticulously balanced for absolute allure and comfort.',
    imageUrl: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop',
    style: 'border-l-2 border-amber-600 pl-4'
  },
  {
    id: 'bellies',
    name: 'Bellies & Flats',
    description: 'Graceful ballerinas, premium office loafers, and cushioned flat bellies crafted for style, versatility, and everyday walkability.',
    imageUrl: '/src/assets/images/bellies_shoes_1781361560113.jpg',
    style: 'border-l-2 border-purple-500 pl-4'
  },
  {
    id: 'other-brands',
    name: 'Leading Brands',
    description: 'We also stock handpicked genuine releases from Nike, Puma, Sparx, Reebok, and other trusted regional partners.',
    imageUrl: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?q=80&w=600&auto=format&fit=crop',
    style: 'border-l-2 border-neutral-400 pl-4'
  }
];

export const GALLERY_CATEGORIES = [
  { id: 'all', name: 'All Collection' },
  { id: 'men', name: 'Men\'s Footwear' },
  { id: 'women', name: 'Women\'s Footwear' },
  { id: 'kids', name: 'Kids\' Footwear' },
  { id: 'sports', name: 'Sports Shoes' },
  { id: 'casual', name: 'Casual Shoes' },
  { id: 'sandals', name: 'Sandals & Slippers' }
];

export const SHOWCASE_PRODUCTS: ProductItem[] = [
  // Men
  {
    id: 'm1',
    name: 'Presidential Leather Oxford',
    category: 'men',
    categoryLabel: 'Men\'s Footwear',
    brand: 'Premium Craft',
    imageUrl: 'https://images.unsplash.com/photo-1486308512493-ae6a1e536278?q=80&w=600&auto=format&fit=crop',
    priceRange: 'Premium Formal Collection',
    description: 'Meticulously crafted original top-grain leather oxfords featuring sleek minimalist curves, breathable premium inner lining, and durable soles. Ideal for high-stakes business and wedding affairs.',
    tag: 'Bestseller'
  },
  {
    id: 'm2',
    name: 'Urban Suede Handcrafted Derby',
    category: 'men',
    categoryLabel: 'Men\'s Footwear',
    brand: 'Classics',
    imageUrl: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?q=80&w=600&auto=format&fit=crop',
    priceRange: 'Smart Casual Collection',
    description: 'Smooth suede leather with reinforced stitched welts and responsive insole comfort. Perfectly bridges the gap between formal sharp and weekend relax.',
    tag: 'New'
  },
  // Women
  {
    id: 'w1',
    name: 'Elysian Crimson Stiletto Heels',
    category: 'women',
    categoryLabel: 'Women\'s Footwear',
    brand: 'Elite Showroom',
    imageUrl: 'https://images.unsplash.com/photo-1596702994290-9f490a22afb2?q=80&w=600&auto=format&fit=crop',
    priceRange: 'Exclusive Partywear',
    description: 'Exquisite, high-definition crimson tone heels designed with a perfectly balanced arch and comfort-focused heel cup to support effortless elegance all night.',
    tag: 'Trending'
  },
  {
    id: 'w2',
    name: 'Pastel Orchid Comfort Trainers',
    category: 'women',
    categoryLabel: 'Women\'s Footwear',
    brand: 'Skechers',
    imageUrl: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop',
    priceRange: 'Athleisure Comfort',
    description: 'Featherlight pastel athletic shoes utilizing air-cooled memory foam cushioning for women on the move. Exceptional breathability and arch alignment.',
    tag: 'Highly Rated'
  },
  // Kids
  {
    id: 'k1',
    name: 'Junior Bolt Active Trainers',
    category: 'kids',
    categoryLabel: 'Kids\' Footwear',
    brand: 'Campus Kids',
    imageUrl: 'https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?q=80&w=600&auto=format&fit=crop',
    priceRange: 'Comfort Kidswear',
    description: 'Vibrant, high-elasticity knit upper block engineered to endure playgrounds. High traction honeycomb base layout ensures steady steps and playful jumps.',
    tag: 'Kid Highlight'
  },
  {
    id: 'k2',
    name: 'Soft-Step Double Strap Sandals',
    category: 'kids',
    categoryLabel: 'Kids\' Footwear',
    brand: 'Campus Kids',
    imageUrl: 'https://images.unsplash.com/photo-1508609349937-5ee4cb7e9e35?q=80&w=600&auto=format&fit=crop',
    priceRange: 'Daily Wear Collection',
    description: 'Water-friendly, flexible strap slip-ons with adjustable ankle buckles. Provides maximum stability for fast-growing tender feet.',
    tag: 'Summer Special'
  },
  // Sports
  {
    id: 's1',
    name: 'Max-Speed Air-Cool Running',
    category: 'sports',
    categoryLabel: 'Sports Shoes',
    brand: 'Skechers',
    imageUrl: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?q=80&w=600&auto=format&fit=crop',
    priceRange: 'Premium Sports Range',
    description: 'Dynamic shock-absorbing midsole combined with a lightweight woven mesh top. Responds fluidly to rapid foot expansions and high kinetic impacts.',
    tag: 'Elite Sports'
  },
  {
    id: 's2',
    name: 'Astroneo Hyperspeed Cushion',
    category: 'sports',
    categoryLabel: 'Sports Shoes',
    brand: 'Campus',
    imageUrl: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?q=80&w=600&auto=format&fit=crop',
    priceRange: 'Premium Sports Range',
    description: 'Precision engineered synthetic fiber sports runners with non-marking rubber outsoles. Enhances grip across multi-terrain gymnasiums and track fields.',
    tag: 'New Launch'
  },
  // Casual
  {
    id: 'c1',
    name: 'Neon Retro Low-Top Canvas',
    category: 'casual',
    categoryLabel: 'Casual Shoes',
    brand: 'Campus',
    imageUrl: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?q=80&w=600&auto=format&fit=crop',
    priceRange: 'Premium Casuals',
    description: 'Timeless retro aesthetic styled with dual ventilation vents and premium vulcanized canvas detailing. Merges street comfort effortlessly with daily aesthetics.',
    tag: 'Must Have'
  },
  {
    id: 'c2',
    name: 'Minimal Coffee Slip-On Loafers',
    category: 'casual',
    categoryLabel: 'Casual Shoes',
    brand: 'Premium Select',
    imageUrl: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?q=80&w=600&auto=format&fit=crop',
    priceRange: 'Bespoke Casuals',
    description: 'Slip resistance combined with highly curated minimalist stitch design. Experience custom luxury sock-less wear with no blister hazard.',
    tag: 'Classic'
  },
  // Sandals & Slippers
  {
    id: 'sd1',
    name: 'Slide-On Ergonomic Eva Cushion',
    category: 'sandals',
    categoryLabel: 'Sandals & Slippers',
    brand: 'Comfort Walk',
    imageUrl: 'https://images.unsplash.com/photo-1603487212947-7ec129fc414a?q=80&w=600&auto=format&fit=crop',
    priceRange: 'Durables Range',
    description: 'Anatomically molded arch support footbed and flexible upper strap. Completely dust and splash resistant, designed specifically for comfort inside and outside homes.',
    tag: 'Everyday Hero'
  },
  {
    id: 'sd2',
    name: 'Leather Strap Urban Gladiator Sandals',
    category: 'sandals',
    categoryLabel: 'Sandals & Slippers',
    brand: 'Modern Style',
    imageUrl: 'https://images.unsplash.com/photo-1605733513597-a8f8d410fe3c?q=80&w=600&auto=format&fit=crop',
    priceRange: 'Premium Comfort Sandals',
    description: 'Rich dark espresso handwoven leather straps bound with anti-slide modern metallic buckles. Keeps feet perfectly aerated while retaining heavy walk support.',
    tag: 'Premium Touch'
  }
];

export const FAQS: FaqItem[] = [
  {
    question: 'Where is StepInn Footwear located?',
    answer: 'We are situated in the heart of Udaipur at shop number 65-66, Bapu Bazar. It is a highly central and convenient location, extremely easy to reach from any part of the city.'
  },
  {
    question: 'Do you carry genuine authorized stock from leading brands like Skechers and Campus?',
    answer: 'Absolutely. We pride ourselves on being a trusted destination. All products from brands like Skechers, Campus, as well as our customized and curated collections of heels, bellies, and premium labels are 100% authentic, sourced directly from verified manufacturers with original quality assurances.'
  },
  {
    question: 'Can I purchase shoes online through your website?',
    answer: 'This website is a curated digital showroom. We do not support online payment or direct shipping. However, you can explore our latest collection here, click the WhatsApp button to check stock size availability, and visit our store in Bapu Bazar to find your perfect fit.'
  },
  {
    question: 'What payment modes do you accept at the physical showroom?',
    answer: 'We support all modern payment choices, including UPI (Google Pay, PhonePe, Paytm), credit cards, debit cards, and traditional cash transactions.'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev1',
    name: 'Arpit Mehta',
    rating: 5,
    comment: 'The collection here is outstanding! I bought a pair of Skechers and the comfort is unmatched. Highly professional staff and original products in Udaipur.',
    date: '3 weeks ago'
  },
  {
    id: 'rev2',
    name: 'Sneha Vyas',
    rating: 5,
    comment: 'Great multi-brand showroom in Bapu Bazar. I found exactly what I needed for my kids and myself. Real brands, reasonable fixed rates, and amazing service.',
    date: '1 month ago'
  },
  {
    id: 'rev3',
    name: 'Vikram Singh',
    rating: 5,
    comment: 'Excellent customer hospitality. They patiently guided me through multiple sizes until I was completely satisfied. Reliable and genuine footwear store.',
    date: '2 months ago'
  }
];
