// Single source for the on-page resume and the "Copy ATS Text" button.
// Keep in step with resume-pdf/resume.html, which produces the downloadable PDF.

export const SITES_DEVELOPED = 70;

// Bump whenever public/Raman_Kumar_WordPress_Shopify_Developer_CV.pdf is regenerated,
// so browsers fetch the new PDF instead of a cached copy.
export const RESUME_PDF_URL = '/Raman_Kumar_WordPress_Shopify_Developer_CV.pdf?v=2026-12-31-2';

export const RESUME = {
  name: 'RAMAN KUMAR',
  role: 'Senior WordPress & Shopify Developer',
  experience: '4.5+ Years',
  location: 'Ahmedabad, Gujarat',
  phone: '+91-7230899299',
  email: 'developerraman10@gmail.com',
  linkedin: { label: 'linkedin.com/in/ramankumarrr', url: 'https://www.linkedin.com/in/ramankumarrr/' },

  summary:
    'Senior WordPress and Shopify developer with 4.5+ years of experience (since May 2022) building custom themes, e-commerce stores and web apps. Developed 70+ websites, including 40 WordPress sites and 23 Shopify D2C stores, for clients in India and abroad. Strong in WordPress (Elementor Pro, ACF, Custom Post Types, Gutenberg), WooCommerce, Shopify Liquid, PHP and JavaScript, with working experience in React.js and Next.js. Focused on fast, responsive, user-friendly builds with 90+ PageSpeed scores.',

  skills: [
    { label: 'Platforms', value: 'WordPress, WooCommerce, Shopify (Online Store 2.0), Wix, Webflow' },
    { label: 'Languages', value: 'PHP, JavaScript (ES6+), HTML5, CSS3 / SASS, Liquid, MySQL' },
    { label: 'WordPress', value: 'Custom themes, custom plugin development, theme customization, Elementor / Elementor Pro, SiteOrigin Page Builder, Gutenberg, ACF, Custom Post Types' },
    { label: 'Shopify', value: 'Theme customization, custom sections and blocks, Liquid templates, metafields, cart drawer and checkout UX' },
    { label: 'Front-end', value: 'React.js, Next.js, Tailwind CSS, Bootstrap 5, responsive design' },
    { label: 'Hosting and Performance', value: 'cPanel, DNS, SSL, Cloudflare, site migration, backups; WP Rocket, LiteSpeed Cache, image optimization (WebP), PageSpeed 90+' },
    { label: 'Tools', value: 'Git / GitHub, Figma to WordPress, troubleshooting, AI-assisted development (Claude Code)' },
  ],

  jobs: [
    {
      title: 'Sr. WordPress Developer & Shopify Specialist',
      dates: 'Oct 2025 – Present',
      company: 'Lantern Digital (SEO & Performance Marketing Agency)',
      location: 'Ahmedabad, Gujarat',
      bullets: [
        'Develop and maintain custom WordPress, WooCommerce and Shopify websites with a focus on speed and clean, user-friendly design.',
        'Built internal Next.js / React.js web apps for the agency: Lockr (secure credential management) and ZeroBugs (visual bug reporter and tracker).',
        'Customize Shopify themes with Liquid, and build responsive WordPress pages with Elementor Pro, Custom Post Types and ACF.',
        'Manage hosting server setup, troubleshooting and performance optimization, keeping sites at 90+ PageSpeed.',
      ],
    },
    {
      title: 'Sr. WordPress Developer',
      dates: 'Oct 2024 – Sep 2025',
      company: 'MarketinCrew (360° Digital Marketing Agency)',
      location: 'Mumbai, Maharashtra (On-site & Remote)',
      bullets: [
        'Managed international WordPress and Shopify projects, designing and optimizing high-performance web solutions.',
        'Set up page builders, marketing tracking and landing pages built for lead capture, with smooth client handoffs.',
      ],
    },
    {
      title: 'WordPress Developer',
      dates: 'Feb 2023 – Sep 2024',
      company: 'Brand Chanakya (Digital Marketing & Web Agency)',
      location: 'Udaipur, Rajasthan',
      bullets: [
        'Full-time WordPress developer handling custom development, theme customization and client website maintenance.',
        'Built and launched 20+ commercial, healthcare, e-commerce and corporate websites.',
        'Used Custom Post Types, ACF, Elementor Pro templates and WooCommerce, with cross-browser responsive layouts.',
      ],
    },
    {
      title: 'WordPress Developer',
      dates: 'Oct 2022 – Feb 2023',
      company: 'Lakebrains Technologies',
      location: 'Udaipur, Rajasthan',
      bullets: [
        'Built 5+ websites from scratch and managed 10+ client websites on tight deadlines.',
        'Handled DNS, SSL, cPanel migrations and child-theme changes with custom PHP and Bootstrap.',
      ],
    },
    {
      title: 'Front-End Developer Associate',
      dates: 'May 2022 – Aug 2022',
      company: 'Fusion Business Solutions Pvt. Ltd.',
      location: 'Udaipur, Rajasthan',
      bullets: [
        'Built front-end modules for several projects using HTML, CSS, JavaScript, Bootstrap, React and Next.js.',
      ],
    },
  ],

  projects: [
    { name: 'Lockr', note: 'Next.js, React, Tailwind; credential vault', domain: 'lockr.lantern-digital.com', url: 'https://lockr.lantern-digital.com' },
    { name: 'ZeroBugs', note: 'Next.js, React, Tailwind; bug tracker + Chrome extension', domain: 'zerobugs.lantern-digital.com', url: 'https://zerobugs.lantern-digital.com' },
    { name: 'Africa Eco Expeditions', note: 'WordPress, custom development, ACF', domain: 'africaecoexpeditions.com', url: 'https://www.africaecoexpeditions.com' },
    { name: 'DOLO Pain Relief', note: 'WordPress custom theme, pharma product range', domain: 'dolopainrelief.com', url: 'https://dolopainrelief.com' },
    { name: 'Gastrium', note: 'WordPress custom theme, acidity relief brand', domain: 'gastrium.in', url: 'https://gastrium.in' },
    { name: 'Ancient Builders (ABC)', note: 'WordPress custom theme, GSAP; UAE construction', domain: 'ancientbuilders.ae', url: 'https://ancientbuilders.ae' },
    { name: 'Hey Safaris', note: 'WordPress, travel booking', domain: 'heysafaris.com', url: 'https://heysafaris.com' },
    { name: 'RB Wovens', note: 'WordPress, B2B catalog', domain: 'rbwovens.com', url: 'https://rbwovens.com' },
    { name: 'Jawaharat', note: 'WooCommerce, jewellery e-commerce', domain: 'jawaharat.in', url: 'https://jawaharat.in' },
    { name: 'Trendy Jewel', note: 'WooCommerce, Elementor Pro', domain: 'trendyjewel.in', url: 'https://trendyjewel.in' },
    { name: 'YWCA of Bombay', note: 'WordPress, Elementor Pro', domain: 'ywcabombay.co.in', url: 'https://www.ywcabombay.co.in' },
    { name: 'Udaipur Patrika', note: 'WordPress, news portal, LiteSpeed Cache', domain: 'udaipurpatrika.com', url: 'https://udaipurpatrika.com' },
    { name: 'GTScx', note: 'Wix, AI CX platform', domain: 'gtscx.ai', url: 'https://www.gtscx.ai' },
    { name: 'Bnzgreen', note: 'React, Tailwind; carbon offset platform', domain: 'bnzgreen.io', url: 'https://bnzgreen.io' },
    { name: 'Narivitos', note: "women's multivitamin D2C e-commerce", domain: 'narivitos.com', url: 'https://narivitos.com' },
    { name: 'Digibcard', note: 'Next.js, React; NFC / QR digital business cards', domain: 'digibcard.com', url: 'https://digibcard.com' },
  ],

  shopify: [
    { name: 'Cotton Cottage', domain: 'cottoncottageindia.com', url: 'https://cottoncottageindia.com' },
    { name: 'Force USA India', domain: 'forceusa.in', url: 'https://forceusa.in' },
    { name: 'The Cacti Store', domain: 'thecactistore.com', url: 'https://thecactistore.com' },
    { name: 'Hoyo Social', domain: 'hoyosocial.com', url: 'https://hoyosocial.com' },
    { name: 'Mansi Jewels', domain: 'mansijewels.in', url: 'https://mansijewels.in' },
    { name: 'SVD Jewels', domain: 'svdjewels.com', url: 'https://svdjewels.com' },
    { name: 'Cosa Nostraa', domain: 'cosanostraa.com', url: 'https://cosanostraa.com' },
    { name: 'House of Yarane', domain: 'houseofyarane.com', url: 'https://houseofyarane.com/pages/hoy' },
    { name: 'Vibha Amitt', domain: 'vibhamitt.com', url: 'https://vibhamitt.com' },
    { name: 'Embark Perfumes', domain: 'embarkperfumes.com', url: 'https://www.embarkperfumes.com' },
    { name: 'Rosada Baby', domain: 'rosadababy.com', url: 'https://rosadababy.com' },
    { name: 'SkinInspired', domain: 'skininspired.in', url: 'https://skininspired.in' },
    { name: 'Auli Lifestyle', domain: 'aulilifestyle.com', url: 'https://aulilifestyle.com' },
    { name: 'Mittal Teas', domain: 'mittalteas.com', url: 'https://mittalteas.com' },
    { name: 'Varco Leg Care', domain: 'varcolegcare.com', url: 'https://varcolegcare.com' },
    { name: 'Mysig & Co.', domain: 'mysig.in', url: 'https://mysig.in' },
    { name: 'Nitzana Artisanal Bakery', domain: 'nitzana.in', url: 'https://nitzana.in' },
    { name: 'The Pink Foundry', domain: 'thepinkfoundry.com', url: 'https://thepinkfoundry.com' },
    { name: 'Diaidesigns', domain: 'diaidesigns.com', url: 'https://diaidesigns.com' },
    { name: 'XTEP India', domain: 'xtepindia.com', url: 'https://xtepindia.com' },
    { name: 'Sacred Grove', domain: 'sacredgrove.in', url: 'https://sacredgrove.in' },
    { name: 'Naksh Jewels', domain: 'nakshforyou.com', url: 'https://www.nakshforyou.com' },
    { name: 'Ivana Jewels', domain: 'ivanajewels.com', url: 'https://ivanajewels.com' },
  ],

  education: [
    { degree: 'Bachelor of Technology', dates: '2017 – 2021', school: 'Rajasthan Technical University (RTU), Kota', score: '68%' },
    { degree: 'Senior Secondary (12th Science / Maths)', dates: '2016 – 2017', school: 'RBSE Board', score: '69%' },
  ],

  languages: 'English, Hindi',
};

export function resumeAsPlainText(): string {
  const r = RESUME;
  const lines: string[] = [
    r.name,
    `${r.role} | ${r.experience}`,
    `${r.location} | ${r.phone} | ${r.email}`,
    `LinkedIn: ${r.linkedin.label}`,
    '',
    'PROFESSIONAL SUMMARY',
    r.summary,
    '',
    'TECHNICAL SKILLS',
    ...r.skills.map(s => `- ${s.label}: ${s.value}`),
    '',
    'WORK EXPERIENCE',
  ];
  for (const j of r.jobs) {
    lines.push(`${j.title} | ${j.dates}`, `${j.company} | ${j.location}`, ...j.bullets.map(b => `- ${b}`), '');
  }
  lines.push('SELECTED PROJECTS', ...r.projects.map(p => `- ${p.name} (${p.note}) – ${p.domain}`), '');
  lines.push('SHOPIFY STORES DELIVERED', ...r.shopify.map(s => `- ${s.name} – ${s.domain}`), '');
  lines.push('EDUCATION');
  for (const e of r.education) lines.push(`${e.degree} | ${e.dates}`, `${e.school} | ${e.score}`);
  lines.push('', 'LANGUAGES', r.languages);
  return lines.join('\n');
}
