/* ============================================================
   TradeMart — Simulated Marketplace Data
   Realistic B2B marketplace data for demo purposes
   ============================================================ */

const TM_DATA = {
  /* ---- Categories ---- */
  categories: [
    { id: 1, name: 'Electronics', icon: '⚡', slug: 'electronics', count: 2840, color: '#3B82F6', subcategories: ['Consumer Electronics', 'Components', 'LED Lighting', 'Cables & Connectors', 'Batteries', 'Smart Devices'] },
    { id: 2, name: 'Fashion & Textiles', icon: '👔', slug: 'fashion-textiles', count: 3520, color: '#EC4899', subcategories: ['Fabrics', 'Ready-made Garments', 'Accessories', 'Footwear', 'Home Textiles', 'Industrial Textiles'] },
    { id: 3, name: 'Machinery', icon: '⚙️', slug: 'machinery', count: 1650, color: '#8B5CF6', subcategories: ['CNC Machines', 'Packaging Machinery', 'Textile Machinery', 'Food Processing', 'Construction Equipment', 'Industrial Pumps'] },
    { id: 4, name: 'Furniture', icon: '🪑', slug: 'furniture', count: 1280, color: '#F59E0B', subcategories: ['Office Furniture', 'Home Furniture', 'Hotel Furniture', 'Outdoor Furniture', 'Storage Solutions', 'Custom Furniture'] },
    { id: 5, name: 'Industrial Equipment', icon: '🏭', slug: 'industrial-equipment', count: 980, color: '#10B981', subcategories: ['Safety Equipment', 'Power Tools', 'Welding Equipment', 'Measuring Instruments', 'Material Handling', 'Lab Equipment'] },
    { id: 6, name: 'Packaging', icon: '📦', slug: 'packaging', count: 2100, color: '#6366F1', subcategories: ['Corrugated Boxes', 'Plastic Containers', 'Glass Bottles', 'Labels & Tags', 'Flexible Packaging', 'Wooden Pallets'] },
    { id: 7, name: 'Automotive Parts', icon: '🚗', slug: 'automotive-parts', count: 1890, color: '#EF4444', subcategories: ['Engine Parts', 'Body Parts', 'Electrical Components', 'Filters', 'Brakes', 'Tyres & Wheels'] },
    { id: 8, name: 'Home & Lifestyle', icon: '🏠', slug: 'home-lifestyle', count: 2450, color: '#14B8A6', subcategories: ['Kitchen & Dining', 'Bath & Body', 'Decor', 'Garden & Outdoor', 'Cleaning Supplies', 'Storage'] },
  ],

  /* ---- Products ---- */
  products: [
    {
      id: 1, name: 'Industrial LED Panel Light 40W — Bulk Pack', category: 'Electronics', categoryId: 1,
      condition: 'excess', price: 285, mrp: 450, moq: 500, available: 12000, unit: 'pieces',
      supplier: { name: 'Luminex Industries Pvt. Ltd.', location: 'Delhi, India', verified: true, rating: 4.7, reviews: 128, years: 12 },
      discount: 37, image: '', sku: 'LX-LED-40W-BLK', description: 'High-quality 40W LED panel lights suitable for commercial and industrial spaces. Excess production from Q4 order cancellation. CE and BIS certified.',
      specs: { Wattage: '40W', 'Color Temperature': '6500K', Lumens: '4000 lm', Lifespan: '50,000 hrs', Voltage: '220-240V', Certification: 'BIS, CE' },
      tags: ['LED', 'Industrial', 'Bulk', 'Excess Stock'],
    },
    {
      id: 2, name: 'Premium Cotton Fabric — White (120 GSM)', category: 'Fashion & Textiles', categoryId: 2,
      condition: 'dead-stock', price: 95, mrp: 160, moq: 1000, available: 45000, unit: 'meters',
      supplier: { name: 'Rajesh Textiles & Co.', location: 'Surat, India', verified: true, rating: 4.5, reviews: 89, years: 25 },
      discount: 41, image: '', sku: 'RT-COT-120-WH', description: 'Premium quality 100% cotton fabric, ideal for shirts and garments. Dead stock from seasonal overproduction. Lab tested for color fastness.',
      specs: { Material: '100% Cotton', GSM: '120', Width: '58 inches', Weave: 'Plain', Finish: 'Mercerized', 'Color Fastness': 'Grade 4-5' },
      tags: ['Cotton', 'Fabric', 'Textile', 'Dead Stock'],
    },
    {
      id: 3, name: 'CNC Vertical Milling Machine — VMC 850', category: 'Machinery', categoryId: 3,
      condition: 'new', price: 1850000, mrp: 2400000, moq: 1, available: 8, unit: 'units',
      supplier: { name: 'Bharat Machine Tools Ltd.', location: 'Rajkot, India', verified: true, rating: 4.8, reviews: 45, years: 30 },
      discount: 23, image: '', sku: 'BMT-VMC-850', description: 'Brand new CNC Vertical Milling Center with Fanuc controller. Overproduction units from export order. Full warranty applicable.',
      specs: { 'Table Size': '850×500mm', 'Spindle Speed': '8000 RPM', Controller: 'Fanuc 0i-MF', 'Tool Magazine': '24 Tools', Power: '11 kW', Weight: '5200 kg' },
      tags: ['CNC', 'Milling', 'Heavy Machinery', 'New'],
    },
    {
      id: 4, name: 'Ergonomic Office Chair — Mesh Back (Box of 20)', category: 'Furniture', categoryId: 4,
      condition: 'excess', price: 3800, mrp: 5500, moq: 20, available: 2400, unit: 'pieces',
      supplier: { name: 'ComfortPro Seating Solutions', location: 'Mumbai, India', verified: true, rating: 4.6, reviews: 67, years: 15 },
      discount: 31, image: '', sku: 'CPS-ERG-MESH-20', description: 'Premium ergonomic office chairs with adjustable lumbar support and mesh back. Excess stock from corporate bulk order.',
      specs: { 'Seat Material': 'HD Foam', 'Back Material': 'Mesh', 'Max Weight': '120 kg', 'Adjustable Height': 'Yes', 'Armrest': 'Adjustable', 'Warranty': '3 Years' },
      tags: ['Office Chair', 'Ergonomic', 'Bulk', 'Furniture'],
    },
    {
      id: 5, name: 'Industrial Safety Helmet — IS 2925 Certified', category: 'Industrial Equipment', categoryId: 5,
      condition: 'new', price: 145, mrp: 280, moq: 200, available: 50000, unit: 'pieces',
      supplier: { name: 'SafeGuard PPE Industries', location: 'Ahmedabad, India', verified: true, rating: 4.4, reviews: 203, years: 18 },
      discount: 48, image: '', sku: 'SG-HELM-IS2925', description: 'IS 2925 certified industrial safety helmets with ratchet adjustment. Available in white, yellow, and blue. Overproduction clearance.',
      specs: { Standard: 'IS 2925', Material: 'HDPE', Suspension: '6-point', Adjustment: 'Ratchet', 'UV Resistant': 'Yes', 'Available Colors': 'White, Yellow, Blue' },
      tags: ['Safety', 'Helmet', 'PPE', 'Industrial'],
    },
    {
      id: 6, name: 'Corrugated Shipping Boxes — 5-Ply (18×14×12)', category: 'Packaging', categoryId: 6,
      condition: 'excess', price: 32, mrp: 48, moq: 1000, available: 200000, unit: 'pieces',
      supplier: { name: 'PackRight Solutions Pvt. Ltd.', location: 'Pune, India', verified: true, rating: 4.3, reviews: 156, years: 10 },
      discount: 33, image: '', sku: 'PRS-CB5-18x14', description: 'Heavy-duty 5-ply corrugated boxes. Standard e-commerce shipping size. Excess inventory from seasonal demand overestimation.',
      specs: { Ply: '5-Ply', 'Size (LxWxH)': '18×14×12 inches', 'Burst Factor': '200 BF', 'ECT Rating': '44 ECT', Material: 'Kraft', 'Printing': 'Plain' },
      tags: ['Corrugated', 'Shipping', 'Packaging', 'Bulk'],
    },
    {
      id: 7, name: 'Automotive Brake Pads — Ceramic (Universal Fit)', category: 'Automotive Parts', categoryId: 7,
      condition: 'dead-stock', price: 380, mrp: 650, moq: 100, available: 15000, unit: 'sets',
      supplier: { name: 'AutoTech Components Ltd.', location: 'Chennai, India', verified: true, rating: 4.5, reviews: 98, years: 20 },
      discount: 42, image: '', sku: 'ATC-CBP-UNI', description: 'Premium ceramic brake pads with low dust and noise. Dead stock due to model year changeover. Fits most sedan and hatchback models.',
      specs: { Type: 'Ceramic', Fitment: 'Universal (Sedan/Hatch)', Position: 'Front', 'Noise Level': '<35 dB', 'Operating Temp': 'Up to 600°C', Certification: 'ECE R90' },
      tags: ['Brake Pads', 'Ceramic', 'Automotive', 'Dead Stock'],
    },
    {
      id: 8, name: 'Stainless Steel Kitchen Sink — Double Bowl', category: 'Home & Lifestyle', categoryId: 8,
      condition: 'excess', price: 2800, mrp: 4200, moq: 50, available: 3000, unit: 'pieces',
      supplier: { name: 'HomeEssentials India Pvt. Ltd.', location: 'Bangalore, India', verified: true, rating: 4.6, reviews: 142, years: 8 },
      discount: 33, image: '', sku: 'HEI-SS-SINK-DB', description: 'Premium 304 grade stainless steel double-bowl kitchen sink. Excess production from builder project. Satin finish with sound dampening pads.',
      specs: { Material: 'SS 304', Gauge: '18 Gauge', 'Bowl Size': '16×14 inches each', Finish: 'Satin', 'Sound Pads': 'Yes', 'Drain Board': 'Included' },
      tags: ['Kitchen', 'Sink', 'Stainless Steel', 'Home'],
    },
    {
      id: 9, name: 'Bluetooth Wireless Earbuds — TWS Pro', category: 'Electronics', categoryId: 1,
      condition: 'excess', price: 420, mrp: 799, moq: 300, available: 25000, unit: 'pieces',
      supplier: { name: 'SoundWave Electronics', location: 'Shenzhen / Noida, India', verified: true, rating: 4.3, reviews: 215, years: 6 },
      discount: 47, image: '', sku: 'SWE-TWS-PRO', description: 'True Wireless Stereo earbuds with ANC, 30hr battery, IPX5 rating. Excess inventory from retailer order cancellation.',
      specs: { 'Driver Size': '10mm', ANC: 'Yes', 'Battery Life': '30 hrs (with case)', 'Bluetooth': '5.3', 'Water Rating': 'IPX5', Codec: 'AAC, SBC' },
      tags: ['Earbuds', 'TWS', 'Bluetooth', 'Electronics'],
    },
    {
      id: 10, name: 'Denim Fabric Roll — 10oz Indigo', category: 'Fashion & Textiles', categoryId: 2,
      condition: 'dead-stock', price: 180, mrp: 320, moq: 500, available: 30000, unit: 'meters',
      supplier: { name: 'Arvind Denim Mills', location: 'Ahmedabad, India', verified: true, rating: 4.9, reviews: 312, years: 40 },
      discount: 44, image: '', sku: 'ADM-DEN-10-IND', description: 'Premium indigo denim fabric, 10oz weight, ideal for jeans manufacturing. Dead stock from export order deviation. Ring-spun cotton.',
      specs: { Material: 'Cotton-Spandex (98-2)', Weight: '10 oz', Width: '60 inches', Color: 'Indigo', Stretch: '2% Spandex', 'Min Order': '500m' },
      tags: ['Denim', 'Fabric', 'Indigo', 'Textile'],
    },
    {
      id: 11, name: 'Hydraulic Press Machine — 100 Ton', category: 'Machinery', categoryId: 3,
      condition: 'new', price: 680000, mrp: 920000, moq: 1, available: 5, unit: 'units',
      supplier: { name: 'Shree Hydraulics Engineering', location: 'Ludhiana, India', verified: true, rating: 4.7, reviews: 38, years: 22 },
      discount: 26, image: '', sku: 'SHE-HP-100T', description: 'Brand new 100-ton hydraulic press with power pack. Suitable for sheet metal, rubber moulding, and composite pressing. CE marked.',
      specs: { Capacity: '100 Ton', 'Daylight': '500mm', 'Bed Size': '600×600mm', 'Motor Power': '7.5 HP', 'Speed': '10mm/sec', Certification: 'CE, ISO 9001' },
      tags: ['Hydraulic', 'Press', 'Machine', 'Heavy'],
    },
    {
      id: 12, name: 'Solar Panel 400W Monocrystalline — Pallet', category: 'Electronics', categoryId: 1,
      condition: 'excess', price: 12500, mrp: 18000, moq: 100, available: 5000, unit: 'pieces',
      supplier: { name: 'GreenVolt Energy Solutions', location: 'Hyderabad, India', verified: true, rating: 4.8, reviews: 176, years: 9 },
      discount: 31, image: '', sku: 'GVE-SP-400M', description: '400W monocrystalline solar panels with half-cut cell technology. Excess inventory from utility-scale project downsize. Tier-1 quality.',
      specs: { Power: '400W', Type: 'Monocrystalline', Efficiency: '21.3%', Cells: '144 Half-Cut', Warranty: '25 Years Linear', Certification: 'IEC, MNT, BIS' },
      tags: ['Solar', 'Panel', 'Renewable', 'Energy'],
    },
  ],

  /* ---- Marketplace Stats ---- */
  stats: {
    manufacturers: 12500,
    products: 85000,
    buyers: 48000,
    transactions: 156000,
    countries: 28,
    gmv: '₹2,400 Cr',
  },

  /* ---- Testimonials ---- */
  testimonials: [
    {
      text: "TradeMart helped us clear over ₹2.5 crore of dead stock within 3 months. The platform connected us with genuine buyers we never knew existed.",
      author: 'Rajesh Mehta', title: 'Director, Luminex Industries', initials: 'RM',
    },
    {
      text: "As a procurement manager, finding verified suppliers with bulk deals was always a challenge. TradeMart simplified our entire sourcing workflow.",
      author: 'Priya Sharma', title: 'Head of Procurement, BuildCorp', initials: 'PS',
    },
    {
      text: "The quality of suppliers on TradeMart is exceptional. Every manufacturer we've worked with has been verified and professional. Outstanding platform.",
      author: 'Anil Kapoor', title: 'CEO, RetailFirst Solutions', initials: 'AK',
    },
  ],

  /* ---- Blog Posts ---- */
  blogPosts: [
    { id: 1, title: 'How Indian Manufacturers Are Turning Dead Stock into Profitable Opportunities', category: 'Industry Insights', date: 'Jun 5, 2026', readTime: '8 min', excerpt: 'Discover how leading manufacturers across India are leveraging B2B marketplaces to recover value from excess inventory and dead stock.' },
    { id: 2, title: '5 Strategies for Effective Bulk Procurement in 2026', category: 'Procurement', date: 'Jun 2, 2026', readTime: '6 min', excerpt: 'Learn the top procurement strategies that successful business buyers use to source quality products at competitive bulk prices.' },
    { id: 3, title: 'The Rise of B2B Digital Marketplaces in India', category: 'Market Trends', date: 'May 28, 2026', readTime: '10 min', excerpt: 'An in-depth analysis of how digital transformation is reshaping B2B trade in India and creating new opportunities for manufacturers.' },
  ],

  /* ---- FAQs ---- */
  faqs: [
    { q: 'What is TradeMart?', a: 'TradeMart is a premium B2B digital marketplace that connects manufacturers, wholesalers, and distributors with verified business buyers. Our platform specializes in helping businesses liquidate excess inventory, dead stock, and overproduction items at competitive bulk prices.' },
    { q: 'How does seller verification work?', a: 'Every seller undergoes a rigorous verification process. We verify GST registration, business documents, company address, and trade history. Verified sellers receive a trust badge that assures buyers of their legitimacy.' },
    { q: 'What are the commission charges?', a: 'TradeMart charges a competitive commission on successful transactions. The exact percentage varies by category and membership tier. Premium members enjoy reduced commission rates. Contact our sales team for detailed pricing.' },
    { q: 'How do I list my products?', a: 'After completing your seller registration and verification, you can access your Seller Dashboard to add products. Simply fill in product details, upload images, set pricing and MOQ, and submit for review. Most listings are approved within 24 hours.' },
    { q: 'Is there a minimum order requirement?', a: 'Minimum Order Quantities (MOQ) are set by individual sellers. You can filter products by MOQ range to find listings that match your procurement needs.' },
    { q: 'How are payments processed?', a: 'TradeMart supports secure payment processing through multiple channels including bank transfers, UPI, and escrow services. All transactions are encrypted and monitored for fraud prevention.' },
    { q: 'Can I negotiate prices with sellers?', a: 'Yes! TradeMart provides built-in negotiation tools. You can request custom quotations, propose counter-offers, and communicate directly with sellers through our secure messaging system.' },
    { q: 'What product conditions are available?', a: 'Products on TradeMart are categorized by condition: New (overproduction), Excess Stock (surplus inventory), and Dead Stock (discontinued or slow-moving). Each condition is clearly labeled on product listings.' },
  ],

  /* ---- Membership Plans ---- */
  membershipPlans: [
    {
      name: 'Starter', price: 'Free', period: '', popular: false,
      features: ['Up to 25 product listings', 'Basic analytics', 'Standard support', '5% transaction commission', 'Basic company profile', 'Email notifications'],
    },
    {
      name: 'Professional', price: '₹4,999', period: '/month', popular: true,
      features: ['Unlimited product listings', 'Advanced analytics & reports', 'Priority support', '2.5% transaction commission', 'Verified badge', 'Featured in search results', 'Bulk messaging', 'Quotation management', 'Custom company profile'],
    },
    {
      name: 'Enterprise', price: '₹14,999', period: '/month', popular: false,
      features: ['Everything in Professional', 'Dedicated account manager', '1% transaction commission', 'API access', 'Custom integrations', 'Priority listing placement', 'Advanced CRM tools', 'White-label invoicing', 'Premium analytics dashboard', 'Multi-user access'],
    },
  ],

  /* ---- Simulated Users ---- */
  users: {
    seller: {
      id: 'S001',
      name: 'Vikram Industries Pvt. Ltd.',
      ownerName: 'Vikram Patel',
      email: 'vikram@vikramindustries.com',
      phone: '+91 98765 43210',
      gst: '24AACCS1234F1Z5',
      category: 'Electronics',
      address: '42, Industrial Estate, Phase II, Ahmedabad, Gujarat 380015',
      verified: true,
      membershipTier: 'Professional',
      joinedDate: 'Jan 2024',
      totalProducts: 48,
      totalInquiries: 156,
      totalSales: '₹82.4L',
      rating: 4.7,
    },
    buyer: {
      id: 'B001',
      name: 'ProcureTech Solutions',
      contactPerson: 'Anita Desai',
      email: 'anita@procuretech.in',
      phone: '+91 87654 32109',
      gst: '27AABCP5678D1ZQ',
      industry: 'Retail Distribution',
      address: '15, Business Tower, BKC, Mumbai, Maharashtra 400051',
      verified: true,
      joinedDate: 'Mar 2024',
      totalOrders: 34,
      totalSpent: '₹45.2L',
      savedProducts: 28,
      favoriteSuppliers: 12,
    },
    admin: {
      id: 'A001',
      name: 'Admin User',
      email: 'admin@trademart.in',
      role: 'Super Admin',
    }
  },

  /* ---- Dashboard Analytics (Seller) ---- */
  sellerAnalytics: {
    revenueMonthly: [18, 24, 32, 28, 35, 42, 38, 45, 52, 48, 55, 62],
    months: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    topProducts: [
      { name: 'LED Panel Light 40W', views: 2840, inquiries: 156, sales: 12 },
      { name: 'Solar Panel 400W', views: 2100, inquiries: 98, sales: 8 },
      { name: 'TWS Earbuds Pro', views: 1850, inquiries: 124, sales: 22 },
      { name: 'USB-C Hub 7-in-1', views: 1200, inquiries: 67, sales: 15 },
    ],
    recentInquiries: [
      { buyer: 'RetailFirst Solutions', product: 'LED Panel Light 40W', qty: 5000, date: '2 hrs ago', status: 'new' },
      { buyer: 'BuildCorp Infrastructure', product: 'Solar Panel 400W', qty: 200, date: '5 hrs ago', status: 'replied' },
      { buyer: 'TechZone Distributors', product: 'TWS Earbuds Pro', qty: 3000, date: '1 day ago', status: 'negotiating' },
      { buyer: 'HomeStyle Traders', product: 'USB-C Hub 7-in-1', qty: 1000, date: '2 days ago', status: 'quoted' },
    ],
  },

  /* ---- Dashboard Analytics (Admin) ---- */
  adminAnalytics: {
    totalRevenue: '₹4.8 Cr',
    monthlyRevenue: '₹42L',
    pendingApprovals: 28,
    activeDisputes: 3,
    newUsersToday: 45,
    userGrowth: [120, 180, 250, 340, 420, 480, 560, 620, 710, 780, 850, 920],
    listingGrowth: [500, 800, 1200, 1800, 2400, 3200, 4100, 5200, 6400, 7200, 7800, 8500],
    categoryDistribution: [
      { name: 'Electronics', value: 28 },
      { name: 'Fashion & Textiles', value: 22 },
      { name: 'Packaging', value: 15 },
      { name: 'Home & Lifestyle', value: 12 },
      { name: 'Automotive Parts', value: 10 },
      { name: 'Machinery', value: 8 },
      { name: 'Furniture', value: 5 },
    ],
    recentRegistrations: [
      { name: 'Shree Polymers Ltd.', type: 'Manufacturer', location: 'Jaipur', date: '10 min ago', status: 'pending' },
      { name: 'FastTrack Distributors', type: 'Buyer', location: 'Delhi', date: '25 min ago', status: 'approved' },
      { name: 'GreenTech Solutions', type: 'Manufacturer', location: 'Pune', date: '1 hr ago', status: 'pending' },
      { name: 'MegaStore Retail', type: 'Buyer', location: 'Mumbai', date: '2 hrs ago', status: 'approved' },
      { name: 'Apex Engineering Works', type: 'Manufacturer', location: 'Coimbatore', date: '3 hrs ago', status: 'under-review' },
    ],
  },

  /* ---- Messages (Simulated) ---- */
  messages: [
    {
      id: 1, contactName: 'RetailFirst Solutions', contactInitials: 'RF', lastMessage: 'Can you share the latest price list?', time: '2 min ago', unread: 2,
      thread: [
        { sender: 'them', text: 'Hi, we are interested in your LED Panel Light 40W.', time: '10:15 AM' },
        { sender: 'you', text: 'Thank you for your interest! We have 12,000 units available. What quantity are you looking for?', time: '10:22 AM' },
        { sender: 'them', text: 'We need approximately 5,000 units. Can you offer a better price for this volume?', time: '10:30 AM' },
        { sender: 'you', text: 'For 5,000 units, I can offer ₹265/unit instead of ₹285. That\'s an additional 7% discount on bulk.', time: '10:45 AM' },
        { sender: 'them', text: 'That sounds good. Can you share the latest price list?', time: '11:02 AM' },
      ],
    },
    {
      id: 2, contactName: 'BuildCorp Infrastructure', contactInitials: 'BC', lastMessage: 'We\'ll proceed with the order. Please share PI.', time: '1 hr ago', unread: 0,
      thread: [
        { sender: 'them', text: 'Hello, regarding the solar panels — what\'s the delivery timeline?', time: '9:00 AM' },
        { sender: 'you', text: 'Delivery within 7-10 working days from order confirmation.', time: '9:15 AM' },
        { sender: 'them', text: 'We\'ll proceed with the order. Please share PI.', time: '9:30 AM' },
      ],
    },
    {
      id: 3, contactName: 'TechZone Distributors', contactInitials: 'TZ', lastMessage: 'Can we schedule a factory visit?', time: '3 hrs ago', unread: 1,
      thread: [
        { sender: 'them', text: 'We are evaluating TWS earbuds for our retail chain.', time: 'Yesterday' },
        { sender: 'them', text: 'Can we schedule a factory visit?', time: 'Today, 8:00 AM' },
      ],
    },
  ],

  /* ---- How It Works Steps ---- */
  howItWorks: {
    sellers: [
      { step: 1, title: 'Register & Verify', description: 'Create your business account and complete the verification process with your GST and company documents.', icon: '📋' },
      { step: 2, title: 'List Your Products', description: 'Upload your excess inventory, dead stock, or bulk products with detailed descriptions, images, and pricing.', icon: '📦' },
      { step: 3, title: 'Receive Inquiries', description: 'Get quotation requests and inquiries from verified business buyers across India.', icon: '💬' },
      { step: 4, title: 'Close Deals', description: 'Negotiate pricing, finalize orders, and convert your surplus inventory into revenue.', icon: '🤝' },
    ],
    buyers: [
      { step: 1, title: 'Create Account', description: 'Sign up as a business buyer and set up your procurement profile.', icon: '👤' },
      { step: 2, title: 'Discover Products', description: 'Browse categories, search for specific products, and compare offerings from multiple verified suppliers.', icon: '🔍' },
      { step: 3, title: 'Request Quotes', description: 'Send quotation requests to suppliers, negotiate pricing, and communicate through our secure messaging.', icon: '📝' },
      { step: 4, title: 'Procure & Grow', description: 'Place bulk orders at competitive prices and build long-term supplier relationships.', icon: '🚀' },
    ],
  },
};

// Make data globally accessible
if (typeof window !== 'undefined') {
  window.TM_DATA = TM_DATA;
}
