'use client';

import React, { useState, useMemo } from 'react';
import { 
  Clock, 
  MapPin, 
  Mail, 
  Phone, 
  Download, 
  Copy, 
  CheckCircle2, 
  ChevronUp, 
  ChevronDown, 
  ShoppingBag, 
  Code2, 
  Terminal, 
  GraduationCap, 
  Briefcase, 
  Send, 
  Menu, 
  X, 
  ArrowUpRight,
  Check
} from 'lucide-react';
import { PROJECTS } from './data/projects';

export default function HomePage() {
  const [currentFilter, setCurrentFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isResumeExpanded, setIsResumeExpanded] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Download the designed resume PDF (source: resume-pdf/resume.html)
  const handlePrintResume = () => {
    const link = document.createElement('a');
    link.href = '/Raman_Kumar_WordPress_Shopify_Developer_CV.pdf';
    link.download = 'Raman_Kumar_WordPress_Shopify_Developer_CV.pdf';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  // Inquiry form states
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderMsg, setSenderMsg] = useState('');

  // Toast notification
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const copyText = (text: string, label: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        triggerToast(`${label} copied to clipboard!`);
      }).catch(() => {
        triggerToast('Failed to copy');
      });
    }
  };

  // Filter projects
  const filteredProjects = useMemo(() => {
    return PROJECTS.filter(project => {
      let matchesCategory = true;
      if (currentFilter !== 'all') {
        if (currentFilter === 'WordPress') {
          matchesCategory = project.category === 'WordPress';
        } else if (currentFilter === 'Shopify') {
          matchesCategory = project.category === 'Shopify';
        } else if (currentFilter === 'Wix') {
          matchesCategory = project.category === 'Wix' || project.category === 'Web App';
        } else {
          matchesCategory = project.industry === currentFilter;
        }
      }

      let matchesSearch = true;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const titleMatch = project.title.toLowerCase().includes(q);
        const tagMatch = project.tag.toLowerCase().includes(q);
        const descMatch = project.description.toLowerCase().includes(q);
        const techMatch = project.tech.some(t => t.toLowerCase().includes(q));
        matchesSearch = titleMatch || tagMatch || descMatch || techMatch;
      }

      return matchesCategory && matchesSearch;
    });
  }, [currentFilter, searchQuery]);

  const totalCount = PROJECTS.length;
  const wpCount = PROJECTS.filter(p => p.category === 'WordPress').length;
  const shopifyCount = PROJECTS.filter(p => p.category === 'Shopify').length;
  const wixAppCount = PROJECTS.filter(p => p.category === 'Wix' || p.category === 'Web App').length;
  const ecomCount = PROJECTS.filter(p => p.industry === 'E-Commerce & D2C').length;
  const healthCount = PROJECTS.filter(p => p.industry === 'Healthcare & Clinical').length;
  const corpCount = PROJECTS.filter(p => p.industry === 'Corporate & Tech').length;

  // Full ATS plain text copy
  const copyAtsResume = () => {
    const wpList = PROJECTS.filter(p => p.category === 'WordPress').map(p => p.title).join(', ');
    const shopifyList = PROJECTS.filter(p => p.category === 'Shopify').map(p => p.title).join(', ');
    const wixList = PROJECTS.filter(p => p.category === 'Wix').map(p => p.title).join(', ');
    const otherList = PROJECTS.filter(p => p.category === 'Web App').map(p => p.title).join(', ');

    const atsText = `
RAMAN KUMAR
WordPress & Shopify Developer | Front-End Developer
Location: Ahmedabad, Gujarat, India
Phone: +91 7230899299
Email: developerraman10@gmail.com
Experience: 4 Years, 7 Months (May 2022 – Nov 2026)

OBJECTIVE & PROFESSIONAL SUMMARY
I aspire to join an organization where I can apply my knowledge and skills to contribute towards achieving the organization's goals. I am keen to learn and grow, and I believe that working in such an environment will provide me with valuable work experience. My objective is to become a professional in my field along with the organization's growth.
WordPress and Shopify Developer with 4 Years, 7 Months of experience, based in Ahmedabad, Gujarat. Proficient in WordPress (Elementor / Elementor Pro, Custom Post Types, Advance Custom Field, Gutenberg Editor, Theme Customization, Speed Optimization), Shopify (Liquid), WooCommerce, Wix, PHP, HTML/CSS, JavaScript, Bootstrap, Tailwind CSS, React, Next.js, and Hosting Server management. Delivered ${totalCount}+ websites across WordPress, Shopify, Wix, and web platforms.

TECHNICAL SKILLS
- WordPress & CMS: WordPress Front-end, Custom Plugin Development, Elementor / Elementor Pro, SiteOrigin Page Builder, Gutenberg Editor, Advance Custom Field (ACF), Custom Post Type, Theme Customization using Page-Builders, WooCommerce, Wix, Troubleshooting
- Shopify & E-Commerce: Shopify, Liquid, WooCommerce
- Front-End: HTML/CSS, JavaScript, Bootstrap, Tailwind CSS, React, Next.js
- Backend & Hosting: PHP, Hosting Server, Speed Optimization, GitHub
- Soft Skills: Leadership, Communication, Creativity, Problem Solving, Enthusiasm, Public Speaking

WORK EXPERIENCE
1. WordPress & Shopify Developer — Lantern Digital
   Oct 2025 – Nov 2026 (1 Year, 2 Months | Joined 13 Oct 2025) | Ahmedabad, Gujarat
   - Designing, developing, and optimizing high-performance WordPress, WooCommerce, and Shopify websites.
   - Built internal Next.js & React.js SaaS platforms including Lockr (Secure Credential Management) and ZeroBugs (Visual Bug Reporter & Tracker).
   - Customizing themes with Elementor Pro, Liquid, ACF, Custom Post Types, and speed optimization.

2. WordPress Developer — MarketinCrew
   Oct 2024 – Sep 2025 (1 Year) | Mumbai, Maharashtra (Remote · International Projects)
   - WordPress and Shopify Developer at Marketincrew, managing international projects with expertise in designing and optimizing high-performance web solutions.

3. WordPress Developer — Brand Chanakya
   Feb 2023 – Sep 2024 (1 Year, 8 Months) | Udaipur, Rajasthan
   - Full-time WordPress Developer at Brand Chanakya, specializing in development and maintenance.
   - Experienced in creating user-friendly websites with strong design and functionality.

4. WordPress Developer — Lakebrains Technologies
   Oct 2022 – Feb 2023 (5 Months) | Udaipur, Rajasthan
   - Worked as a website developer. Built over 5 websites and managed more than 10 websites for a short time.

5. Front-End Developer Associate — Fusion Business Solutions Pvt. Ltd.
   May 2022 – Aug 2022 (4 Months) | Udaipur, Rajasthan
   - Worked as a Front-End Developer, handling several projects using HTML, CSS, JavaScript, Bootstrap, React, and Next.js within the organization.

PROJECTS DELIVERED (${totalCount}+ WEBSITES)
- WordPress Projects (${wpCount}): ${wpList}.
- Shopify Projects (${shopifyCount}): ${shopifyList}.
- Wix Projects (6): ${wixList}.
- Other Projects (3): ${otherList}.

EDUCATION
- Bachelor Of Technology (RTU, Kota) | 2017 – 2021 | 68%
- 12th (Science/Maths) (RBSE Board) | 2016 – 2017 | 69%

LANGUAGES: English, Hindi
PERSONAL DETAILS: Date of Birth: 10 OCT 1999 | Marital Status: SINGLE
    `.trim();

    copyText(atsText, 'Full ATS Resume');
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project Inquiry from ${senderName} via Portfolio`);
    const body = encodeURIComponent(`Name: ${senderName}\nEmail: ${senderEmail}\n\nProject Details:\n${senderMsg}`);
    window.location.href = `mailto:developerraman10@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <>
      {/* ==================== HEADER / NAV ==================== */}
      <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-slate-200/80 no-print">
        <div className="portfolio-container">
          <div className="flex items-center justify-between h-16 md:h-20">
            
            {/* Brand / Profile Info */}
            <a href="#top" className="flex items-center gap-3 group focus:outline-none">
              <div className="relative w-10 h-10 md:w-11 md:h-11 rounded-full overflow-hidden border-2 border-slate-900 shadow-sm shrink-0">
                <img 
                  src="/raman-kumar.jpg" 
                  alt="Raman Kumar" 
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-300"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 text-sm md:text-base leading-none group-hover:text-blue-600 transition">Raman Kumar</span>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-blue-50 text-blue-700 border border-blue-200">4.5+ Years Exp</span>
                </div>
                <p className="text-[11px] text-slate-500 font-medium truncate mt-0.5">WordPress &amp; Shopify Developer · Ahmedabad</p>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-xs xl:text-sm font-semibold text-slate-700">
              <a href="#experience" className="px-3 py-1.5 rounded-lg hover:text-blue-600 hover:bg-slate-50 transition">Experience</a>
              <a href="#projects" className="px-3 py-1.5 rounded-lg hover:text-blue-600 hover:bg-slate-50 transition">
                Projects <span className="ml-1 px-1.5 py-0.5 rounded-full text-[10px] bg-slate-100 font-mono text-slate-600">{totalCount}+</span>
              </a>
              <a href="#shopify-stores" className="px-3 py-1.5 rounded-lg hover:text-emerald-700 hover:bg-emerald-50 text-emerald-800 font-bold transition">
                Shopify <span className="ml-1 px-1.5 py-0.5 rounded-full text-[10px] bg-emerald-100 font-mono text-emerald-800">{shopifyCount}</span>
              </a>
              <a href="#skills" className="px-3 py-1.5 rounded-lg hover:text-blue-600 hover:bg-slate-50 transition">Skills</a>
              <a href="#ats-resume" className="px-3 py-1.5 rounded-lg hover:text-blue-600 hover:bg-slate-50 transition">ATS Resume</a>
              <a href="#contact" className="px-3 py-1.5 rounded-lg hover:text-blue-600 hover:bg-slate-50 transition">Contact</a>
            </nav>

            {/* Header Actions: WhatsApp & Print */}
            <div className="hidden sm:flex items-center gap-2.5">
              <a 
                href="https://wa.me/917230899299?text=Hi%20Raman,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect!" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
                <span>WhatsApp</span>
              </a>
              <button 
                onClick={handlePrintResume} 
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-xs transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Resume PDF</span>
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-700 hover:text-slate-900 focus:outline-none" 
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-2">
            <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-semibold text-slate-700 hover:text-blue-600">Professional Experience</a>
            <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-semibold text-slate-700 hover:text-blue-600">Featured Projects ({totalCount}+)</a>
            <a href="#shopify-stores" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-semibold text-emerald-800 hover:text-emerald-900">Shopify Stores ({shopifyCount})</a>
            <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-semibold text-slate-700 hover:text-blue-600">Technical Skills</a>
            <a href="#ats-resume" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-semibold text-slate-700 hover:text-blue-600">Interactive ATS Resume</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-semibold text-slate-700 hover:text-blue-600">Contact Raman</a>
            <div className="pt-2 flex gap-2">
              <a 
                href="https://wa.me/917230899299?text=Hi%20Raman,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect!" 
                target="_blank" 
                className="flex-1 text-center py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold"
              >
                WhatsApp
              </a>
              <button onClick={handlePrintResume} className="flex-1 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold">
                Save PDF
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="main-content" className="flex-1">

        {/* ==================== HERO / TOP SECTION ==================== */}
        <section id="top" className="relative bg-architectural-grid pt-8 pb-14 md:pt-14 md:pb-20 border-b border-slate-200 no-print">
          <div className="portfolio-container">
            
            {/* Live Status Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-3 sm:px-4 sm:py-2.5 mb-8 rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="text-xs sm:text-sm font-semibold text-slate-800">WordPress &amp; Shopify Developer @ Lantern Digital (Oct 2025 – Nov 2026)</span>
                <span className="hidden md:inline-block text-slate-300">|</span>
                <span className="hidden md:inline-block text-xs text-slate-600">Available for WordPress, Shopify &amp; Full-Stack Web Projects</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-50 px-3 py-1 rounded-xl border border-slate-200/80">
                <Clock className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span className="text-[11px] sm:text-xs font-mono text-slate-600">Total Experience:</span>
                <span className="text-xs sm:text-sm font-mono font-bold text-slate-900">4 Years, 7 Months</span>
              </div>
            </div>

            {/* Hero Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              
              {/* Left Column: Bio & Highlights */}
              <div className="lg:col-span-7 xl:col-span-8 space-y-6">
                
                <div className="inline-flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-semibold tracking-wide">
                    <span>WordPress Expert · Shopify Specialist · React.js &amp; Next.js</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-50 text-blue-800 border border-blue-200 text-xs font-semibold">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Ahmedabad, Gujarat, India</span>
                  </span>
                </div>

                <div className="space-y-3">
                  <h1 className="text-3xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                    Hi, I&apos;m <span className="text-blue-600">Raman Kumar</span>.
                    <span className="block text-slate-800 text-2xl sm:text-4xl xl:text-5xl mt-2 font-bold">Building High-Performance WordPress &amp; Shopify Stores.</span>
                  </h1>
                  <p className="text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed max-w-3xl">
                    WordPress &amp; Shopify Developer with <strong className="text-slate-900 font-bold underline decoration-blue-500/40 underline-offset-4">4 Years, 7 Months of professional experience</strong> based in Ahmedabad, Gujarat. I specialize in designing and engineering <strong className="text-slate-900 font-semibold">{totalCount}+ live websites</strong>, including <strong className="text-slate-900 font-semibold">custom Shopify Liquid storefronts</strong>, <strong className="text-slate-900 font-semibold">WooCommerce e-commerce systems</strong>, <strong className="text-slate-900 font-semibold">bespoke WordPress solutions (Elementor Pro, ACF, Gutenberg)</strong>, and <strong className="text-slate-900 font-semibold">modern React.js &amp; Next.js web applications</strong> with 90+ PageSpeed scores.
                  </p>
                </div>

                {/* Career at a Glance 3-Card Box */}
                <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                      <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700">Experience &amp; Delivery</h2>
                    </div>
                    <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md font-semibold">Career at a Glance</span>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Total Experience</p>
                      <p className="text-lg sm:text-xl font-extrabold text-slate-900 font-mono mt-0.5">4 Years, 7 Months</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">May 2022 – Nov 2026</p>
                    </div>
                    <div className="p-3 rounded-xl bg-emerald-50/50 border border-emerald-200/70">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800">Lantern Digital</p>
                      <p className="text-lg sm:text-xl font-extrabold text-slate-900 font-mono mt-0.5">1 Year, 2 Months</p>
                      <p className="text-[11px] text-slate-600 mt-0.5">Oct 2025 – Nov 2026</p>
                    </div>
                    <div className="p-3 rounded-xl bg-blue-50/50 border border-blue-200/70">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">Production Delivery</p>
                      <p className="text-lg sm:text-xl font-extrabold text-slate-900 font-mono mt-0.5">{totalCount}+ Websites</p>
                      <p className="text-[11px] text-slate-600 mt-0.5">{wpCount} WP · {shopifyCount} Shopify · {wixAppCount} Wix/Apps</p>
                    </div>
                  </div>

                  {/* Companies Pills */}
                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mr-1">Companies:</span>
                    <a href="#exp-lantern" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 text-xs font-semibold text-slate-800 transition shadow-2xs">
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                      <span>Lantern Digital (1Y 2M)</span>
                    </a>
                    <a href="#exp-marketincrew" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 text-xs font-semibold text-slate-800 transition shadow-2xs">
                      <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                      <span>MarketinCrew (1Y)</span>
                    </a>
                    <a href="#exp-brandchanakya" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 text-xs font-semibold text-slate-800 transition shadow-2xs">
                      <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                      <span>Brand Chanakya (1Y 8M)</span>
                    </a>
                    <a href="#exp-lakebrains" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 text-xs font-semibold text-slate-800 transition shadow-2xs">
                      <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                      <span>Lakebrains Tech (5M)</span>
                    </a>
                    <a href="#exp-fusion" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 text-xs font-semibold text-slate-800 transition shadow-2xs">
                      <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                      <span>Fusion Business (4M)</span>
                    </a>
                  </div>
                </div>

                {/* Hero CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a href="#projects" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition shadow-xs">
                    <Terminal className="w-4 h-4 text-emerald-400" />
                    <span>Explore {totalCount}+ Live Projects</span>
                  </a>
                  <a href="#shopify-stores" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition shadow-xs">
                    <ShoppingBag className="w-4 h-4" />
                    <span>{shopifyCount} Live Shopify Stores</span>
                  </a>
                  <button onClick={handlePrintResume} className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 text-sm font-semibold transition cursor-pointer shadow-2xs">
                    <Download className="w-4 h-4 text-blue-600" />
                    <span>Save Resume as PDF</span>
                  </button>
                </div>

                {/* Contact Links Ribbon */}
                <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-600 font-medium">
                  <a href="mailto:developerraman10@gmail.com" className="inline-flex items-center gap-1.5 hover:text-blue-600 transition">
                    <Mail className="w-4 h-4 text-slate-400" />
                    <span>developerraman10@gmail.com</span>
                  </a>
                  <a href="tel:+917230899299" className="inline-flex items-center gap-1.5 hover:text-blue-600 transition">
                    <Phone className="w-4 h-4 text-slate-400" />
                    <span>+91 7230899299</span>
                  </a>
                  <a 
                    href="https://wa.me/917230899299?text=Hi%20Raman,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect!" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-1.5 text-emerald-700 hover:text-emerald-800 font-semibold transition"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
                    <span>WhatsApp Direct</span>
                  </a>
                </div>

              </div>

              {/* Right Column: Profile Card */}
              <div className="lg:col-span-5 xl:col-span-4">
                <div className="relative mx-auto max-w-sm lg:max-w-none">
                  {/* Glow backdrop */}
                  <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-slate-200 via-blue-100 to-emerald-100 opacity-70 blur-lg -z-10"></div>
                  
                  <div className="bg-white rounded-3xl border border-slate-200/90 p-3 sm:p-4 shadow-md">
                    
                    {/* Photo Container */}
                    <div className="relative aspect-4/5 w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                      <img 
                        src="/raman-kumar.jpg" 
                        alt="Raman Kumar — WordPress &amp; Shopify Developer" 
                        className="w-full h-full object-cover object-top hover:scale-103 transition duration-500"
                      />
                      
                      {/* Top Badge */}
                      <div className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-xs border border-slate-200 shadow-xs flex items-center gap-1.5 text-xs font-bold text-slate-900">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{totalCount}+ Websites Delivered</span>
                      </div>

                      {/* Bottom Overlay */}
                      <div className="absolute inset-x-3 bottom-3 p-3.5 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-sm">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <p className="text-sm font-extrabold text-slate-900">Raman Kumar</p>
                            <p className="text-[11px] font-medium text-slate-600">WordPress · Shopify · React.js · Next.js</p>
                          </div>
                          <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-white font-mono text-xs font-bold shrink-0">4Y, 7M Exp</span>
                        </div>
                      </div>
                    </div>

                    {/* 4 Quick Stats Below Photo */}
                    <div className="mt-3.5 grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs shrink-0">WP</div>
                        <div>
                          <p className="font-bold text-slate-900">{wpCount} Sites</p>
                          <p className="text-[10px] text-slate-500">WordPress &amp; ACF</p>
                        </div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-emerald-50/60 border border-emerald-200/70 flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs shrink-0">SP</div>
                        <div>
                          <p className="font-bold text-slate-900">{shopifyCount} Stores</p>
                          <p className="text-[10px] text-slate-500">Shopify &amp; Liquid</p>
                        </div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-xs shrink-0">WX</div>
                        <div>
                          <p className="font-bold text-slate-900">9+ Portals</p>
                          <p className="text-[10px] text-slate-500">Wix &amp; Web Apps</p>
                        </div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-purple-50/60 border border-purple-200/70 flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xs shrink-0">90+</div>
                        <div>
                          <p className="font-bold text-slate-900">Fast Speed</p>
                          <p className="text-[10px] text-slate-500">PageSpeed Score</p>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* ==================== PROFESSIONAL EXPERIENCE SECTION ==================== */}
        <section id="experience" className="py-14 md:py-20 bg-white border-b border-slate-200 no-print">
          <div className="portfolio-container">
            
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-semibold uppercase tracking-wider mb-3">
                  <Briefcase className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Career Progression &amp; Companies Worked With</span>
                </div>
                <h2 id="experience-heading" className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-900">Professional Experience (4 Years, 7 Months)</h2>
                <p className="mt-2 text-slate-600 text-sm sm:text-base max-w-2xl leading-relaxed">
                  Proven track record from Front-End Developer Associate to managing international WordPress, WooCommerce, and Shopify projects across leading technology agencies.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-slate-500">Continuous Tenure:</span>
                <span className="px-3 py-1 rounded-xl bg-slate-100 border border-slate-200 text-xs font-mono font-bold text-slate-900">May 2022 – Nov 2026 (4Y 7M)</span>
              </div>
            </div>

            {/* Experience Timeline Cards */}
            <div className="space-y-6">

              {/* 1. Lantern Digital */}
              <article id="exp-lantern" className="rounded-2xl border-2 border-emerald-500/80 bg-gradient-to-br from-emerald-50/30 via-white to-white p-6 sm:p-7 shadow-sm transition hover:shadow-md">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider">WordPress &amp; Shopify Specialist</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-semibold border border-slate-200">Joined 13 Oct 2025</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900">WordPress &amp; Shopify Developer — Full-Stack &amp; E-Commerce Specialist</h3>
                    <p className="text-sm font-semibold text-emerald-800 mt-0.5">Lantern Digital (SEO &amp; Performance Marketing Agency) <span className="text-slate-400 font-normal">· Ahmedabad, Gujarat (Full-Time)</span></p>
                  </div>
                  <div className="text-left md:text-right shrink-0">
                    <span className="inline-block px-3 py-1 rounded-xl bg-emerald-100/80 text-emerald-900 font-mono text-xs font-bold">Oct 2025 – Nov 2026</span>
                    <p className="text-[11px] text-slate-500 mt-1 font-semibold">1 Year, 2 Months</p>
                  </div>
                </div>
                
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  Leading the development, optimization, and architectural maintenance of custom WordPress, WooCommerce, and Shopify stores, alongside internal Next.js &amp; React.js SaaS products including <strong className="text-slate-900">Lockr</strong> (Secure Credential Management) and <strong className="text-slate-900">ZeroBugs</strong> (Visual Bug Reporter &amp; Tracker). Engineered bespoke Shopify Liquid templates, high-converting checkout flows, and responsive web systems while maintaining 90+ PageSpeed benchmarks.
                </p>

                <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-semibold text-slate-400 mr-1">Core Tech:</span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 text-xs font-medium">WordPress</span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 text-xs font-medium">Shopify Liquid</span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 text-xs font-medium">Elementor Pro</span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 text-xs font-medium">WooCommerce</span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 text-xs font-medium">ACF</span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 text-xs font-medium">Speed Optimization</span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 text-xs font-medium">PHP</span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 text-xs font-medium">React.js</span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 text-xs font-medium">Next.js</span>
                </div>
              </article>

              {/* 2. Marketincrew */}
              <article id="exp-marketincrew" className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-2xs transition hover:shadow-md">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-wider border border-blue-200">International Projects</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900">WordPress Developer — International Web Solutions</h3>
                    <p className="text-sm font-semibold text-blue-800 mt-0.5">MarketinCrew (360° Digital Marketing Agency) <span className="text-slate-400 font-normal">· Mumbai, Maharashtra (Remote · International Projects)</span></p>
                  </div>
                  <div className="text-left md:text-right shrink-0">
                    <span className="inline-block px-3 py-1 rounded-xl bg-slate-100 text-slate-800 font-mono text-xs font-bold">Oct 2024 – Sep 2025</span>
                    <p className="text-[11px] text-slate-500 mt-1 font-semibold">1 Year</p>
                  </div>
                </div>
                
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  Managed international web development projects with expertise in designing and optimizing high-performance web solutions. Configured modern page builders, integrated marketing tracking funnels, and optimized landing pages for high lead capture rates and seamless client handoffs.
                </p>

                <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-semibold text-slate-400 mr-1">Core Tech:</span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium">WordPress</span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium">Shopify</span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium">Elementor Pro</span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium">International Web Solutions</span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium">cPanel Hosting</span>
                </div>
              </article>

              {/* 3. Brand Chanakya */}
              <article id="exp-brandchanakya" className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-2xs transition hover:shadow-md">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[10px] font-bold uppercase tracking-wider border border-amber-200">Full-Time Specialist</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900">WordPress Developer — Theme Customization &amp; Client Maintenance</h3>
                    <p className="text-sm font-semibold text-slate-800 mt-0.5">Brand Chanakya (Digital Marketing &amp; Web Agency) <span className="text-slate-400 font-normal">· Udaipur, Rajasthan (On-site · Full-Time)</span></p>
                  </div>
                  <div className="text-left md:text-right shrink-0">
                    <span className="inline-block px-3 py-1 rounded-xl bg-slate-100 text-slate-800 font-mono text-xs font-bold">Feb 2023 – Sep 2024</span>
                    <p className="text-[11px] text-slate-500 mt-1 font-semibold">1 Year, 8 Months</p>
                  </div>
                </div>
                
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  Served as full-time WordPress Developer specializing in custom development, theme customization, and client website maintenance. Built and launched over 20 commercial, healthcare, e-commerce, and corporate websites. Expertly implemented Custom Post Types (CPT), Advanced Custom Fields (ACF), Elementor Pro templates, and cross-browser responsiveness.
                </p>

                <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-semibold text-slate-400 mr-1">Core Tech:</span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium">WordPress</span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium">Elementor Pro</span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium">Custom Post Types</span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium">ACF</span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium">WooCommerce</span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium">HTML5/CSS3</span>
                </div>
              </article>

              {/* 4. Lakebrains Technologies */}
              <article id="exp-lakebrains" className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-2xs transition hover:shadow-md">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-semibold border border-slate-200">5 Months</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900">WordPress Developer — Website &amp; Hosting Specialist</h3>
                    <p className="text-sm font-semibold text-slate-800 mt-0.5">Lakebrains Technologies <span className="text-slate-400 font-normal">· Udaipur, Rajasthan (On-site · Full-Time)</span></p>
                  </div>
                  <div className="text-left md:text-right shrink-0">
                    <span className="inline-block px-3 py-1 rounded-xl bg-slate-100 text-slate-800 font-mono text-xs font-bold">Oct 2022 – Feb 2023</span>
                    <p className="text-[11px] text-slate-500 mt-1 font-semibold">5 Months</p>
                  </div>
                </div>
                
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  Built over 5 full-scale websites from scratch and managed more than 10 websites on tight turnaround deadlines. Managed DNS record setups, SSL installations, cPanel migrations, and theme child-theme modifications with custom PHP and Bootstrap styling.
                </p>

                <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-semibold text-slate-400 mr-1">Core Tech:</span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium">WordPress</span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium">PHP</span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium">Bootstrap</span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium">Server Hosting</span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium">DNS &amp; SSL</span>
                </div>
              </article>

              {/* 5. Fusion Business Solutions */}
              <article id="exp-fusion" className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-2xs transition hover:shadow-md">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-semibold border border-slate-200">Career Foundation</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900">Front-End Developer Associate — UI/UX &amp; Web Development</h3>
                    <p className="text-sm font-semibold text-slate-800 mt-0.5">Fusion Business Solutions Pvt. Ltd. <span className="text-slate-400 font-normal">· Udaipur, Rajasthan (On-site · Full-Time)</span></p>
                  </div>
                  <div className="text-left md:text-right shrink-0">
                    <span className="inline-block px-3 py-1 rounded-xl bg-slate-100 text-slate-800 font-mono text-xs font-bold">May 2022 – Aug 2022</span>
                    <p className="text-[11px] text-slate-500 mt-1 font-semibold">4 Months</p>
                  </div>
                </div>
                
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  Developed modern user interfaces and front-end modules handling several projects using HTML5, CSS3, JavaScript (ES6), Bootstrap, React, and Next.js within the organization. Ensured cross-device compatibility, accessibility, and high performance.
                </p>

                <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-semibold text-slate-400 mr-1">Core Tech:</span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium">React</span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium">Next.js</span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium">JavaScript</span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium">Bootstrap</span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium">HTML5/CSS3</span>
                </div>
              </article>

            </div>

          </div>
        </section>

        {/* ==================== FEATURED PROJECTS SECTION ==================== */}
        <section id="projects" className="py-14 md:py-20 bg-slate-50/70 border-b border-slate-200 no-print">
          <div className="portfolio-container">
            
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-semibold uppercase tracking-wider mb-3">
                  <Code2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Delivered Portfolio ({PROJECTS.length} Projects)</span>
                </div>
                <h2 id="projects-heading" className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-900">Featured WordPress, E-Commerce &amp; Web Projects</h2>
                <p className="mt-2 text-slate-600 text-sm sm:text-base max-w-2xl">
                  Commercial websites, e-commerce stores, healthcare platforms, and digital products engineered for speed, conversion rate optimization, and measurable client results.
                </p>
              </div>
            </div>

            {/* Filter Buttons & Search */}
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-8">
              
              {/* Category Pills */}
              <div className="flex flex-wrap items-center gap-1.5" id="category-filters">
                <button 
                  type="button" 
                  onClick={() => setCurrentFilter('all')}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer border ${currentFilter === 'all' ? 'bg-slate-900 text-white border-slate-900 shadow-2xs' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'}`}
                >
                  All <span className={`ml-1 px-1.5 py-0.5 rounded-md text-[11px] font-mono ${currentFilter === 'all' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'}`}>{PROJECTS.length}</span>
                </button>
                <button 
                  type="button" 
                  onClick={() => setCurrentFilter('WordPress')}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer border ${currentFilter === 'WordPress' ? 'bg-slate-900 text-white border-slate-900 shadow-2xs' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'}`}
                >
                  WordPress <span className={`ml-1 px-1.5 py-0.5 rounded-md text-[11px] font-mono ${currentFilter === 'WordPress' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'}`}>{wpCount}</span>
                </button>
                <button 
                  type="button" 
                  onClick={() => setCurrentFilter('Shopify')}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer border ${currentFilter === 'Shopify' ? 'bg-slate-900 text-white border-slate-900 shadow-2xs' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'}`}
                >
                  Shopify <span className={`ml-1 px-1.5 py-0.5 rounded-md text-[11px] font-mono ${currentFilter === 'Shopify' ? 'bg-white/20 text-white' : 'bg-emerald-50 text-emerald-800 font-bold'}`}>{shopifyCount}</span>
                </button>
                <button 
                  type="button" 
                  onClick={() => setCurrentFilter('Wix')}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer border ${currentFilter === 'Wix' ? 'bg-slate-900 text-white border-slate-900 shadow-2xs' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'}`}
                >
                  Wix &amp; Apps <span className={`ml-1 px-1.5 py-0.5 rounded-md text-[11px] font-mono ${currentFilter === 'Wix' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'}`}>{wixAppCount}</span>
                </button>
                <button 
                  type="button" 
                  onClick={() => setCurrentFilter('E-Commerce & D2C')}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer border ${currentFilter === 'E-Commerce & D2C' ? 'bg-slate-900 text-white border-slate-900 shadow-2xs' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'}`}
                >
                  E-Commerce / D2C <span className={`ml-1 px-1.5 py-0.5 rounded-md text-[11px] font-mono ${currentFilter === 'E-Commerce & D2C' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'}`}>{ecomCount}</span>
                </button>
                <button 
                  type="button" 
                  onClick={() => setCurrentFilter('Healthcare & Clinical')}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer border ${currentFilter === 'Healthcare & Clinical' ? 'bg-slate-900 text-white border-slate-900 shadow-2xs' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'}`}
                >
                  Healthcare <span className={`ml-1 px-1.5 py-0.5 rounded-md text-[11px] font-mono ${currentFilter === 'Healthcare & Clinical' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'}`}>{healthCount}</span>
                </button>
                <button 
                  type="button" 
                  onClick={() => setCurrentFilter('Corporate & Tech')}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer border ${currentFilter === 'Corporate & Tech' ? 'bg-slate-900 text-white border-slate-900 shadow-2xs' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'}`}
                >
                  Corporate / B2B <span className={`ml-1 px-1.5 py-0.5 rounded-md text-[11px] font-mono ${currentFilter === 'Corporate & Tech' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'}`}>{corpCount}</span>
                </button>
              </div>

              {/* Live Search Bar */}
              <div className="relative w-full xl:w-72 shrink-0">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`Search ${totalCount}+ projects by name or tech...`} 
                  className="w-full pl-4 pr-10 py-2 text-xs sm:text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-800 placeholder-slate-400 shadow-2xs"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

            </div>

            {/* Showing Count */}
            <div className="mb-5 flex items-center justify-between text-xs text-slate-500 font-medium">
              <p>Showing {filteredProjects.length} of {PROJECTS.length} projects</p>
              <span className="text-slate-400 font-mono">Live Demo Links Verified</span>
            </div>

            {/* Projects Grid Container */}
            {filteredProjects.length === 0 ? (
              <div className="py-12 text-center bg-white rounded-2xl border border-slate-200 p-8">
                <p className="text-slate-600 font-medium">No projects found matching &quot;{searchQuery}&quot;.</p>
                <button 
                  onClick={() => { setSearchQuery(''); setCurrentFilter('all'); }} 
                  className="mt-3 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredProjects.map((p) => {
                  const isShopify = p.category === 'Shopify';
                  const isWP = p.category === 'WordPress';
                  const badgeColor = isShopify 
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200/80' 
                    : (isWP ? 'bg-blue-50 text-blue-800 border-blue-200/80' : 'bg-slate-100 text-slate-700 border-slate-200');

                  return (
                    <article key={p.id} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all duration-200 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center flex-wrap gap-2 mb-2.5">
                          <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-semibold border ${badgeColor}`}>{p.category}</span>
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200 text-[10px] font-mono truncate max-w-[180px]">{p.tag}</span>
                        </div>
                        <h3 className="text-base font-bold text-slate-900 leading-snug">
                          <a href={p.url} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 hover:underline inline-flex items-center gap-1">
                            {p.title}
                            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                          </a>
                        </h3>
                        <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-600 line-clamp-3">
                          {p.description}
                        </p>
                      </div>
                      
                      <div className="mt-4 pt-3 border-t border-slate-100">
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {p.tech.map((t, idx) => (
                            <span key={idx} className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-600 text-[11px]">{t}</span>
                          ))}
                        </div>
                        <div className="flex items-center justify-between">
                          <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-blue-700 hover:text-blue-900 inline-flex items-center gap-1 hover:underline">
                            <span>View live project</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                          <span className="text-[11px] font-mono text-slate-400 truncate max-w-[140px]">{p.url.replace('https://', '').replace('/', '')}</span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

          </div>
        </section>

        {/* ==================== SHOPIFY & CRO STOREFRONTS DELIVERED ==================== */}
        <section id="shopify-stores" className="py-14 md:py-20 bg-white border-b border-slate-200 no-print">
          <div className="portfolio-container">
            
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold uppercase tracking-wider mb-3">
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>{shopifyCount} Delivered D2C Storefronts</span>
                </div>
                <h2 id="shopify-heading" className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-900">Shopify &amp; CRO Storefronts Delivered</h2>
                <p className="mt-2 text-slate-600 text-sm sm:text-base max-w-2xl">
                  Custom Liquid templating, modular sections, responsive cart workflows, and high-converting checkout experiences across D2C brands.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 bg-slate-50 border border-slate-200 p-3 rounded-2xl text-xs font-semibold text-slate-700">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span>Shopify Liquid</span>
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  <span>Custom Sections</span>
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200">
                  <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                  <span>Mobile-First CRO</span>
                </span>
              </div>
            </div>

            {/* All Delivered Shopify Store Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PROJECTS.filter(p => p.category === 'Shopify').map((store) => (
                <div key={store.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs hover:shadow-md transition flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200/70 text-[10px] font-semibold uppercase tracking-wide">{store.tag}</span>
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-mono text-[10px]">Shopify</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900">
                      <a href={store.url} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-700 hover:underline inline-flex items-center gap-1">
                        {store.title} <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {store.description}
                    </p>
                    <a href={store.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block break-all text-xs font-mono font-medium text-emerald-800 hover:underline">
                      {store.url.replace('https://', '').replace(/\/$/, '')}
                    </a>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                    {store.tech.slice(0, 4).map((t, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-600 text-[11px]">{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ==================== TECHNICAL SKILLS & COMPETENCIES ==================== */}
        <section id="skills" className="py-14 md:py-20 bg-slate-50/70 border-b border-slate-200 no-print">
          <div className="portfolio-container">
            
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-semibold uppercase tracking-wider mb-3">
                  <Code2 className="w-3.5 h-3.5 text-blue-400" />
                  <span>ATS-Indexed Technical Stack</span>
                </div>
                <h2 id="skills-heading" className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-900">Technical Skills &amp; Core Competencies</h2>
                <p className="mt-2 text-slate-600 text-sm sm:text-base max-w-2xl leading-relaxed">
                  Comprehensive technical proficiencies validated across {totalCount}+ commercial WordPress, Shopify, WooCommerce, and full-stack web platforms.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

              {/* 1. WordPress & CMS Ecosystem */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs hover:shadow-md transition">
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-sm">WP</div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">WordPress &amp; CMS Ecosystem</h3>
                    <p className="text-xs text-slate-500">Core Specialty</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 border border-blue-200/60 font-semibold">Elementor / Pro</span>
                  <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 border border-blue-200/60 font-semibold">ACF (Advanced Custom Fields)</span>
                  <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 border border-blue-200/60 font-semibold">Custom Post Types (CPT)</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 font-medium">Gutenberg Editor</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 font-medium">WooCommerce</span>
                  <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 border border-blue-200/60 font-semibold">Custom Plugin Development</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 font-medium">SiteOrigin Page Builder</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 font-medium">Theme Customization</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 font-medium">Wix Development</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 font-medium">Webflow</span>
                </div>
              </div>

              {/* 2. Shopify & E-Commerce */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs hover:shadow-md transition">
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-sm">SP</div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Shopify &amp; E-Commerce</h3>
                    <p className="text-xs text-slate-500">Theme 2.0 &amp; CRO</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200/60 font-semibold">Shopify Liquid</span>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200/60 font-semibold">Theme 2.0 Architecture</span>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200/60 font-semibold">Custom Sections &amp; Blocks</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 font-medium">Shopify Metafields</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 font-medium">Cart Drawer Customization</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 font-medium">App Integration</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 font-medium">Checkout Flow UX</span>
                </div>
              </div>

              {/* 3. Front-End Engineering */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs hover:shadow-md transition">
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-800 flex items-center justify-center font-bold text-sm">FE</div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Front-End Engineering</h3>
                    <p className="text-xs text-slate-500">UI / UX &amp; Modern JS</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-800 border border-indigo-200/60 font-semibold">HTML5 / Semantic UI</span>
                  <span className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-800 border border-indigo-200/60 font-semibold">CSS3 / SASS / Flexbox / Grid</span>
                  <span className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-800 border border-indigo-200/60 font-semibold">JavaScript (ES6+)</span>
                  <span className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-800 border border-indigo-200/60 font-semibold">React.js</span>
                  <span className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-800 border border-indigo-200/60 font-semibold">Next.js</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 font-medium">Tailwind CSS</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 font-medium">Bootstrap 5</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 font-medium">Responsive Design</span>
                </div>
              </div>

              {/* 4. Backend, PHP & Server Hosting */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs hover:shadow-md transition">
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-sm">SRV</div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Backend &amp; Server Hosting</h3>
                    <p className="text-xs text-slate-500">DevOps &amp; Infrastructure</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200/60 font-semibold">PHP &amp; MySQL</span>
                  <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200/60 font-semibold">Server Hosting Setup</span>
                  <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200/60 font-semibold">cPanel &amp; Web Hosting</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 font-medium">DNS Configuration</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 font-medium">SSL Certificates</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 font-medium">Cloudflare CDN</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 font-medium">Site Migration</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 font-medium">Backups &amp; Security</span>
                </div>
              </div>

              {/* 5. Speed Optimization & Performance */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs hover:shadow-md transition">
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center font-bold text-sm">OPT</div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Speed &amp; Performance</h3>
                    <p className="text-xs text-slate-500">Core Web Vitals</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-purple-50 text-purple-800 border border-purple-200/60 font-semibold">PageSpeed 90+ Tuning</span>
                  <span className="px-2.5 py-1 rounded-lg bg-purple-50 text-purple-800 border border-purple-200/60 font-semibold">WP Rocket</span>
                  <span className="px-2.5 py-1 rounded-lg bg-purple-50 text-purple-800 border border-purple-200/60 font-semibold">LiteSpeed Cache</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 font-medium">Image Optimization / WebP</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 font-medium">CSS/JS Minification</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 font-medium">Lazy Loading</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 font-medium">Database Cleanup</span>
                </div>
              </div>

              {/* 6. Soft Skills & Workflow */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs hover:shadow-md transition">
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-800 flex items-center justify-center font-bold text-sm">PRO</div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Professional Leadership</h3>
                    <p className="text-xs text-slate-500">Communication &amp; Workflow</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-800 border border-rose-200/60 font-semibold">Git &amp; GitHub</span>
                  <span className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-800 border border-rose-200/60 font-semibold">Figma to WordPress</span>
                  <span className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-800 border border-rose-200/60 font-semibold">Client Communication</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 font-medium">Problem Solving</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 font-medium">Leadership &amp; Mentoring</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 font-medium">Public Speaking</span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 font-medium">Fluent English &amp; Hindi</span>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* ==================== INTERACTIVE ATS RESUME & LIVE CV ==================== */}
        <section id="ats-resume" className="py-12 md:py-20 border-t border-slate-200 bg-slate-50/60">
          <div className="portfolio-container">
            
            {/* Controls & Header */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6 no-print">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold uppercase tracking-wider mb-3">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Structured &amp; Machine-Readable Resume</span>
                </div>
                <h2 id="ats-resume-heading" className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-900">Interactive ATS Resume &amp; Live CV</h2>
                <p className="mt-2 text-slate-600 text-sm sm:text-base max-w-2xl leading-relaxed">
                  Structured with semantic HTML5 tags, standard ATS section headings, keyword-dense bullet points, and auto-incrementing experience durations (<span className="font-semibold text-slate-900">4 Years, 7 Months</span>). Download or print as PDF anytime with verified tenure.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 w-full lg:w-auto">
                <button 
                  onClick={handlePrintResume} 
                  className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition cursor-pointer shadow-xs"
                >
                  <Download className="w-4 h-4 text-emerald-400" />
                  <span>Save Resume as PDF</span>
                </button>
                <button 
                  onClick={copyAtsResume} 
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs sm:text-sm font-medium transition cursor-pointer shadow-2xs"
                >
                  <Copy className="w-4 h-4 text-blue-600" />
                  <span className="truncate">Copy ATS Text</span>
                </button>
                <button 
                  onClick={() => setIsResumeExpanded(!isResumeExpanded)} 
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs sm:text-sm font-medium transition cursor-pointer"
                >
                  <span>{isResumeExpanded ? 'Collapse' : 'Expand'}</span>
                  {isResumeExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* ATS Metric Highlights */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5 mb-6 no-print">
              <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex flex-col justify-between gap-2 shadow-2xs">
                <div className="flex items-center justify-between gap-1.5">
                  <p className="text-[11px] sm:text-xs text-slate-500 font-medium">ATS Parseability</p>
                  <span className="px-2 py-0.5 text-[10px] font-mono font-semibold bg-emerald-50 text-emerald-700 rounded-md border border-emerald-200">HTML5</span>
                </div>
                <p className="text-base sm:text-lg font-extrabold text-emerald-700 leading-tight">Semantic HTML</p>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex flex-col justify-between gap-2 shadow-2xs">
                <div className="flex items-center justify-between gap-1.5">
                  <p className="text-[11px] sm:text-xs text-slate-500 font-medium">Live Experience</p>
                  <span className="px-2 py-0.5 text-[10px] font-mono font-semibold bg-blue-50 text-blue-700 rounded-md border border-blue-200">Verified</span>
                </div>
                <p className="text-base sm:text-lg font-extrabold text-slate-900 leading-tight">4 Years, 7 Months</p>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex flex-col justify-between gap-2 shadow-2xs">
                <div className="flex items-center justify-between gap-1.5">
                  <p className="text-[11px] sm:text-xs text-slate-500 font-medium">Indexed Keywords</p>
                  <span className="px-2 py-0.5 text-[10px] font-mono font-semibold bg-slate-100 text-slate-700 rounded-md border border-slate-200">Full-Stack</span>
                </div>
                <p className="text-base sm:text-lg font-extrabold text-slate-900 leading-tight">50+ Core Skills</p>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex flex-col justify-between gap-2 shadow-2xs">
                <div className="flex items-center justify-between gap-1.5">
                  <p className="text-[11px] sm:text-xs text-slate-500 font-medium">Portfolio Directory</p>
                  <span className="px-2 py-0.5 text-[10px] font-mono font-semibold bg-amber-50 text-amber-800 rounded-md border border-amber-200">Live URLs</span>
                </div>
                <p className="text-base sm:text-lg font-extrabold text-slate-900 leading-tight">{totalCount}+ Projects &amp; Stores</p>
              </div>
            </div>

            {/* ATS Printable Resume Document Container - EXACT DESIGN AS REFERENCE PRINT PREVIEW */}
            <article 
              id="resume-document" 
              aria-label="Raman Kumar ATS Resume Document" 
              className={`${!isResumeExpanded ? 'hidden print:block' : 'block'} resume-document bg-white border border-slate-300 rounded-2xl p-4 sm:p-8 md:p-12 shadow-sm text-slate-900 print:border-0 print:shadow-none print:p-0 max-w-5xl mx-auto space-y-6`}
            >
              
              {/* Header matching PDF Page 1 */}
              <header className="border-b-2 border-slate-900 pb-4 sm:pb-5 mb-5 sm:mb-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 uppercase">RAMAN KUMAR</h3>
                    <p className="text-sm sm:text-lg font-semibold text-slate-700 mt-0.5 leading-snug">
                      WordPress &amp; Shopify Developer · React.js &amp; Next.js Front-End Developer
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs font-mono font-semibold text-slate-800 self-start md:self-auto no-print">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    <span>Live Experience: 4 Years, 7 Months</span>
                  </div>
                </div>
                
                <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-slate-700 font-medium">
                  <span>Ahmedabad, Gujarat, India</span>
                  <span className="text-slate-300">|</span>
                  <a href="tel:+917230899299" className="hover:underline text-slate-900">+91 7230899299</a>
                  <span className="text-slate-300">|</span>
                  <a href="mailto:developerraman10@gmail.com" className="hover:underline text-blue-700 break-all">developerraman10@gmail.com</a>
                  <span className="text-slate-300">|</span>
                  <a href="https://wa.me/917230899299" target="_blank" rel="noopener noreferrer" className="hover:underline text-blue-700 break-all">wa.me/917230899299</a>
                </div>
              </header>

              {/* 1. OBJECTIVE & PROFESSIONAL SUMMARY */}
              <section>
                <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-slate-900 border-b border-slate-200 pb-1.5 mb-3">
                  PROFESSIONAL SUMMARY
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  WordPress and Shopify Developer with <strong className="font-semibold text-slate-900">4 Years, 7 Months of experience</strong> (May 2022 – Nov 2026), based in Ahmedabad, Gujarat. Proficient in WordPress development (Elementor / Elementor Pro, Custom Post Types, Advance Custom Field, Gutenberg Editor, Theme Customization, Speed Optimization), Shopify (Liquid), WooCommerce, Wix, PHP, HTML/CSS, JavaScript, Bootstrap, Tailwind CSS, React.js, Next.js, and Hosting Server management — with <strong className="font-semibold text-slate-900">{shopifyCount} live D2C Shopify stores</strong> and <strong className="font-semibold text-slate-900">{totalCount}+ websites &amp; projects</strong> delivered with a strong focus on performance, user-friendly design, and conversion rate optimization (CRO).
                </p>
              </section>

              {/* 2. TECHNICAL SKILLS TABLE - SIDE-BY-SIDE EVEN IN PRINT */}
              <section>
                <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-slate-900 border-b border-slate-200 pb-1.5 mb-3">
                  TECHNICAL SKILLS
                </h4>
                <div className="border border-slate-300 rounded-xl overflow-hidden divide-y divide-slate-200 text-xs sm:text-sm">
                  
                  <div className="flex flex-col sm:flex-row print:flex-row sm:items-stretch print:items-stretch hover:bg-slate-50/80">
                    <div className="py-2.5 px-3.5 font-bold text-slate-900 bg-slate-50/90 sm:w-1/3 md:w-1/4 print:w-1/4 sm:border-r print:border-r border-b sm:border-b-0 print:border-b-0 border-slate-200 shrink-0">
                      WordPress &amp; CMS Expertise
                    </div>
                    <div className="py-2.5 px-3.5 text-slate-700 leading-relaxed">
                      WordPress Front-end, Custom WordPress Development, Custom Plugin Development, Elementor / Elementor Pro, SiteOrigin Page Builder, Gutenberg Editor, Advance Custom Field (ACF), Custom Post Type (CPT), Theme Customization using Page-Builders, WooCommerce, Wix, Troubleshooting
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row print:flex-row sm:items-stretch print:items-stretch hover:bg-slate-50/80">
                    <div className="py-2.5 px-3.5 font-bold text-slate-900 bg-slate-50/90 sm:w-1/3 md:w-1/4 print:w-1/4 sm:border-r print:border-r border-b sm:border-b-0 print:border-b-0 border-slate-200 shrink-0">
                      Shopify &amp; E-Commerce
                    </div>
                    <div className="py-2.5 px-3.5 text-slate-700 leading-relaxed">
                      Shopify, Liquid Templating, Custom Sections, WooCommerce, E-Commerce Store Setup, Product &amp; Cart Customization, Payment Gateway Integration
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row print:flex-row sm:items-stretch print:items-stretch hover:bg-slate-50/80">
                    <div className="py-2.5 px-3.5 font-bold text-slate-900 bg-slate-50/90 sm:w-1/3 md:w-1/4 print:w-1/4 sm:border-r print:border-r border-b sm:border-b-0 print:border-b-0 border-slate-200 shrink-0">
                      Frontend Engineering &amp; UI/UX
                    </div>
                    <div className="py-2.5 px-3.5 text-slate-700 leading-relaxed">
                      React.js, Next.js, HTML5 / CSS3, JavaScript (ES6+), Tailwind CSS, Bootstrap 5, Responsive &amp; User-Friendly Web Design
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row print:flex-row sm:items-stretch print:items-stretch hover:bg-slate-50/80">
                    <div className="py-2.5 px-3.5 font-bold text-slate-900 bg-slate-50/90 sm:w-1/3 md:w-1/4 print:w-1/4 sm:border-r print:border-r border-b sm:border-b-0 print:border-b-0 border-slate-200 shrink-0">
                      Backend, Hosting &amp; Tools
                    </div>
                    <div className="py-2.5 px-3.5 text-slate-700 leading-relaxed">
                      PHP, Hosting Server Management, Speed Optimization, GitHub, DNS &amp; SSL Configuration
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row print:flex-row sm:items-stretch print:items-stretch hover:bg-slate-50/80">
                    <div className="py-2.5 px-3.5 font-bold text-slate-900 bg-slate-50/90 sm:w-1/3 md:w-1/4 print:w-1/4 sm:border-r print:border-r border-b sm:border-b-0 print:border-b-0 border-slate-200 shrink-0">
                      Soft Skills &amp; Languages
                    </div>
                    <div className="py-2.5 px-3.5 text-slate-700 leading-relaxed">
                      Leadership, Communication, Creativity, Problem Solving, Enthusiasm, Public Speaking · Languages: English, Hindi
                    </div>
                  </div>

                </div>
              </section>

              {/* 3. PROFESSIONAL EXPERIENCE */}
              <section>
                <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-slate-900 border-b border-slate-200 pb-1.5 mb-3.5">
                  PROFESSIONAL EXPERIENCE
                </h4>
                <div className="space-y-5">
                  
                  {/* Role 1: Lantern Digital */}
                  <div>
                    <div className="flex flex-col sm:flex-row print:flex-row sm:items-baseline print:items-baseline justify-between gap-1">
                      <h5 className="text-sm sm:text-base font-bold text-slate-900">
                        WordPress &amp; Shopify Developer
                      </h5>
                      <div className="text-xs font-semibold text-slate-700 shrink-0 flex flex-wrap items-center gap-1.5">
                        <span>Oct 2025 – Nov 2026</span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-800 font-mono text-[11px]">1 Year, 2 Months</span>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm italic text-slate-600 mt-0.5 mb-2">
                      Lantern Digital (SEO &amp; Performance Marketing Agency · lantern-digital.com) · Ahmedabad, Gujarat (Joined 13 Oct 2025 · Full-Time)
                    </p>
                    <ul className="list-disc list-outside ml-4 space-y-1 text-xs sm:text-sm text-slate-700">
                      <li className="leading-relaxed">
                        Developing and maintaining custom WordPress, WooCommerce, and Shopify websites with a focus on speed optimization and clean user-friendly design.
                      </li>
                      <li className="leading-relaxed">
                        Designed and built internal Next.js &amp; React.js web applications for Lantern Digital, including Lockr (Secure Credential Management) and ZeroBugs (Visual Bug Reporter &amp; Tracker).
                      </li>
                      <li className="leading-relaxed">
                        Customizing Shopify themes using Liquid and building responsive WordPress pages with Elementor Pro, Custom Post Types, and Advance Custom Field (ACF).
                      </li>
                      <li className="leading-relaxed">
                        Managing hosting server configurations, troubleshooting, and performance optimization.
                      </li>
                    </ul>
                  </div>

                  {/* Role 2: Marketincrew */}
                  <div>
                    <div className="flex flex-col sm:flex-row print:flex-row sm:items-baseline print:items-baseline justify-between gap-1">
                      <h5 className="text-sm sm:text-base font-bold text-slate-900">
                        Wordpress Developer
                      </h5>
                      <div className="text-xs font-semibold text-slate-700 shrink-0 flex flex-wrap items-center gap-1.5">
                        <span>Oct 2024 – Sep 2025</span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-800 font-mono text-[11px]">1 Year</span>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm italic text-slate-600 mt-0.5 mb-2">
                      MarketinCrew (360° Digital Marketing Agency) · Mumbai, Maharashtra (Remote · International Projects)
                    </p>
                    <ul className="list-disc list-outside ml-4 space-y-1 text-xs sm:text-sm text-slate-700">
                      <li className="leading-relaxed">
                        WordPress and Shopify Developer at Marketincrew, managing international projects with expertise in designing and optimizing high-performance web solutions.
                      </li>
                    </ul>
                  </div>

                  {/* Role 3: Brand Chanakya */}
                  <div>
                    <div className="flex flex-col sm:flex-row print:flex-row sm:items-baseline print:items-baseline justify-between gap-1">
                      <h5 className="text-sm sm:text-base font-bold text-slate-900">
                        Wordpress Developer
                      </h5>
                      <div className="text-xs font-semibold text-slate-700 shrink-0 flex flex-wrap items-center gap-1.5">
                        <span>Feb 2023 – Sep 2024</span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-800 font-mono text-[11px]">1 Year, 8 Months</span>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm italic text-slate-600 mt-0.5 mb-2">
                      Brand Chanakya · Udaipur, Rajasthan (Full-Time)
                    </p>
                    <ul className="list-disc list-outside ml-4 space-y-1 text-xs sm:text-sm text-slate-700">
                      <li className="leading-relaxed">
                        Full-time WordPress Developer at Brand Chanakya, specializing in development and maintenance.
                      </li>
                      <li className="leading-relaxed">
                        Experienced in creating user-friendly websites with strong design and functionality using Elementor Pro, Custom Post Type, ACF, Gutenberg Editor, and WooCommerce.
                      </li>
                    </ul>
                  </div>

                  {/* Role 4: Lakebrains Technologies */}
                  <div>
                    <div className="flex flex-col sm:flex-row print:flex-row sm:items-baseline print:items-baseline justify-between gap-1">
                      <h5 className="text-sm sm:text-base font-bold text-slate-900">
                        Wordpress Developer
                      </h5>
                      <div className="text-xs font-semibold text-slate-700 shrink-0 flex flex-wrap items-center gap-1.5">
                        <span>Oct 2022 – Feb 2023</span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-800 font-mono text-[11px]">5 Months</span>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm italic text-slate-600 mt-0.5 mb-2">
                      Lakebrains Technologies · Udaipur, Rajasthan (Full-Time)
                    </p>
                    <ul className="list-disc list-outside ml-4 space-y-1 text-xs sm:text-sm text-slate-700">
                      <li className="leading-relaxed">
                        Worked as a website developer. Built over 5 websites and managed more than 10 websites for a short time.
                      </li>
                      <li className="leading-relaxed">
                        Handled theme customization, hosting server setup, and website troubleshooting.
                      </li>
                    </ul>
                  </div>

                  {/* Role 5: Fusion Business Solutions */}
                  <div>
                    <div className="flex flex-col sm:flex-row print:flex-row sm:items-baseline print:items-baseline justify-between gap-1">
                      <h5 className="text-sm sm:text-base font-bold text-slate-900">
                        Front-End Developer Associate
                      </h5>
                      <div className="text-xs font-semibold text-slate-700 shrink-0 flex flex-wrap items-center gap-1.5">
                        <span>May 2022 – Aug 2022</span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-800 font-mono text-[11px]">4 Months</span>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm italic text-slate-600 mt-0.5 mb-2">
                      Fusion Business Solutions Pvt. Ltd. · Udaipur, Rajasthan (Full-Time)
                    </p>
                    <ul className="list-disc list-outside ml-4 space-y-1 text-xs sm:text-sm text-slate-700">
                      <li className="leading-relaxed">
                        Worked as a Front-End Developer, handling several projects using HTML, CSS, JavaScript, Bootstrap, React, and Next.js within the organization.
                      </li>
                    </ul>
                  </div>

                </div>
              </section>

              {/* 4. SELECTED WORDPRESS, CUSTOM & ELEMENTOR PROJECTS - STACKED CARDS IN PRINT */}
              <section>
                <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-slate-900 border-b border-slate-200 pb-1.5 mb-3">
                  SELECTED WORDPRESS, E-COMMERCE &amp; WEB PROJECTS ({wpCount + wixAppCount} SITES)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                  
                  <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/40">
                    <h5 className="text-xs sm:text-sm font-bold text-slate-900">Lockr — Secure Credential Management</h5>
                    <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">Enterprise Secure Credential &amp; Team Vault Platform (Lantern Digital)</p>
                    <p className="text-[10px] font-mono text-slate-500 mt-1.5">Next.js · React.js · Tailwind CSS · Web Application</p>
                  </div>

                  <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/40">
                    <h5 className="text-xs sm:text-sm font-bold text-slate-900">ZeroBugs — Visual Bug Reporter &amp; Tracker</h5>
                    <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">Enterprise Visual Bug Reporting &amp; Lifecycle Management Platform</p>
                    <p className="text-[10px] font-mono text-slate-500 mt-1.5">Next.js · React.js · Tailwind CSS · QA &amp; Issue Tracking</p>
                  </div>

                  <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/40">
                    <h5 className="text-xs sm:text-sm font-bold text-slate-900">Africa Eco Expeditions</h5>
                    <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">Custom-Developed Wildlife Safari &amp; Eco-Tourism Expedition Platform</p>
                    <p className="text-[10px] font-mono text-slate-500 mt-1.5">WordPress · Custom Development · PHP · ACF · Custom Post Types</p>
                  </div>

                  <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/40">
                    <h5 className="text-xs sm:text-sm font-bold text-slate-900">Vibha Amitt</h5>
                    <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">Designer Fashion D2C Shopify Storefront</p>
                    <p className="text-[10px] font-mono text-slate-500 mt-1.5">Shopify · Liquid · Tailwind CSS · Custom Sections</p>
                  </div>

                  <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/40">
                    <h5 className="text-xs sm:text-sm font-bold text-slate-900">Hey Safaris</h5>
                    <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">Custom WordPress Travel &amp; Safari Booking Portal</p>
                    <p className="text-[10px] font-mono text-slate-500 mt-1.5">WordPress · Custom Development · ACF · Booking UX</p>
                  </div>

                  <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/40">
                    <h5 className="text-xs sm:text-sm font-bold text-slate-900">RB Wovens</h5>
                    <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">Custom-Developed Industrial Textile &amp; Fabrics B2B Manufacturer</p>
                    <p className="text-[10px] font-mono text-slate-500 mt-1.5">WordPress · Custom Development · PHP · B2B Catalog</p>
                  </div>

                  <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/40">
                    <h5 className="text-xs sm:text-sm font-bold text-slate-900">Marketing Lab</h5>
                    <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">Performance Marketing &amp; Digital Growth Agency Platform</p>
                    <p className="text-[10px] font-mono text-slate-500 mt-1.5">WordPress · Elementor Pro · Lead Generation · Speed Optimization</p>
                  </div>

                  <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/40">
                    <h5 className="text-xs sm:text-sm font-bold text-slate-900">Jawaharat &amp; Trendy Jewel</h5>
                    <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">Jewellery WooCommerce E-Commerce Stores</p>
                    <p className="text-[10px] font-mono text-slate-500 mt-1.5">WordPress · WooCommerce · Elementor Pro · Speed Optimization</p>
                  </div>

                  <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/40">
                    <h5 className="text-xs sm:text-sm font-bold text-slate-900">Lakeshore Thane &amp; YWCA of Bombay</h5>
                    <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">Commercial Retail Destination &amp; Community Organization Portals</p>
                    <p className="text-[10px] font-mono text-slate-500 mt-1.5">WordPress · Elementor Pro · Responsive UI · Accessibility</p>
                  </div>

                  <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/40">
                    <h5 className="text-xs sm:text-sm font-bold text-slate-900">AccuraCFO &amp; Neuroid Media</h5>
                    <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">Virtual CFO Corporate Advisory &amp; Digital Media Agency Websites</p>
                    <p className="text-[10px] font-mono text-slate-500 mt-1.5">WordPress · Elementor Pro · Lead Capture · Corporate B2B</p>
                  </div>

                  <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/40">
                    <h5 className="text-xs sm:text-sm font-bold text-slate-900">Brand Chanakya, Fibrograts &amp; More</h5>
                    <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">Healthcare, Hospitality, Education &amp; D2C E-Commerce Sites</p>
                    <p className="text-[10px] font-mono text-slate-500 mt-1.5">WordPress · Wix · React.js · Next.js · WooCommerce</p>
                  </div>

                </div>
              </section>

              {/* 5. SHOPIFY BRANDS DELIVERED (9 STORES) - EXACT PILLS MATCH */}
              <section>
                <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-slate-900 border-b border-slate-200 pb-1.5 mb-2.5">
                  SHOPIFY BRANDS DELIVERED ({shopifyCount} STORES)
                </h4>
                <div className="flex flex-wrap gap-2">
                  {PROJECTS.filter(p => p.category === 'Shopify').map((p) => (
                    <span key={p.id} className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800">
                      {p.title}
                    </span>
                  ))}
                </div>
              </section>

              {/* 6. EDUCATION - EXACT MATCH */}
              <section>
                <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-slate-900 border-b border-slate-200 pb-1.5 mb-2.5">
                  EDUCATION
                </h4>
                <div className="space-y-2.5">
                  <div className="flex flex-col sm:flex-row print:flex-row sm:items-center print:items-center justify-between gap-1">
                    <div>
                      <h5 className="text-sm sm:text-base font-bold text-slate-900">Bachelor of Technology (B.Tech)</h5>
                      <p className="text-xs italic text-slate-600">Rajasthan Technical University (RTU), Kota · 68%</p>
                    </div>
                    <span className="text-xs font-semibold text-slate-700 shrink-0">2017 – 2021</span>
                  </div>

                  <div className="flex flex-col sm:flex-row print:flex-row sm:items-center print:items-center justify-between gap-1">
                    <div>
                      <h5 className="text-sm sm:text-base font-bold text-slate-900">Senior Secondary (12th Science / Maths)</h5>
                      <p className="text-xs italic text-slate-600">RBSE Board · 69%</p>
                    </div>
                    <span className="text-xs font-semibold text-slate-700 shrink-0">2016 – 2017</span>
                  </div>
                </div>
              </section>

              {/* 7. LANGUAGES & PERSONAL DETAILS */}
              <section className="border-t border-slate-200 pt-3">
                <div className="flex flex-col sm:flex-row print:flex-row sm:items-center print:items-center justify-between gap-2 text-xs text-slate-700">
                  <div>
                    <span className="font-bold text-slate-900">Languages:</span> English, Hindi
                  </div>
                  <div>
                    <span className="font-bold text-slate-900">Date of Birth:</span> 10 OCT 1999 <span className="mx-2 text-slate-300">|</span> <span className="font-bold text-slate-900">Marital Status:</span> SINGLE
                  </div>
                </div>
              </section>

            </article>

          </div>
        </section>

        {/* ==================== CONTACT & FOOTER SECTION ==================== */}
        <footer id="contact" className="bg-white pt-14 pb-12 md:pt-20 md:pb-16 border-t border-slate-200 no-print">
          <div className="portfolio-container">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
              
              {/* Education & Credentials Card */}
              <div className="lg:col-span-5 bg-slate-50/80 rounded-2xl border border-slate-200 p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-800 text-xs font-semibold uppercase tracking-wider mb-4">
                    <GraduationCap className="w-4 h-4 text-blue-600" />
                    <span>Education &amp; Background</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Bachelor of Technology (B.Tech)</h3>
                  <p className="text-sm font-semibold text-blue-800 mb-4">Rajasthan Technical University (RTU), Kota</p>
                  
                  <div className="space-y-3 text-xs text-slate-600">
                    <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-slate-200/80">
                      <span>B.Tech Graduation (2017 – 2021)</span>
                      <span className="font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">68%</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-slate-200/80">
                      <span>12th Science / Maths (RBSE Board, 2017)</span>
                      <span className="font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">69%</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-slate-200/80">
                      <span>Current Base Location</span>
                      <span className="font-medium text-slate-900">Ahmedabad, Gujarat, India</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/70 text-xs text-slate-500">
                  <p>Fluent in <strong>English</strong> and <strong>Hindi</strong>. Ready for international remote engagements and full-time technical leadership.</p>
                </div>
              </div>

              {/* Get in Touch & Contact Form */}
              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-800 border border-blue-200 text-xs font-semibold uppercase tracking-wider mb-4">
                  <Mail className="w-3.5 h-3.5" />
                  <span>Get In Touch</span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Let&apos;s Build Something High-Converting Together.</h3>
                <p className="text-sm text-slate-600 mb-6">
                  Have a WordPress website, custom Shopify store, or e-commerce optimization project in mind? Reach out directly via email, phone, or instant WhatsApp chat.
                </p>

                {/* Direct Contact Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Email Direct</p>
                      <p className="text-sm font-bold text-slate-900 mt-1 break-all">developerraman10@gmail.com</p>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <a href="mailto:developerraman10@gmail.com" className="text-xs font-semibold text-blue-700 hover:underline">Send Email &rarr;</a>
                      <button 
                        onClick={() => copyText('developerraman10@gmail.com', 'Email')} 
                        className="text-xs text-slate-500 hover:text-slate-800"
                      >
                        Copy
                      </button>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Phone / WhatsApp</p>
                      <p className="text-sm font-bold text-slate-900 mt-1">+91 7230899299</p>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <a 
                        href="https://wa.me/917230899299?text=Hi%20Raman,%20I%20would%20like%20to%20discuss%20a%20project!" 
                        target="_blank" 
                        className="text-xs font-semibold text-emerald-700 hover:underline"
                      >
                        Chat on WhatsApp &rarr;
                      </a>
                      <button 
                        onClick={() => copyText('+917230899299', 'Phone')} 
                        className="text-xs text-slate-500 hover:text-slate-800"
                      >
                        Copy
                      </button>
                    </div>
                  </div>
                </div>

                {/* Quick Inquiry Mail Form */}
                <form onSubmit={handleInquirySubmit} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input 
                      type="text" 
                      required 
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Your Name" 
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                    <input 
                      type="email" 
                      required 
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="Your Email Address" 
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                  <textarea 
                    required 
                    rows={3} 
                    value={senderMsg}
                    onChange={(e) => setSenderMsg(e.target.value)}
                    placeholder="Briefly describe your project requirements (WordPress, Shopify, WooCommerce, speed optimization...)" 
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                  <button 
                    type="submit" 
                    className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition shadow-xs flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4 text-emerald-400" />
                    <span>Send Message to Raman</span>
                  </button>
                </form>

              </div>

            </div>

            {/* Footer Bottom Bar */}
            <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
              <p suppressHydrationWarning>&copy; 2026 Raman Kumar. All rights reserved. WordPress &amp; Shopify Developer based in Ahmedabad, Gujarat.</p>
              <div className="flex items-center gap-4">
                <a href="#top" className="hover:text-blue-600 transition flex items-center gap-1 font-semibold">
                  <span>Back to Top</span>
                  <ChevronUp className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>
        </footer>

      </main>

      {/* ==================== FLOATING WHATSAPP CHAT BUTTON ==================== */}
      <div className="fixed bottom-6 right-6 z-40 no-print">
        <a 
          href="https://wa.me/917230899299?text=Hi%20Raman,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect!" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300" 
          aria-label="Chat on WhatsApp with Raman"
        >
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-30"></span>
          <svg className="w-7 h-7 fill-current relative z-10" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
          <span className="absolute right-16 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-md">
            Chat with Raman on WhatsApp
          </span>
        </a>
      </div>

      {/* ==================== TOAST NOTIFICATION CONTAINER ==================== */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 no-print">
          <div className="px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-semibold shadow-xl border border-slate-700 flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
    </>
  );
}
