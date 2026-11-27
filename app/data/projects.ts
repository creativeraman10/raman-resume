export interface Project {
  id: string;
  title: string;
  category: 'WordPress' | 'Shopify' | 'Wix' | 'Web App';
  industry: string;
  url: string;
  tag: string;
  description: string;
  tech: string[];
}

export const PROJECTS: Project[] = [
  // Next.js & React Web Applications (Lantern Digital)
  {
    id: "lockr-lantern",
    title: "Lockr — Secure Credential Management",
    category: "Web App",
    industry: "Corporate & Tech",
    url: "https://lockr.lantern-digital.com/",
    tag: "Next.js & React SaaS",
    description: "Enterprise-grade secure credential management and team vault platform developed for Lantern Digital using Next.js, React, and Tailwind CSS with clean role-based access UI.",
    tech: ["Next.js", "React.js", "Tailwind CSS", "Security UI", "Web App"]
  },
  {
    id: "zerobugs-lantern",
    title: "ZeroBugs — Visual Bug Reporter & Tracker",
    category: "Web App",
    industry: "Corporate & Tech",
    url: "https://zerobugs.lantern-digital.com/",
    tag: "Next.js & React SaaS",
    description: "Enterprise-grade visual bug reporting and issue lifecycle management platform built for Lantern Digital with Next.js, React, and Tailwind CSS for QA and engineering teams.",
    tech: ["Next.js", "React.js", "Tailwind CSS", "Bug Tracking", "Web App"]
  },

  // Shopify Projects (9)
  {
    id: "cotton-cottage",
    title: "Cotton Cottage",
    category: "Shopify",
    industry: "E-Commerce & D2C",
    url: "https://cottoncottageindia.com/",
    tag: "Featured D2C Brand",
    description: "Iconic handcrafted Indian cotton wear and contemporary apparel D2C storefront. Built with custom Shopify Liquid sections, high-converting product pages, collection filters, and optimized checkout flow.",
    tech: ["Shopify", "Liquid", "Theme 2.0", "Custom Sections", "CRO", "Speed Optimization"]
  },
  {
    id: "forceusa",
    title: "Force USA India",
    category: "Shopify",
    industry: "E-Commerce & D2C",
    url: "https://forceusa.in/",
    tag: "Fitness & Commercial Equipment",
    description: "Premier strength and home gym fitness equipment flagship e-commerce store. Engineered with heavy-load catalog navigation, product specification tabs, bundle add-to-cart, and mobile-first UX.",
    tech: ["Shopify", "Liquid", "Cart Optimization", "Product Showcase", "Mobile-First"]
  },
  {
    id: "the-cacti-store",
    title: "The Cacti Store",
    category: "Shopify",
    industry: "Hospitality & Lifestyle",
    url: "https://thecactistore.com/",
    tag: "Exotic Botanical & Planters",
    description: "Bespoke online nursery and artisanal botanical store featuring rare cacti cultivars, planters, and pottery with rich imagery, responsive layouts, and seamless payment integration.",
    tech: ["Shopify", "Liquid", "Minimalist Design", "E-Commerce", "Image Optimization"]
  },
  {
    id: "hoyo-social",
    title: "Hoyo Social",
    category: "Shopify",
    industry: "Hospitality & Lifestyle",
    url: "https://hoyosocial.com/",
    tag: "Streetwear & Lifestyle D2C",
    description: "Contemporary streetwear and lifestyle fashion brand storefront with aesthetic visual storytelling, lookbook galleries, drop countdowns, and dynamic inventory sync.",
    tech: ["Shopify", "Liquid", "Lookbook UX", "Custom CSS", "Conversion Design"]
  },
  {
    id: "mansi-jewels",
    title: "Mansi Jewels",
    category: "Shopify",
    industry: "E-Commerce & D2C",
    url: "https://mansijewels.in/",
    tag: "Luxury Diamond & Fine Jewellery",
    description: "High-end diamond and fine jewellery store designed for luxury e-commerce. Features certificate verification badges, high-resolution zoom, ring size selector, and trust-first checkout UX.",
    tech: ["Shopify", "Liquid", "Luxury E-Commerce", "Jewellery UX", "Mobile Responsive"]
  },
  {
    id: "svd-jewels",
    title: "SVD Jewels",
    category: "Shopify",
    industry: "E-Commerce & D2C",
    url: "https://svdjewels.com/",
    tag: "Fine Jewellery & Diamonds",
    description: "Luxury diamond and gold jewellery Shopify storefront featuring high-resolution product showcases, collection filtering, wishlist functionality, and trust-focused mobile checkout.",
    tech: ["Shopify", "Liquid", "Custom Sections", "E-Commerce", "Speed Optimization"]
  },
  {
    id: "cosanostraa",
    title: "Cosa Nostraa",
    category: "Shopify",
    industry: "E-Commerce & D2C",
    url: "https://cosanostraa.com/",
    tag: "Men's Luxury Accessories & Apparel",
    description: "Premium men's accessories and bespoke fashion D2C brand built on Shopify. Engineered with lookbook galleries, refined product variants, and conversion-focused cart drawer.",
    tech: ["Shopify", "Liquid", "CRO", "Lookbook UX", "Mobile-First"]
  },
  {
    id: "house-of-yarane",
    title: "House of Yarane",
    category: "Shopify",
    industry: "E-Commerce & D2C",
    url: "https://houseofyarane.com/pages/hoy",
    tag: "Designer Fashion & Lifestyle",
    description: "Contemporary designer apparel and lifestyle brand storefront featuring custom Liquid landing pages, curated collection layouts, and responsive shopping UX.",
    tech: ["Shopify", "Liquid", "Custom Landing Pages", "E-Commerce", "Responsive"]
  },
  {
    id: "embark-perfumes",
    title: "Embark Perfumes",
    category: "Shopify",
    industry: "E-Commerce & D2C",
    url: "https://www.embarkperfumes.com/",
    tag: "Fragrance & D2C Perfumery",
    description: "Leading Indian luxury fragrance and perfume D2C brand storefront on Shopify. Built with fragrance note breakdowns, bundle upsells, and high-converting mobile product pages.",
    tech: ["Shopify", "Liquid", "D2C Perfumery", "Cart Upsells", "Speed Optimization"]
  },

  // WordPress Projects (43 Total: 14 Latest + 29 Portfolio)
  // WordPress Custom Development (4)
  {
    id: "africa-eco-expeditions",
    title: "Africa Eco Expeditions",
    category: "WordPress",
    industry: "Hospitality & Lifestyle",
    url: "https://www.africaecoexpeditions.com/",
    tag: "WordPress Custom Development",
    description: "Custom-developed wildlife safari and eco-tourism expedition platform in Africa with bespoke itinerary post types, ACF fields, and inquiry booking flows.",
    tech: ["WordPress", "Custom Development", "PHP", "ACF", "Custom Post Types"]
  },
  {
    id: "zreyna-law",
    title: "Z. Reyna Law",
    category: "WordPress",
    industry: "Corporate & Tech",
    url: "https://www.zreynalaw.com/",
    tag: "WordPress Custom Development",
    description: "Custom-built corporate law firm and legal practice website featuring custom PHP templates, attorney profiles, practice area directories, and client consultation forms.",
    tech: ["WordPress", "Custom Development", "PHP", "Custom Theme", "Speed Optimization"]
  },
  {
    id: "hey-safaris",
    title: "Hey Safaris",
    category: "WordPress",
    industry: "Hospitality & Lifestyle",
    url: "https://heysafaris.com/",
    tag: "WordPress Custom Development",
    description: "Custom WordPress travel and safari booking portal engineered with dynamic tour packages, custom search filters, and fast-loading responsive templates.",
    tech: ["WordPress", "Custom Development", "ACF", "Custom Post Types", "Booking UX"]
  },
  {
    id: "rb-wovens",
    title: "RB Wovens",
    category: "WordPress",
    industry: "Corporate & Tech",
    url: "https://rbwovens.com/",
    tag: "WordPress Custom Development",
    description: "Custom-developed industrial textile and woven fabrics B2B manufacturer website with product specification catalogs and global export inquiry workflows.",
    tech: ["WordPress", "Custom Development", "PHP", "B2B Catalog", "Responsive"]
  },

  // WordPress Elementor (10)
  {
    id: "marketing-lab",
    title: "Marketing Lab",
    category: "WordPress",
    industry: "Corporate & Tech",
    url: "https://marketinglab.in/",
    tag: "WordPress Elementor",
    description: "Performance marketing and digital growth agency website built with Elementor Pro featuring modern animations, case study grids, and lead generation funnels.",
    tech: ["WordPress", "Elementor Pro", "Lead Generation", "Responsive UI", "Speed Optimization"]
  },
  {
    id: "deehub-lifestyle",
    title: "Deehub Lifestyle",
    category: "WordPress",
    industry: "E-Commerce & D2C",
    url: "https://deehublifestyle.com/",
    tag: "WordPress Elementor",
    description: "Lifestyle and fashion e-commerce brand website built with WordPress, Elementor Pro, and WooCommerce for seamless product browsing and checkout.",
    tech: ["WordPress", "Elementor Pro", "WooCommerce", "E-Commerce", "Mobile-First"]
  },
  {
    id: "intas-ecotas",
    title: "Intas Ecotas",
    category: "WordPress",
    industry: "Healthcare & Clinical",
    url: "https://intasecotas.com/",
    tag: "WordPress Elementor",
    description: "Pharmaceutical and healthcare brand portal built with Elementor Pro, showcasing clinical information, product portfolios, and corporate compliance.",
    tech: ["WordPress", "Elementor Pro", "Healthcare UI", "Responsive", "SEO"]
  },
  {
    id: "lakeshore-thane",
    title: "Lakeshore Thane",
    category: "WordPress",
    industry: "Corporate & Tech",
    url: "https://lakeshorethane.com/",
    tag: "WordPress Elementor",
    description: "Commercial and retail destination website in Thane built with Elementor Pro featuring brand directories, event showcases, and location guides.",
    tech: ["WordPress", "Elementor Pro", "Interactive UI", "Fast Loading", "Mobile Responsive"]
  },
  {
    id: "manav-manglani-multiverse",
    title: "Manav Manglani Multiverse",
    category: "WordPress",
    industry: "Hospitality & Lifestyle",
    url: "https://manavmanglanimultiverse.com/",
    tag: "WordPress Elementor",
    description: "Entertainment, media, and celebrity photography digital platform built with Elementor Pro featuring media galleries and high-traffic optimization.",
    tech: ["WordPress", "Elementor Pro", "Media Gallery", "Speed Optimization", "Responsive"]
  },
  {
    id: "ywca-bombay",
    title: "YWCA of Bombay",
    category: "WordPress",
    industry: "Corporate & Tech",
    url: "https://www.ywcabombay.co.in/",
    tag: "WordPress Elementor",
    description: "Official portal for YWCA of Bombay featuring community programs, hostel accommodations, membership portals, and event updates built on Elementor Pro.",
    tech: ["WordPress", "Elementor Pro", "Community Portal", "Accessibility", "Responsive"]
  },
  {
    id: "accuracfo",
    title: "AccuraCFO",
    category: "WordPress",
    industry: "Corporate & Tech",
    url: "https://accuracfo.com/",
    tag: "WordPress Elementor",
    description: "Virtual CFO, financial advisory, and accounting services corporate website designed with Elementor Pro, structured service funnels, and consultation booking.",
    tech: ["WordPress", "Elementor Pro", "Corporate B2B", "Lead Capture", "Clean UI"]
  },
  {
    id: "roop-shree-udaipur",
    title: "Roop Shree Udaipur",
    category: "WordPress",
    industry: "E-Commerce & D2C",
    url: "https://roopshreeudaipur.com/",
    tag: "WordPress Elementor",
    description: "Heritage ethnic wear and retail storefront in Udaipur crafted with WordPress and Elementor Pro showcasing bridal collections and boutique inquiries.",
    tech: ["WordPress", "Elementor Pro", "Retail Showcase", "High-Res Imagery", "Mobile-First"]
  },
  {
    id: "neuroid-media",
    title: "Neuroid Media",
    category: "WordPress",
    industry: "Corporate & Tech",
    url: "https://neuroidmedia.com/",
    tag: "WordPress Elementor",
    description: "Digital media, branding, and creative production agency website built with Elementor Pro featuring sleek visual storytelling and client portfolio showcases.",
    tech: ["WordPress", "Elementor Pro", "Agency Portfolio", "Animations", "Speed"]
  },
  {
    id: "trendy-jewel",
    title: "Trendy Jewel",
    category: "WordPress",
    industry: "E-Commerce & D2C",
    url: "https://trendyjewel.in/",
    tag: "WordPress Elementor",
    description: "Fashion jewellery and accessories WooCommerce store built with Elementor Pro featuring categorized collections, product quick-view, and mobile checkout.",
    tech: ["WordPress", "Elementor Pro", "WooCommerce", "Jewellery E-Commerce", "Responsive"]
  },
  {
    id: "bigchefspices",
    title: "Bigchefspices",
    category: "WordPress",
    industry: "E-Commerce & D2C",
    url: "https://bigchefspices.com/",
    tag: "Spices & Food E-Commerce",
    description: "Comprehensive spices and condiments WooCommerce portal with bulk ordering, categorized spice collections, coupon management, and fast mobile navigation.",
    tech: ["WordPress", "WooCommerce", "Elementor Pro", "Payment Gateway", "Speed Optimization"]
  },
  {
    id: "fibrograts",
    title: "Fibrograts",
    category: "WordPress",
    industry: "Corporate & Tech",
    url: "https://fibrograts.com/",
    tag: "Industrial FRP Manufacturing",
    description: "Industrial composite grating, handrails, and cable tray engineering manufacturer website with downloadable technical data sheets and custom RFQ quote inquiry forms.",
    tech: ["WordPress", "Elementor Pro", "Custom Post Types", "Lead Capture", "Responsive"]
  },
  {
    id: "villainnudaipur",
    title: "Villa In Udaipur",
    category: "WordPress",
    industry: "Hospitality & Lifestyle",
    url: "https://villainnudaipur.com/",
    tag: "Luxury Hospitality & Resort",
    description: "Luxury villa and heritage resort booking portal in Udaipur with interactive photo galleries, amenity highlights, location guides, and direct reservation inquiries.",
    tech: ["WordPress", "Elementor Pro", "Booking Flow", "Photo Gallery", "Local SEO"]
  },
  {
    id: "drdeepasingh",
    title: "Dr. Deepa Singh",
    category: "WordPress",
    industry: "Healthcare & Clinical",
    url: "https://drdeepasingh.com/",
    tag: "Healthcare Specialist Clinic",
    description: "Professional medical clinic portal featuring doctor bio, specialized clinical treatments, patient testimonials, and integrated appointment request forms.",
    tech: ["WordPress", "Elementor Pro", "Appointment Form", "Medical SEO", "Mobile Friendly"]
  },
  {
    id: "iamlasers",
    title: "I am Lasers",
    category: "WordPress",
    industry: "Healthcare & Clinical",
    url: "https://iamlasers.com/",
    tag: "Aesthetic & Cosmetic Clinic",
    description: "Cosmetic laser dermatology and aesthetic treatment center portal highlighting advanced equipment, before/after results, and consultation booking.",
    tech: ["WordPress", "Elementor Pro", "ACF", "Clinical Treatments", "Speed Tuning"]
  },
  {
    id: "ibermat",
    title: "Ibermat",
    category: "WordPress",
    industry: "Healthcare & Clinical",
    url: "https://ibdermat.com/",
    tag: "Dermatology & Skin Care",
    description: "Dermatology and skin healthcare clinic platform with procedural guides, patient FAQs, physician credentials, and direct consultation contact points.",
    tech: ["WordPress", "Custom CSS", "Elementor", "Healthcare UX", "SEO Schema"]
  },
  {
    id: "indraprastha",
    title: "Indraprastha Muzaffarpur",
    category: "WordPress",
    industry: "Hospitality & Lifestyle",
    url: "https://indraprasthamuzaffarpur.com/",
    tag: "Hotel, Banquet & Dining",
    description: "Premier hotel, luxury banquet hall, and event venue website with room packages, wedding banquet inquiry engine, and virtual tour showcases.",
    tech: ["WordPress", "Elementor Pro", "Banquet Booking", "Responsive", "Fast Hosting"]
  },
  {
    id: "tattvaminteriors",
    title: "Tattvam Interiors",
    category: "WordPress",
    industry: "Hospitality & Lifestyle",
    url: "https://tattvaminteriors.com/",
    tag: "Luxury Architectural Interiors",
    description: "Architectural interior design studio portfolio with full-bleed project imagery, space design case studies, design philosophy, and client consultation pipeline.",
    tech: ["WordPress", "Elementor Pro", "Portfolio Grid", "Visual Aesthetics", "Mobile-First"]
  },
  {
    id: "laureate-school",
    title: "Laureate School",
    category: "WordPress",
    industry: "Corporate & Tech",
    url: "https://laureatehighschool.com/",
    tag: "Educational Academy Portal",
    description: "K-12 educational academy website featuring academic curriculum, faculty directory, student achievements, and digital admission inquiry forms.",
    tech: ["WordPress", "Gutenberg", "ACF", "Admission Portal", "School Management UX"]
  },
  {
    id: "brand-chanakya",
    title: "Brand Chanakya",
    category: "WordPress",
    industry: "Corporate & Tech",
    url: "https://brandchanakya.in/",
    tag: "Digital Growth Agency",
    description: "Official website for Brand Chanakya digital marketing and branding agency. Features client case studies, performance service pages, and interactive growth audits.",
    tech: ["WordPress", "Elementor Pro", "ACF", "Custom Animations", "Speed Tuning"]
  },
  {
    id: "egyptwealth",
    title: "Egypt Wealth Report",
    category: "WordPress",
    industry: "Corporate & Tech",
    url: "https://egyptwealthreport.com/",
    tag: "Financial & Investment Media",
    description: "Financial news, investment intelligence, and wealth market analysis publication with newsletter subscription, stock market widgets, and editorial layouts.",
    tech: ["WordPress", "News Layout", "Custom Post Types", "SEO Optimization", "Fast CDN"]
  },
  {
    id: "credere-counsel",
    title: "Credere Counsel",
    category: "WordPress",
    industry: "Corporate & Tech",
    url: "https://crederecounsel.org/",
    tag: "Legal & Corporate Advisory",
    description: "Corporate law firm and legal consultancy website with practice area directories, attorney profiles, legal publications, and confidential case evaluation forms.",
    tech: ["WordPress", "Corporate Theme", "Elementor Pro", "Security Hardening", "Clean Typography"]
  },
  {
    id: "mn-photography",
    title: "MN Photography",
    category: "WordPress",
    industry: "Hospitality & Lifestyle",
    url: "https://mnphotography.in/",
    tag: "Visual Photography Studio",
    description: "High-resolution photography studio portfolio showcasing luxury wedding cinematography, commercial product shoots, and event booking packages.",
    tech: ["WordPress", "Lightbox Gallery", "Lazy Loading", "Elementor Pro", "Performance"]
  },
  {
    id: "honey-salon",
    title: "Honey Salon & Makeup",
    category: "WordPress",
    industry: "Healthcare & Clinical",
    url: "https://honeysalonandmakeup.com/",
    tag: "Luxury Bridal & Salon",
    description: "Bridal makeup studio and luxury salon website featuring bridal lookbooks, haircut/styling service menus, pricing packages, and appointment scheduling.",
    tech: ["WordPress", "Elementor Pro", "Booking Calendar", "Responsive Design", "Local SEO"]
  },
  {
    id: "varun-surana",
    title: "Varun Surana",
    category: "WordPress",
    industry: "Corporate & Tech",
    url: "https://varunsurana.in/",
    tag: "Executive Personal Brand",
    description: "Executive portfolio and thought leadership website highlighting entrepreneurship milestones, speaking engagements, media coverage, and advisory booking.",
    tech: ["WordPress", "Minimalist Portfolio", "Elementor", "Fast Loading", "Personal Brand UX"]
  },
  {
    id: "endeavour",
    title: "Endeavour Innovations",
    category: "WordPress",
    industry: "Corporate & Tech",
    url: "https://endeavourinnovations.com/",
    tag: "Tech Solutions & Software",
    description: "Enterprise software and digital product engineering agency portal highlighting cloud modernization, UI/UX architecture, and enterprise case studies.",
    tech: ["WordPress", "Elementor Pro", "Tech Showcase", "Lead Generation", "Mobile Responsive"]
  },
  {
    id: "prajjwal",
    title: "Prajjwal",
    category: "WordPress",
    industry: "Corporate & Tech",
    url: "https://prajjwal.co.in/",
    tag: "Corporate Consulting Portal",
    description: "Business consulting and strategic solutions platform designed with structured service funnels, corporate credentials, and client consultation request forms.",
    tech: ["WordPress", "Clean Corporate UI", "Elementor", "Fast Hosting", "Contact Integration"]
  },
  {
    id: "svh-udaipur",
    title: "SVH Udaipur",
    category: "WordPress",
    industry: "Healthcare & Clinical",
    url: "https://svhudaipur.com/",
    tag: "Multi-Specialty Hospital",
    description: "Healthcare center and hospital portal with department listings, emergency contact helplines, ICU/OT facilities, and doctor consultation scheduling.",
    tech: ["WordPress", "Healthcare Architecture", "Elementor Pro", "Emergency Callout", "Speed"]
  },
  {
    id: "rajmineral",
    title: "Rajmineral",
    category: "WordPress",
    industry: "Corporate & Tech",
    url: "https://rajmineral.in/",
    tag: "Mining & Industrial Minerals",
    description: "Industrial minerals mining, processing, and worldwide export corporate platform with mineral chemical assays, processing facilities, and quotation request forms.",
    tech: ["WordPress", "Elementor Pro", "Product Catalog", "Global B2B", "SEO Schema"]
  },
  {
    id: "alterdry",
    title: "Alterdry",
    category: "WordPress",
    industry: "Corporate & Tech",
    url: "https://alterdry.com/",
    tag: "Industrial Moisture Systems",
    description: "Industrial moisture control, dehumidification, and thermal drying systems website featuring product specs, operational principles, and technical inquiries.",
    tech: ["WordPress", "B2B Showcase", "Elementor", "Technical Specs", "Responsive"]
  },
  {
    id: "karuna-deora",
    title: "Karuna Deora",
    category: "WordPress",
    industry: "E-Commerce & D2C",
    url: "https://karunadeora.in/",
    tag: "Luxury Fashion & Couture",
    description: "Designer haute couture, luxury ethnic bridal wear, and fashion label portal with seasonal fashion lines, custom measurement inquiries, and boutique booking.",
    tech: ["WordPress", "WooCommerce", "Fashion Portfolio", "High-Res Imagery", "Mobile First"]
  },
  {
    id: "keyway-abroad",
    title: "Keyway Abroad",
    category: "WordPress",
    industry: "Corporate & Tech",
    url: "https://keywayabroad.com/",
    tag: "Overseas Study & Visa Agency",
    description: "Global higher education consultancy and student visa advisory portal with country guides, university search, eligibility assessment, and appointment booking.",
    tech: ["WordPress", "Elementor Pro", "Country Portals", "Student Intake Forms", "SEO"]
  },
  {
    id: "kg-construction",
    title: "KG Construction",
    category: "WordPress",
    industry: "Corporate & Tech",
    url: "https://kgconstructionudaipur.com/",
    tag: "Real Estate & Builders",
    description: "Commercial civil engineering and residential infrastructure builder website featuring project milestones, blueprint highlights, and real estate inquiries.",
    tech: ["WordPress", "Elementor Pro", "Project Timeline", "Construction Showcase", "Fast CDN"]
  },
  {
    id: "dononman",
    title: "Dononman International",
    category: "WordPress",
    industry: "Corporate & Tech",
    url: "https://dononmaninternational.com/",
    tag: "Global Export & Trading",
    description: "International export, logistics, and multi-commodity trading portal designed for worldwide buyers with multi-currency details and trade inquiries.",
    tech: ["WordPress", "B2B Export", "Elementor", "Global Forms", "Performance"]
  },
  {
    id: "kaya-kalya",
    title: "Kaya Kalya",
    category: "WordPress",
    industry: "Healthcare & Clinical",
    url: "https://kayakalya.com/",
    tag: "Ayurvedic Healthcare & Spa",
    description: "Authentic Ayurvedic wellness sanctuary and holistic healing center with herbal therapy descriptions, wellness retreat packages, and consultation bookings.",
    tech: ["WordPress", "Elementor Pro", "Wellness UX", "Appointment Booking", "Mobile Friendly"]
  },
  {
    id: "wedclick",
    title: "Wedclick",
    category: "WordPress",
    industry: "Hospitality & Lifestyle",
    url: "https://wedclick.in/",
    tag: "Luxury Wedding Media",
    description: "Cinematic wedding photography, luxury destination wedding coverage, and teaser film portal with interactive client gallery proofing and package selections.",
    tech: ["WordPress", "Video Embedding", "Elementor Pro", "Gallery Filtering", "Speed"]
  },
  {
    id: "super-precast",
    title: "Super Precast",
    category: "WordPress",
    industry: "Corporate & Tech",
    url: "https://superprecast.com/",
    tag: "Precast Concrete Infrastructure",
    description: "Manufacturer of industrial precast concrete boundary walls, pavers, and structural components with product dimension catalogs and quote calculators.",
    tech: ["WordPress", "Catalog UI", "Elementor", "Instant Quote Form", "SEO Optimization"]
  },
  {
    id: "entforall",
    title: "Entforall",
    category: "WordPress",
    industry: "Healthcare & Clinical",
    url: "https://entforall.com/",
    tag: "Specialized ENT Clinic",
    description: "Specialized ear, nose, and throat surgical healthcare clinic website with patient symptom guides, surgical procedure overviews, and appointment scheduling.",
    tech: ["WordPress", "Healthcare SEO", "Elementor Pro", "Patient Trust UX", "Mobile Responsive"]
  },
  {
    id: "udaipur-patrika",
    title: "Udaipur Patrika",
    category: "WordPress",
    industry: "Corporate & Tech",
    url: "https://udaipurpatrika.com/",
    tag: "Digital News Media Portal",
    description: "Regional news media portal featuring breaking news feeds, categorical news sections, advertising slots, and high-concurrency caching architecture.",
    tech: ["WordPress", "High Concurrency", "Gutenberg", "Ad Placements", "LiteSpeed Cache"]
  },

  // Wix Projects (6)
  {
    id: "payal-kothari",
    title: "Payal Kothari",
    category: "Wix",
    industry: "Healthcare & Clinical",
    url: "https://payalkothari.com/",
    tag: "Gut Microbiome & Health Coach",
    description: "Celebrity integrative nutritionist and gut health coach website with author bio, media appearances, bespoke health programs, and consultation checkout.",
    tech: ["Wix", "E-Commerce", "Consultation Booking", "Media Mentions", "Responsive"]
  },
  {
    id: "saanwee",
    title: "Saanwee",
    category: "Wix",
    industry: "E-Commerce & D2C",
    url: "https://www.saanwee.com/",
    tag: "Designer Boutique & Fashion",
    description: "Exclusive boutique fashion and designer apparel storefront with curated collections, lookbooks, and mobile-friendly shopping cart experience.",
    tech: ["Wix", "Online Store", "Fashion Lookbook", "Payment Integration", "Mobile UX"]
  },
  {
    id: "dr-sheth-clinics",
    title: "Dr Sheth Clinics",
    category: "Wix",
    industry: "Healthcare & Clinical",
    url: "https://www.drshethsclinics.com/",
    tag: "Clinical Dermatology & Skin",
    description: "Premier clinical dermatology and laser treatment website with doctor credentials, comprehensive treatment menus, and direct appointment bookings.",
    tech: ["Wix", "Clinical Booking", "Service Catalog", "Brand Aesthetics", "SEO"]
  },
  {
    id: "alliance-direct",
    title: "Alliance Direct",
    category: "Wix",
    industry: "Corporate & Tech",
    url: "https://www.alliancedirect.co.in/",
    tag: "Financial Risk & Insurance Advisory",
    description: "Corporate wealth protection, financial risk consulting, and commercial insurance portal with interactive product comparison and quote request.",
    tech: ["Wix", "Financial Advisory", "Lead Forms", "Corporate Branding", "SSL Setup"]
  },
  {
    id: "gtscx",
    title: "GTScx",
    category: "Wix",
    industry: "Corporate & Tech",
    url: "https://www.gtscx.ai/",
    tag: "Enterprise AI CX Platform",
    description: "Omnichannel customer experience and conversational AI intelligence platform showcasing enterprise AI features, case studies, and demo scheduling.",
    tech: ["Wix", "AI Tech Showcase", "Demo Funnel", "Interactive UI", "Responsive"]
  },
  {
    id: "marketincrew",
    title: "Marketincrew Engage",
    category: "Wix",
    industry: "Corporate & Tech",
    url: "https://engage.marketincrew.com/",
    tag: "Performance Marketing Funnel",
    description: "High-converting digital performance marketing landing page and CRM conversion funnel designed for enterprise lead capture and client onboardings.",
    tech: ["Wix", "High-Converting Landing Page", "CRM Integration", "A/B Testing", "Speed"]
  },

  // Other Projects (3)
  {
    id: "digibcard",
    title: "Digibcard",
    category: "Web App",
    industry: "Corporate & Tech",
    url: "https://digibcard.com/",
    tag: "Smart Digital Business Cards",
    description: "SaaS platform for contactless NFC and QR smart digital business cards with profile customization, lead capture, and instant contact saving.",
    tech: ["Next.js", "React", "Tailwind CSS", "NFC Profile Engine", "QR Generation"]
  },
  {
    id: "narivitos",
    title: "Narivitos",
    category: "Web App",
    industry: "E-Commerce & D2C",
    url: "https://narivitos.com/",
    tag: "D2C Wellness & Beauty",
    description: "Modern health, wellness, and self-care D2C consumer brand platform with vibrant product storytelling, reviews showcase, and instant cart.",
    tech: ["Frontend UI", "HTML5/CSS3", "JavaScript", "E-Commerce UX", "Responsive"]
  },
  {
    id: "bnzgreen",
    title: "Bnzgreen",
    category: "Web App",
    industry: "Corporate & Tech",
    url: "https://bnzgreen.io/",
    tag: "Carbon Offset & Green Tech",
    description: "Sustainability intelligence platform helping companies calculate carbon footprints, purchase verified carbon offsets, and track ESG compliance.",
    tech: ["React", "JavaScript", "Tailwind", "Carbon Analytics", "Interactive UI"]
  }
];
