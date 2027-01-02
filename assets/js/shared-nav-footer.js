/* Shared canonical Nav + Footer for all pages (plain HTML + vanilla JS).
   - Injects into #site-nav and #site-footer
   - Desktop: Services dropdown on hover
   - Mobile: Services accordion item in hamburger menu
   - Mobile nav container is fixed to remain reachable after scroll
*/

(function () {
  const NAV_HTML = `
<style>
  #site-nav .legal-nav-dropdown > summary { list-style: none; }
  #site-nav .legal-nav-dropdown > summary::-webkit-details-marker { display: none; }
  #site-nav .legal-nav-dropdown > summary:focus-visible { outline: 2px solid #d3bbff; outline-offset: 4px; border-radius: 3px; }
  #site-nav .legal-nav-dropdown > .legal-nav-menu { z-index: 10000; min-width: 16rem; opacity: 0; visibility: hidden; transform: translateY(4px); pointer-events: none; transition: opacity .2s ease, transform .2s ease, visibility .2s ease; }
  #site-nav .legal-nav-dropdown:hover > .legal-nav-menu,
  #site-nav .legal-nav-dropdown:focus-within > .legal-nav-menu,
  #site-nav .legal-nav-dropdown[open] > .legal-nav-menu { opacity: 1; visibility: visible; transform: translateY(0); pointer-events: auto; display: block; background: #ffffff; }
  #site-nav .legal-nav-dropdown:hover > a svg,
  #site-nav .legal-nav-dropdown:focus-within > a svg { transform: rotate(180deg); }
  #site-nav header { height: 72px; background: rgba(255,255,255,.96) !important; border-color: #d6d0dc !important; box-shadow: 0 4px 20px rgba(17,24,39,.05); }
  #site-nav header > a:first-of-type { color: #15121a !important; font: 800 19px/1 Inter,Manrope,system-ui,sans-serif; letter-spacing: -.06em; }
  #site-nav header nav a, #site-nav header summary, #site-nav #mobile-menu-toggle { color: #5a535f !important; font-family: Inter,Manrope,system-ui,sans-serif; }
  #site-nav header nav a:hover, #site-nav header summary:hover { color: #7041c5 !important; }
  #site-nav header .bg-primary { background: #8958e8 !important; color: #fff !important; border-radius: 999px; }
  #site-nav header .text-primary, #site-nav header svg.text-primary { color: #7041c5 !important; }
  #site-nav header [role="menu"] { background: #fff !important; border-color: #d6d0dc !important; color: #5a535f; box-shadow: 0 16px 36px rgba(21,18,26,.12); }
  #site-nav header [role="menu"] a:hover, #site-nav header [role="menu"] a:focus-visible { background: #f5f0ff !important; color: #7041c5 !important; }
  #site-nav header #mobile-nav { background: #fff !important; border-color: #d6d0dc !important; color: #15121a; box-shadow: 0 16px 30px rgba(21,18,26,.08); }
  #site-nav header #mobile-nav .border { border-color: #e3dfea !important; }
  #site-nav header #mobile-nav a, #site-nav header #mobile-nav button { color: #5a535f !important; }
  #site-nav header #mobile-nav a:hover, #site-nav header #mobile-nav button:hover { color: #7041c5 !important; }
  #site-nav header #mobile-nav a.bg-primary { background: #8958e8 !important; color: #fff !important; }
  @media (prefers-reduced-motion: reduce) { #site-nav .legal-nav-dropdown > .legal-nav-menu { transition: none; } }
  #site-nav .nav-start-project { font-size: 10px; font-weight: 600; }
</style>
<header
  class="fixed top-0 left-0 right-0 w-full flex justify-between items-center px-margin-mobile md:px-margin-desktop py-stack-sm bg-background dark:bg-background border-b border-outline-variant dark:border-outline-variant"
  style="z-index: 9999;"
>
  <a href="/" aria-label="Drey Studio home" class="font-headline-lg text-headline-lg tracking-tighter text-on-background dark:text-on-background hover:text-primary transition-colors">
    Drey Studio
  </a>

  <!-- Desktop Navigation -->
  <nav class="hidden lg:flex items-center gap-stack-md font-label-caps text-label-caps">
    <a class="flex items-center min-h-[44px] text-on-surface-variant dark:text-on-surface-variant border-b-2 border-transparent hover:text-primary hover:border-primary transition-colors" href="/">Home</a>
    <a class="text-on-surface-variant dark:text-on-surface-variant border-b-2 border-transparent hover:text-primary hover:border-primary transition-colors" href="/work">Case Study / Portfolio</a>

    <!-- Services Dropdown -->
    <div class="relative group" aria-label="Our Services">
      <a href="/service/service"
        class="text-on-surface-variant dark:text-on-surface-variant border-b-2 border-transparent hover:text-primary hover:border-primary transition-colors inline-flex items-center gap-2"
        aria-haspopup="true"
        aria-expanded="false"
      >
        <span>Our Services</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="text-primary">
          <path d="M7 10l5 5 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </a>

      <div
class="absolute left-0 w-64 rounded-lg bg-background dark:bg-background border border-outline-variant dark:border-outline-variant shadow-lg shadow-black/10 opacity-0 translate-y-1 pointer-events-none transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto"
        style="top: 100%; padding-top: 8px;"
        role="menu"
      >
        <a class="block px-5 py-3 font-label-caps text-label-caps text-on-surface-variant border-b-2 border-transparent hover:bg-surface-container hover:text-primary hover:border-primary transition-colors" href="/service/service" role="menuitem">All Services</a>
        <a class="block px-5 py-3 font-label-caps text-label-caps text-on-surface-variant border-b-2 border-transparent hover:bg-surface-container hover:text-primary hover:border-primary transition-colors" href="/service/website-development" role="menuitem">Website Development</a>
        <a class="block px-5 py-3 font-label-caps text-label-caps text-on-surface-variant border-b-2 border-transparent hover:bg-surface-container hover:text-primary hover:border-primary transition-colors" href="/service/wordpress-website-development-ibadan" role="menuitem">WordPress Development</a>
        <a class="block px-5 py-3 font-label-caps text-label-caps text-on-surface-variant border-b-2 border-transparent hover:bg-surface-container hover:text-primary hover:border-primary transition-colors" href="/service/website-redesign-ibadan" role="menuitem">Website Redesign</a>
        <a class="block px-5 py-3 font-label-caps text-label-caps text-on-surface-variant border-b-2 border-transparent hover:bg-surface-container hover:text-primary hover:border-primary transition-colors" href="/service/school-website-development-nigeria" role="menuitem">School Websites</a>
        <a class="block px-5 py-3 font-label-caps text-label-caps text-on-surface-variant border-b-2 border-transparent hover:bg-surface-container hover:text-primary hover:border-primary transition-colors" href="/service/real-estate-website-development-nigeria" role="menuitem">Real Estate Websites</a>
        <a class="block px-5 py-3 font-label-caps text-label-caps text-on-surface-variant border-b-2 border-transparent hover:bg-surface-container hover:text-primary hover:border-primary transition-colors" href="/service/restaurant-website-development-nigeria" role="menuitem">Restaurant Websites</a>
        <a class="block px-5 py-3 font-label-caps text-label-caps text-on-surface-variant border-b-2 border-transparent hover:bg-surface-container hover:text-primary hover:border-primary transition-colors" href="/service/web-application-development-nigeria" role="menuitem">Web Applications</a>
        <a class="block px-5 py-3 font-label-caps text-label-caps text-on-surface-variant border-b-2 border-transparent hover:bg-surface-container hover:text-primary hover:border-primary transition-colors" href="/service/landing-page-development-nigeria" role="menuitem">Landing Pages</a>
        <a class="block px-5 py-3 font-label-caps text-label-caps text-on-surface-variant border-b-2 border-transparent hover:bg-surface-container hover:text-primary hover:border-primary transition-colors" href="/service/website-maintenance-nigeria" role="menuitem">Website Maintenance</a>
<a class="block px-5 py-3 font-label-caps text-label-caps text-on-surface-variant border-b-2 border-transparent hover:bg-surface-container hover:text-primary hover:border-primary transition-colors" href="/service/ui-ux-design" role="menuitem">UI/UX Design</a>
        <a class="block px-5 py-3 font-label-caps text-label-caps text-on-surface-variant border-b-2 border-transparent hover:bg-surface-container hover:text-primary hover:border-primary transition-colors" href="/service/graphic-design" role="menuitem">Graphic Design</a>
        <a class="block px-5 py-3 font-label-caps text-label-caps text-on-surface-variant border-b-2 border-transparent hover:bg-surface-container hover:text-primary hover:border-primary transition-colors" href="/service/seo-ai-search-optimization" role="menuitem">SEO &amp; AI Search Optimization</a>
      </div>
    </div>

    <a class="text-on-surface-variant dark:text-on-surface-variant border-b-2 border-transparent hover:text-primary hover:border-primary transition-colors" href="/about/">About</a>
    <a data-nav-blog class="text-on-surface-variant dark:text-on-surface-variant border-b-2 border-transparent hover:text-primary hover:border-primary transition-colors" href="/blog/">Blog</a>
    <div class="relative group legal-nav-dropdown" aria-label="Legal links">
      <a href="/privacy-policy" class="text-on-surface-variant dark:text-on-surface-variant border-b-2 border-transparent hover:text-primary hover:border-primary transition-colors inline-flex items-center gap-2 min-h-[44px]" aria-haspopup="true" aria-expanded="false">
        <span>Legal</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="text-primary"><path d="M7 10l5 5 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </a>
      <div id="legal-menu" class="legal-nav-menu absolute left-0 w-64 rounded-lg bg-background dark:bg-background border border-outline-variant dark:border-outline-variant shadow-lg py-2 opacity-0 translate-y-1 pointer-events-none transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:translate-y-0 group-focus-within:pointer-events-auto" style="top: 100%; padding-top: 8px;" role="menu">
        <a class="block px-5 py-3 font-label-caps text-label-caps text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors" href="/privacy-policy" role="menuitem">Privacy Policy</a>
        <a class="block px-5 py-3 font-label-caps text-label-caps text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors" href="/terms-of-service" role="menuitem">Terms of Service</a>
      </div>
    </div>
    <a class="text-on-surface-variant dark:text-on-surface-variant border-b-2 border-transparent hover:text-primary hover:border-primary transition-colors" href="/contact">Contact Us</a>
  </nav>

  <!-- Mobile Hamburger Button -->
  <button
    id="mobile-menu-toggle"
    class="lg:hidden inline-flex items-center justify-center p-2 text-on-background"
    aria-label="Open navigation"
    aria-expanded="false"
    type="button"
    style="position: fixed; top: 12px; right: 16px; z-index: 80; min-width: 44px; min-height: 44px;"
  >
        <svg id="mobile-menu-open-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="text-primary w-6 h-6">
          <path d="M4 6h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          <path d="M4 12h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          <path d="M4 18h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
        <svg id="mobile-menu-close-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="text-primary w-6 h-6 hidden">
          <path d="M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          <path d="M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>

  </button>

  <!-- Desktop CTA -->
  <a
    class="nav-start-project hidden lg:inline-flex bg-primary text-on-primary px-stack-md py-stack-sm font-label-caps text-label-caps hover:bg-primary-fixed-dim transition-all duration-300 rounded-lg active:translate-y-0.5"
    href="https://wa.me/2349019735169"
    target="_blank"
    rel="noopener noreferrer"
  >
    Start a Project
  </a>

  <!-- Mobile Navigation Panel -->
  <nav
    id="mobile-nav"
    class="lg:hidden hidden fixed left-0 right-0 bg-background dark:bg-background border-b border-outline-variant dark:border-outline-variant"
    style="top: 64px; max-height: calc(100vh - 64px); overflow-y: auto; z-index: 70; width: 100%;"
  >
    <div class="px-margin-mobile py-stack-sm flex flex-col gap-stack-md font-label-caps text-label-caps" style="min-width: 0;">
      <a class="text-on-surface-variant dark:text-on-surface-variant border-b-2 border-transparent hover:text-primary hover:border-primary transition-colors" href="/">Home</a>
      <a class="text-on-surface-variant dark:text-on-surface-variant border-b-2 border-transparent hover:text-primary hover:border-primary transition-colors" href="/work">Case Study / Portfolio</a>

      <!-- Mobile Services Accordion -->
      <div class="mobile-services-accordion" id="mobile-services-accordion" data-expanded="false">
        <div class="mobile-services-accordion-head"><a href="/service/service" class="mobile-services-home-link">Our Services</a><button
          type="button"
          id="mobile-services-toggle"
class="mobile-services-toggle"
          aria-label="Show service links"
          aria-expanded="false"
          aria-controls="mobile-services-menu"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" id="mobile-services-chevron">
            <path d="M7 10l5 5 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button></div>
        <div id="mobile-services-menu" class="mobile-services-menu" role="region" aria-label="Our Services" aria-hidden="true" inert>
          <div class="mobile-services-menu-inner"><div class="mobile-services-menu-links">
            <a class="mobile-service-link" href="/service/service">All Services</a>
            <a class="mobile-service-link" href="/service/website-development">Website Development</a>
            <a class="mobile-service-link" href="/service/wordpress-website-development-ibadan">WordPress Development</a>
            <a class="mobile-service-link" href="/service/website-redesign-ibadan">Website Redesign</a>
            <a class="mobile-service-link" href="/service/school-website-development-nigeria">School Websites</a>
            <a class="mobile-service-link" href="/service/real-estate-website-development-nigeria">Real Estate Websites</a>
            <a class="mobile-service-link" href="/service/restaurant-website-development-nigeria">Restaurant Websites</a>
            <a class="mobile-service-link" href="/service/web-application-development-nigeria">Web Applications</a>
            <a class="mobile-service-link" href="/service/landing-page-development-nigeria">Landing Pages</a>
            <a class="mobile-service-link" href="/service/website-maintenance-nigeria">Website Maintenance</a>
            <a class="mobile-service-link" href="/service/ui-ux-design">UI/UX Design</a>
            <a class="mobile-service-link" href="/service/graphic-design">Graphic Design</a>
            <a class="mobile-service-link" href="/service/seo-ai-search-optimization">SEO &amp; AI Search Optimization</a>
          </div></div>
        </div>
      </div>

      <a class="text-on-surface-variant dark:text-on-surface-variant border-b-2 border-transparent hover:text-primary hover:border-primary transition-colors" href="/about/">About</a>
      <a data-nav-blog class="text-on-surface-variant dark:text-on-surface-variant border-b-2 border-transparent hover:text-primary hover:border-primary transition-colors" href="/blog/">Blog</a>
      <!-- Mobile Legal Accordion -->
      <div class="mobile-services-accordion mobile-legal-accordion" id="mobile-legal-accordion" data-expanded="false">
        <div class="mobile-services-accordion-head"><span class="mobile-services-home-link">Legal</span><button type="button" id="mobile-legal-toggle" class="mobile-services-toggle" aria-label="Show legal links" aria-expanded="false" aria-controls="mobile-legal-menu" style="touch-action: manipulation;"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" id="mobile-legal-chevron"><path d="M7 10l5 5 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg></button></div>
        <div id="mobile-legal-menu" class="mobile-services-menu" role="region" aria-label="Legal" aria-hidden="true" inert><div class="mobile-services-menu-inner"><div class="mobile-services-menu-links"><a class="mobile-service-link" href="/privacy-policy">Privacy Policy</a><a class="mobile-service-link" href="/terms-of-service">Terms of Service</a></div></div></div>
      </div>
      <a class="text-on-surface-variant dark:text-on-surface-variant border-b-2 border-transparent hover:text-primary hover:border-primary transition-colors" href="/contact">Contact Us</a>

      <a
        class="bg-primary text-on-primary px-stack-md py-stack-sm font-label-caps text-label-caps hover:bg-primary-fixed-dim transition-all duration-300 rounded-lg active:translate-y-0.5"
        href="https://wa.me/2349019735169"
        target="_blank"
        rel="noopener noreferrer"
      >
        Start a Project
      </a>
    </div>
  </nav>
</header>
`;

  const FOOTER_HTML = `
<footer class="relative pt-stack-lg flex flex-col" style="width: 100%; margin-left: 0;" aria-label="Site footer">
    <div class="w-full bg-surface-container-lowest dark:bg-surface-container-lowest border-t border-outline-variant dark:border-outline-variant">
    <div class="px-margin-mobile md:px-margin-desktop py-stack-lg flex flex-col lg:flex-row lg:items-start lg:justify-between gap-stack-lg">

      <!-- Column 1: Brand + Description + Socials -->
      <div class="lg:max-w-xs">
        <div class="font-headline-lg text-headline-lg text-on-background mb-2">Drey Studio</div>
        <p class="text-on-surface-variant font-body-md max-w-sm">
          Helping businesses build credibility, attract customers, and grow online through strategic websites and visual branding.
        </p>

        <!-- Social Icons Row (moved lower for balance) -->
        <div class="mt-stack-md flex flex-wrap gap-x-gutter gap-y-stack-sm">
          <a class="text-on-surface-variant hover:translate-x-1 hover:text-primary transition-all duration-300 flex items-center gap-2 font-body-md" href="https://www.tiktok.com/@olaniyidami162" target="_blank" aria-label="TikTok">
<img alt="TikTok logo" loading="lazy" class="w-4 h-4" src="/assets/icons/tiktok.svg" /> TikTok
          </a>
          <a class="text-on-surface-variant hover:translate-x-1 hover:text-primary transition-all duration-300 flex items-center gap-2 font-body-md" href="https://x.com/olaniyidami162" target="_blank" aria-label="Twitter">
<img alt="Twitter logo" loading="lazy" class="w-4 h-4" src="/assets/icons/twitter.svg" /> Twitter
          </a>
          <a class="text-on-surface-variant hover:translate-x-1 hover:text-primary transition-all duration-300 flex items-center gap-2 font-body-md" href="https://ng.linkedin.com/company/drey-studio" target="_blank" rel="noopener noreferrer" aria-label="Drey Studio on LinkedIn">
<img alt="LinkedIn logo" loading="lazy" class="w-4 h-4" src="/assets/icons/linkedinn.svg" /> LinkedIn
          </a>
          <a class="text-on-surface-variant hover:translate-x-1 hover:text-primary transition-all duration-300 flex items-center gap-2 font-body-md" href="https://www.instagram.com/damilareolaniyi25/" target="_blank" aria-label="Instagram">
<img alt="Instagram logo" loading="lazy" class="w-4 h-4" src="/assets/icons/instagram.svg" /> Instagram
          </a>
          <a class="text-on-surface-variant hover:translate-x-1 hover:text-primary transition-all duration-300 flex items-center gap-2 font-body-md" href="https://www.behance.net/damilareolaniyi12" target="_blank" aria-label="Behance">
<img alt="Behance logo" loading="lazy" class="w-4 h-4" src="/assets/icons/behance.svg" /> Behance
          </a>
        </div>
      </div>

      <!-- Column 2: Quick Links -->
      <div class="min-w-[10rem]">
        <div class="font-headline-lg text-headline-lg text-on-background mb-4">Quick Links</div>
        <ul class="space-y-3">
          <li><a class="text-on-surface-variant hover:text-primary transition-colors" href="/">Home</a></li>
          <li><a class="text-on-surface-variant hover:text-primary transition-colors" href="/work">Case Study / Portfolio</a></li>
		  <li><a class="text-on-surface-variant hover:text-primary transition-colors" href="/service/service">Our Services</a></li>
		  <li><a class="text-on-surface-variant hover:text-primary transition-colors" href="/about/">About</a></li>
		  <li><a class="text-on-surface-variant hover:text-primary transition-colors" href="/blog/">Blog</a></li>
		  <li><a class="text-on-surface-variant hover:text-primary transition-colors" href="/contact">Contact Us</a></li>
          <li><a class="text-on-surface-variant hover:text-primary transition-colors" href="/website-developer-ibadan">Website Developer in Ibadan</a></li>
          <li><a class="text-on-surface-variant hover:text-primary transition-colors" href="/blog/top-website-designers-in-ibadan/">Top Website Designers in Ibadan</a></li>
          <li><a class="text-on-surface-variant hover:text-primary transition-colors" href="/book-consultation">Book Consultation</a></li>
        </ul>
      </div>

      <!-- Column 3: Our Services -->
      <div class="min-w-[10rem]">
        <div class="font-headline-lg text-headline-lg text-on-background mb-4">Our Services</div>
        <ul class="space-y-3">
          <li><a class="text-on-surface-variant hover:text-primary transition-colors" href="/service/website-development">Website Development</a></li>
          <li><a class="text-on-surface-variant hover:text-primary transition-colors" href="/service/ui-ux-design">UI/UX Design</a></li>
          <li><a class="text-on-surface-variant hover:text-primary transition-colors" href="/service/graphic-design">Graphic Design</a></li>
          <li><a class="text-on-surface-variant hover:text-primary transition-colors" href="/service/seo-ai-search-optimization">SEO</a></li>
        </ul>
      </div>

      <!-- Column 4: Contact Info -->
      <div class="min-w-[12rem]">
        <div class="font-headline-lg text-headline-lg text-on-background mb-4">Contact Info</div>
        <div class="space-y-3">
          <div>
            <div class="font-label-caps text-label-caps text-on-surface-variant mb-1">Location</div>
            <div class="text-on-surface-variant">Ibadan, Nigeria. Remote service across Nigeria and internationally.</div>
          </div>
          <div>
            <div class="font-label-caps text-label-caps text-on-surface-variant mb-1">Phone</div>
            <a class="text-on-surface-variant hover:text-primary transition-colors" href="tel:+2349019735169">+234 901 973 5169</a>
          </div>
          <div>
            <div class="font-label-caps text-label-caps text-on-surface-variant mb-1">Email</div>
            <a class="text-on-surface-variant hover:text-primary transition-colors" href="mailto:hello@dreystudio.ng">hello@dreystudio.ng</a>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer Bottom -->
    <div class="px-margin-mobile md:px-margin-desktop pb-stack-sm flex flex-col md:flex-row gap-stack-sm md:gap-0 items-start md:items-center justify-between">
      <p class="text-on-surface-variant font-body-md opacity-70">© 2026 Drey Studio. All Rights Reserved.</p>
      <nav aria-label="Legal links">
        <ul class="flex flex-wrap gap-y-2" style="column-gap: 32px; row-gap: 10px;">
          <li><a class="text-on-surface-variant hover:text-primary transition-colors" href="/privacy-policy">Privacy Policy</a></li>
          <li><a class="text-on-surface-variant hover:text-primary transition-colors" href="/terms-of-service">Terms of Service</a></li>
        </ul>
      </nav>
    </div>
  </div>
</footer>
`;

  function initStickyHeader() {
    const header = document.querySelector('header');
    if (!header) return;

    let ticking = false;
    let isScrolled = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const shouldBeScrolled = window.scrollY > 50;
        if (shouldBeScrolled !== isScrolled) {
          header.classList.toggle('bg-background/90', shouldBeScrolled);
          header.classList.toggle('backdrop-blur-md', shouldBeScrolled);
          isScrolled = shouldBeScrolled;
        }
        ticking = false;
      });
    };

    isScrolled = window.scrollY > 50;
    header.classList.toggle('bg-background/90', isScrolled);
    header.classList.toggle('backdrop-blur-md', isScrolled);
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  function initMobileMenuAndServices() {
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');

    // Note: body filtering/dimming has been removed.
    // Applying CSS filters on <body> breaks position:fixed descendants,
    // which caused the mobile hamburger scroll-to-top bug.
    
    if (!mobileToggle || !mobileNav) return;

    const header = document.querySelector('#site-nav header');
    mobileToggle.setAttribute('aria-controls', 'mobile-nav');

    let navBackdrop = document.getElementById('mobile-nav-backdrop');
    if (!navBackdrop) {
      navBackdrop = document.createElement('div');
      navBackdrop.id = 'mobile-nav-backdrop';
      navBackdrop.setAttribute('aria-hidden', 'true');
      document.body.appendChild(navBackdrop);
    }

    if (!document.getElementById('mobile-nav-mobile-styles')) {
      const style = document.createElement('style');
      style.id = 'mobile-nav-mobile-styles';
      style.textContent = `
        #mobile-nav-backdrop { position: fixed; inset: 64px 0 0; z-index: 60; background: rgba(21, 18, 26, .72); opacity: 0; pointer-events: none; transition: opacity .2s ease; }
        #mobile-nav-backdrop.is-open { opacity: 1; pointer-events: auto; }
        body.mobile-nav-open { overflow: hidden; }
        #site-nav header #mobile-nav .mobile-services-accordion { overflow: hidden; border: 1px solid #e3dfea; border-radius: 16px; background: linear-gradient(145deg, #fff 0%, #faf8ff 100%); transition: border-color .2s ease, box-shadow .2s ease; }
        #site-nav header #mobile-nav .mobile-services-accordion[data-expanded="true"] { border-color: #cdb8fb; box-shadow: 0 8px 22px rgba(112, 65, 197, .09); }
        #site-nav header #mobile-nav .mobile-services-accordion-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 64px; padding: 7px 8px 7px 18px; }
        #site-nav header #mobile-nav .mobile-services-home-link { display: inline-flex; align-items: center; min-height: 48px; color: #211c29 !important; font-size: 15px; font-weight: 700; letter-spacing: -.02em; text-decoration: none; }
        #site-nav header #mobile-nav .mobile-services-toggle { display: inline-grid; place-items: center; flex: 0 0 48px; width: 48px; height: 48px; min-width: 48px; min-height: 48px; padding: 0; border: 1px solid #e3dfea; border-radius: 13px; background: #fff; color: #7041c5 !important; cursor: pointer; touch-action: manipulation; transition: background-color .18s ease, border-color .18s ease, transform .22s ease; }
        #site-nav header #mobile-nav .mobile-services-toggle:hover, #site-nav header #mobile-nav .mobile-services-toggle:focus-visible { border-color: #cdb8fb; background: #f5f0ff; }
        #site-nav header #mobile-nav .mobile-services-toggle:focus-visible { outline: 3px solid #b99aff; outline-offset: 2px; }
        #site-nav header #mobile-nav #mobile-services-chevron { display: block; transition: transform .22s ease; }
        #site-nav header #mobile-nav .mobile-services-menu { display: grid; grid-template-rows: 0fr; border-top: 0 solid #eee8f5; transition: grid-template-rows .24s ease, border-width .18s ease; }
        #site-nav header #mobile-nav .mobile-services-accordion[data-expanded="true"] .mobile-services-menu { grid-template-rows: 1fr; border-top-width: 1px; }
        #site-nav header #mobile-nav .mobile-services-menu-inner { min-height: 0; overflow: hidden; }
        #site-nav header #mobile-nav .mobile-services-menu-links { display: flex; flex-direction: column; align-items: stretch; gap: 0; padding: 5px 12px 12px; }
        #site-nav header #mobile-nav .mobile-service-link { display: flex; align-items: center; min-height: 50px; padding: 8px 10px; border-bottom: 1px solid #eee8f5; color: #5a535f !important; font-size: 14px; font-weight: 600; line-height: 1.4; text-decoration: none; transition: color .18s ease, background-color .18s ease, padding-left .18s ease; }
        #site-nav header #mobile-nav .mobile-service-link:last-child { border-bottom: 0; }
        #site-nav header #mobile-nav .mobile-service-link:hover, #site-nav header #mobile-nav .mobile-service-link:focus-visible { padding-left: 14px; border-radius: 9px; background: #f5f0ff; color: #7041c5 !important; }
        @media (prefers-reduced-motion: reduce) { #mobile-nav-backdrop, #site-nav header #mobile-nav .mobile-services-accordion, #site-nav header #mobile-nav .mobile-services-toggle, #site-nav header #mobile-nav #mobile-services-chevron, #site-nav header #mobile-nav #mobile-legal-chevron, #site-nav header #mobile-nav .mobile-services-menu, #site-nav header #mobile-nav .mobile-service-link { transition: none; } }
      `;
      document.head.appendChild(style);
    }

    const servicesToggle = document.getElementById('mobile-services-toggle');
    const servicesMenu = document.getElementById('mobile-services-menu');
    const servicesChevron = document.getElementById('mobile-services-chevron');
    const servicesAccordion = document.getElementById('mobile-services-accordion');
    const legalToggle = document.getElementById('mobile-legal-toggle');
    const legalMenu = document.getElementById('mobile-legal-menu');
    const legalChevron = document.getElementById('mobile-legal-chevron');
    const legalAccordion = document.getElementById('mobile-legal-accordion');

    const setMobileOpen = (open) => {
      const isOpen = !mobileNav.classList.contains('hidden');

      if (open === isOpen) return;

      if (open) {
        mobileNav.classList.remove('hidden');
        mobileNav.setAttribute('aria-hidden', 'false');
        navBackdrop.classList.add('is-open');
        document.body.classList.add('mobile-nav-open');
        mobileToggle.setAttribute('aria-expanded', 'true');
        mobileToggle.setAttribute('aria-label', 'Close navigation');
        const menuIcon = mobileToggle.querySelector('#mobile-menu-open-icon');
        const closeIcon = mobileToggle.querySelector('#mobile-menu-close-icon');
        if (menuIcon) menuIcon.classList.add('hidden');
        if (closeIcon) closeIcon.classList.remove('hidden');
      } else {
        mobileNav.classList.add('hidden');
        mobileNav.setAttribute('aria-hidden', 'true');
        navBackdrop.classList.remove('is-open');
        document.body.classList.remove('mobile-nav-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileToggle.setAttribute('aria-label', 'Open navigation');
        if (servicesMenu) {
          servicesMenu.setAttribute('aria-hidden', 'true');
          servicesMenu.inert = true;
        }
        if (servicesToggle) {
          servicesToggle.setAttribute('aria-expanded', 'false');
          servicesToggle.setAttribute('aria-label', 'Show service links');
        }
        if (servicesAccordion) servicesAccordion.dataset.expanded = 'false';
        if (servicesChevron) servicesChevron.style.transform = 'rotate(0deg)';
        if (legalMenu) {
          legalMenu.setAttribute('aria-hidden', 'true');
          legalMenu.inert = true;
        }
        if (legalToggle) {
          legalToggle.setAttribute('aria-expanded', 'false');
          legalToggle.setAttribute('aria-label', 'Show legal links');
        }
        if (legalAccordion) legalAccordion.dataset.expanded = 'false';
        if (legalChevron) legalChevron.style.transform = 'rotate(0deg)';
        const menuIcon = mobileToggle.querySelector('#mobile-menu-open-icon');
        const closeIcon = mobileToggle.querySelector('#mobile-menu-close-icon');
        if (menuIcon) menuIcon.classList.remove('hidden');
        if (closeIcon) closeIcon.classList.add('hidden');
      }
    };


    mobileNav.setAttribute('aria-hidden', 'true');
    mobileToggle.setAttribute('aria-expanded', 'false');
    navBackdrop.addEventListener('click', () => setMobileOpen(false));
    mobileToggle.addEventListener('click', () => {
      const isOpen = !mobileNav.classList.contains('hidden');
      setMobileOpen(!isOpen);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileNav.classList.contains('hidden')) {
        setMobileOpen(false);
        mobileToggle.focus();
      }
    });

    // One delegated handler replaces listeners on every injected navigation link.
    mobileNav.addEventListener('click', (event) => {
      const link = event.target.closest('a');
      if (link) setMobileOpen(false);
    });

    if (servicesToggle && servicesMenu) {
      const setServicesExpanded = (expanded) => {
        const isExpanded = servicesToggle.getAttribute('aria-expanded') === 'true';
        if (expanded === isExpanded) return;

        servicesToggle.setAttribute('aria-expanded', String(expanded));
        servicesToggle.setAttribute('aria-label', expanded ? 'Hide service links' : 'Show service links');
        servicesMenu.setAttribute('aria-hidden', String(!expanded));
        servicesMenu.inert = !expanded;
        if (servicesAccordion) servicesAccordion.dataset.expanded = String(expanded);
        if (servicesChevron) servicesChevron.style.transform = expanded ? 'rotate(180deg)' : 'rotate(0deg)';
      };

      servicesToggle.addEventListener('click', (event) => {
        // Keep dropdown control independent from the Services link itself.
        event.preventDefault();
        event.stopPropagation();
        const currentlyExpanded = servicesToggle.getAttribute('aria-expanded') === 'true';
        setServicesExpanded(!currentlyExpanded);
      });

      // Close accordion when mobile menu closes.
    }

    if (legalToggle && legalMenu) {
      legalToggle.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        const expanded = legalToggle.getAttribute('aria-expanded') === 'true';
        const nextExpanded = !expanded;
        legalToggle.setAttribute('aria-expanded', String(nextExpanded));
        legalToggle.setAttribute('aria-label', nextExpanded ? 'Hide legal links' : 'Show legal links');
        legalMenu.setAttribute('aria-hidden', String(!nextExpanded));
        legalMenu.inert = !nextExpanded;
        if (legalAccordion) legalAccordion.dataset.expanded = String(nextExpanded);
        if (legalChevron) legalChevron.style.transform = nextExpanded ? 'rotate(180deg)' : 'rotate(0deg)';
      });
    }
  }

function initFaqAccordion() {
    const faqRoots = document.querySelectorAll('[data-faq="accordion"]');
    if (!faqRoots.length) return;

    faqRoots.forEach(faqRoot => {
    const buttons = faqRoot.querySelectorAll('button[type="button"]');

    // Helper: ensure both plus and minus SVGs exist inside a button
    function ensureBothIcons(btn) {
      let iconPlus = btn.querySelector('svg[data-faq-icon="plus"]');
      let iconMinus = btn.querySelector('svg[data-faq-icon="minus"]');

      if (!iconPlus) {
        iconPlus = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        iconPlus.setAttribute('viewBox', '0 0 24 24');
        iconPlus.setAttribute('fill', 'none');
        iconPlus.setAttribute('aria-hidden', 'true');
        iconPlus.setAttribute('data-faq-icon', 'plus');
        iconPlus.classList.add('text-primary', 'w-5', 'h-5', 'mt-1');
        iconPlus.innerHTML = '<path d="M12 5v14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
        btn.appendChild(iconPlus);
      }
      if (!iconMinus) {
        iconMinus = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        iconMinus.setAttribute('viewBox', '0 0 24 24');
        iconMinus.setAttribute('fill', 'none');
        iconMinus.setAttribute('aria-hidden', 'true');
        iconMinus.setAttribute('data-faq-icon', 'minus');
        iconMinus.classList.add('text-primary', 'w-5', 'h-5', 'mt-1');
        iconMinus.innerHTML = '<path d="M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
        btn.appendChild(iconMinus);
      }
      return { iconPlus, iconMinus };
    }

    const closePanel = (btn) => {
      const controlsId = btn.getAttribute('aria-controls');
      const panel = document.getElementById(controlsId);
      if (!panel) return;

      btn.setAttribute('aria-expanded', 'false');
      panel.hidden = true;
      panel.classList.add('hidden');

      const { iconPlus, iconMinus } = ensureBothIcons(btn);
      if (iconPlus) iconPlus.classList.remove('hidden');
      if (iconMinus) iconMinus.classList.add('hidden');
    };

    const openPanel = (btn) => {
      const controlsId = btn.getAttribute('aria-controls');
      const panel = document.getElementById(controlsId);
      if (!panel) return;

      btn.setAttribute('aria-expanded', 'true');
      panel.hidden = false;
      panel.classList.remove('hidden');

      const { iconPlus, iconMinus } = ensureBothIcons(btn);
      if (iconPlus) iconPlus.classList.add('hidden');
      if (iconMinus) iconMinus.classList.remove('hidden');
    };

    buttons.forEach(btn => {
      // Ensure both icons exist before setting initial state
      const { iconPlus, iconMinus } = ensureBothIcons(btn);

      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const initialPanel = document.getElementById(btn.getAttribute('aria-controls'));
      if (initialPanel) {
        initialPanel.hidden = !expanded;
        initialPanel.classList.toggle('hidden', !expanded);
      }
      if (expanded) {
        if (iconPlus) iconPlus.classList.add('hidden');
        if (iconMinus) iconMinus.classList.remove('hidden');
      } else {
        if (iconPlus) iconPlus.classList.remove('hidden');
        if (iconMinus) iconMinus.classList.add('hidden');
      }

      btn.addEventListener('click', () => {
        const isExpanded = btn.getAttribute('aria-expanded') === 'true';

        if (!isExpanded) {
          buttons.forEach(b => {
            if (b !== btn) closePanel(b);
          });
          openPanel(btn);
        } else {
          closePanel(btn);
        }
      });
    });
    });
  }

  function initLocalPreviewLinks() {
    // Keep clean URLs in local development. Use the Firebase Hosting emulator
    // or a local server configured with the same rewrites as firebase.json.
  }

  function initFinalCtaTreatment() {
    // Contact-method sections contain WhatsApp and consultation links, but they
    // are not full-bleed closing CTAs. The Contact page already has its own
    // shared ending, so leave its in-page sections in the light content flow.
    if (document.body.classList.contains('contact-page')) return;

    const sections = [...document.querySelectorAll('main section')];
    const candidates = sections.filter((section) => {
      if (section.hasAttribute('data-no-sitewide-cta')) return false;
      const text = section.textContent.toLowerCase();
      const hasCtaLink = [...section.querySelectorAll('a[href]')].some((link) => {
        const href = link.getAttribute('href') || '';
        const label = link.textContent.toLowerCase();
        return href === '/book-consultation' || href.includes('wa.me') || /book a consultation|start a project|get started now|request a project quote/.test(label);
      });
      return hasCtaLink;
    });

    const finalCta = candidates[candidates.length - 1];
    if (!finalCta) return;

    finalCta.classList.add('sitewide-final-cta');
    if (!document.getElementById('sitewide-final-cta-styles')) {
      const style = document.createElement('style');
      style.id = 'sitewide-final-cta-styles';
      style.textContent = `
        .sitewide-final-cta:not(.blog-cta) {
          position: relative !important;
          left: 0 !important;
          box-sizing: border-box !important;
          width: 100vw !important;
          max-width: none !important;
          margin-left: calc(50% - 50vw) !important;
          margin-right: 0 !important;
          transform: none !important;
          background-color: rgb(44 40 49 / 1) !important;
        }
        footer {
          box-sizing: border-box !important;
          width: 100% !important;
          margin-left: 0 !important;
          margin-right: 0 !important;
        }
        @media (max-width: 1367px) {
          .sitewide-final-cta:not(.blog-cta) { width: calc(100% + 48px) !important; margin-left: -24px !important; }
        }
        @media (max-width: 640px) {
          #site-nav header { padding-left: 18px !important; padding-right: 18px !important; min-height: 64px; }
          #mobile-nav a { display: inline-flex; align-items: center; min-height: 44px; }
          #mobile-nav button { min-width: 44px; min-height: 44px; }
          .sitewide-final-cta:not(.blog-cta) { width: calc(100% + 36px) !important; margin-left: -18px !important; }
          footer a { display: inline-flex; align-items: center; min-height: 44px; }
        }
      `;
      document.head.appendChild(style);
    }
  }

  function initFloatingWhatsapp() {
    if (document.querySelector('.floating-whatsapp')) return;

    if (!document.getElementById('floating-whatsapp-styles')) {
      const style = document.createElement('style');
      style.id = 'floating-whatsapp-styles';
      style.textContent = `
        .floating-whatsapp {
          position: fixed;
          right: max(18px, env(safe-area-inset-right));
          bottom: calc(24px + env(safe-area-inset-bottom));
          z-index: 80;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 56px;
          height: 56px;
          border-radius: 9999px;
          background-color: #25D366;
          box-shadow: 0 12px 30px rgba(37, 211, 102, 0.22);
          opacity: 0;
          transform: translateY(10px);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          animation: floating-whatsapp-enter 0.7s ease forwards;
        }
        .floating-whatsapp img,
        .floating-whatsapp svg {
          display: block;
          width: 26px;
          height: 26px;
        }
        .floating-whatsapp:focus {
          outline: none;
        }
        .floating-whatsapp:focus-visible {
          box-shadow: 0 0 0 3px rgba(119, 6, 254, 0.55), 0 12px 30px rgba(37, 211, 102, 0.22);
        }
        @keyframes floating-whatsapp-enter {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @media (hover: hover) {
          .floating-whatsapp:hover {
            transform: scale(1.05) translateY(-1px);
            box-shadow: 0 16px 40px rgba(37, 211, 102, 0.28);
          }
        }
        @media (max-width: 640px) {
          .floating-whatsapp {
            right: max(18px, env(safe-area-inset-right));
            bottom: calc(18px + env(safe-area-inset-bottom));
            width: 54px;
            height: 54px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .floating-whatsapp { animation: none; opacity: 1; transform: none; transition: none; }
        }
      `;
      document.head.appendChild(style);
    }

    const whatsappLink = document.createElement('a');
    whatsappLink.className = 'floating-whatsapp';
    whatsappLink.href = 'https://wa.me/2349019735169';
    whatsappLink.target = '_blank';
    whatsappLink.rel = 'noopener noreferrer';
    whatsappLink.setAttribute('aria-label', 'Chat with Drey Studio on WhatsApp');

    const whatsappIcon = document.createElement('img');
    whatsappIcon.src = '/assets/icons/whatsapp.svg';
    whatsappIcon.alt = '';
    whatsappIcon.setAttribute('aria-hidden', 'true');
    whatsappLink.appendChild(whatsappIcon);
    document.body.appendChild(whatsappLink);
  }

  function getGa4LinkLocation(link) {
    const explicitLocation = link.getAttribute('data-ga-location');
    if (explicitLocation) return explicitLocation;
    if (link.classList.contains('floating-whatsapp')) return 'floating_button';
    if (link.closest('#mobile-nav')) return 'mobile-menu';
    if (link.closest('header')) return 'header';
    if (link.closest('footer')) return 'footer';
    if (link.closest('.blog-article')) return link.closest('.blog-cta') ? 'article-cta' : 'article';
    if (link.closest('[id*="hero"], .hero')) return 'hero';
    if (link.closest('section')) return 'section';
    return 'page';
  }

  function ga4Event(name, params) {
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', name, params);
  }

  function cleanCtaText(link) {
    return (link.getAttribute('data-ga-label') || link.textContent || '')
      .replace(/\s+/g, ' ').trim().slice(0, 100);
  }

  function articleIdentifier() {
    const match = window.location.pathname.match(/^\/blog\/([^/]+)/);
    return match ? match[1] : '';
  }

	function serviceIdentifier(href) {
	  const match = href.match(/\/service\/([^/?#]+)/);
	  return match ? match[1] : '';
	}

	function socialPlatform(href) {
	  const platforms = [
	    ['tiktok.com', 'tiktok'],
	    ['instagram.com', 'instagram'],
	    ['linkedin.com', 'linkedin'],
	    ['x.com', 'x'],
	    ['behance.net', 'behance']
	  ];
	  const match = platforms.find(([host]) => href.includes(host));
	  return match ? match[1] : '';
	}

  function isConversionLink(link) {
    return Boolean(link.getAttribute('data-ga-event') || link.getAttribute('data-ga-cta') === 'true' ||
      link.closest('.blog-inline-cta, .blog-cta, .project-cta, [data-conversion-cta]'));
  }

  function initGa4Tracking() {
    if (window.__dreyStudioGa4TrackingInitialized) return;
    window.__dreyStudioGa4TrackingInitialized = true;

    const measurementId = 'G-291PKL89ZN';
    if (typeof window.gtag !== 'function') {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', measurementId);
    }
    if (!document.querySelector(`script[src*="${measurementId}"]`)) {
      const analyticsScript = document.createElement('script');
      analyticsScript.async = true;
      analyticsScript.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
      document.head.appendChild(analyticsScript);
    }

    const enquirySelector = 'form[data-enquiry-managed], form.blog-project-form, form#home-project-form';
    const startedForms = new WeakSet();
    const pendingForms = new WeakSet();
    document.addEventListener('focusin', (event) => {
      const form = event.target.closest?.(enquirySelector);
      if (!form || startedForms.has(form)) return;
      startedForms.add(form);
      ga4Event('enquiry_start', {
        form_name: form.id || form.getAttribute('name') || 'project-enquiry',
        page_path: window.location.pathname
      });
    });

    // Shared project forms and blog forms use this handler. Pages with their
    // own confirmation UI retain their existing submission handler.
    document.addEventListener('submit', async (event) => {
      const form = event.target;
      if (!form.matches?.(enquirySelector) || form.dataset.enquiryManaged) return;
      event.preventDefault();
      if (pendingForms.has(form) || !form.reportValidity()) return;
      pendingForms.add(form);
      const button = form.querySelector('button[type="submit"]');
      const label = button?.textContent;
      let status = form.querySelector('[data-enquiry-status]');
      if (!status) {
        status = document.createElement('p');
        status.dataset.enquiryStatus = '';
        status.setAttribute('role', 'status');
        status.setAttribute('aria-live', 'polite');
        form.appendChild(status);
      }
      if (button) { button.disabled = true; button.textContent = 'Sending…'; }
      status.textContent = 'Sending your enquiry…';
      try {
        const response = await fetch(form.action, {
          method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' }
        });
        if (!response.ok) throw new Error('Enquiry could not be sent');
        const params = {
          form_name: form.id || form.getAttribute('name') || 'project-enquiry',
          page_path: window.location.pathname
        };
        ga4Event('lead_form_success', params);
        ga4Event('generate_lead', params);
        form.reset();
        startedForms.delete(form);
        status.textContent = 'Thank you. Your enquiry has been sent.';
      } catch (_) {
        status.textContent = 'We could not send your enquiry. Please try again or email hello@dreystudio.ng.';
      } finally {
        pendingForms.delete(form);
        if (button) { button.disabled = false; button.textContent = label; }
      }
    });

    document.addEventListener('click', (event) => {
      const link = event.target.closest?.('a[href]');
      if (!link) return;
      const rawHref = (link.getAttribute('href') || '').trim();
      const href = rawHref.toLowerCase();
      const ctaText = cleanCtaText(link);
      const linkLocation = getGa4LinkLocation(link);
      const pagePath = window.location.pathname;
	      const article = articleIdentifier();
	      const isNavOrFooter = Boolean(link.closest('header, footer, #mobile-nav'));
	      const isWhatsApp = /^(https?:)?\/\/(wa\.me|api\.whatsapp\.com)\//.test(href);
	      const service = serviceIdentifier(href);
	      const serviceName = link.getAttribute('data-ga-service') || service || '';
	      const platform = socialPlatform(href);
	      const isWork = /^\/work(?:\/|$)/.test(href);
	      const isConsultation = /^\/book-consultation(?:\/|$)/.test(href);

	      if (isWhatsApp) {
	        ga4Event('whatsapp_click', { link_url: rawHref, link_text: ctaText, button_location: linkLocation, service_name: serviceName });
	        return;
	      }
	      if (href.startsWith('mailto:')) {
	        ga4Event('email_click', { link_url: rawHref, link_text: ctaText, button_location: linkLocation, service_name: serviceName });
	        return;
	      }
	      if (href.startsWith('tel:')) {
	        ga4Event('phone_click', { link_url: rawHref, link_text: ctaText, button_location: linkLocation, service_name: serviceName });
	        return;
	      }
	      if (platform) {
	        ga4Event('social_click', { platform: platform, link_url: rawHref, link_text: ctaText, button_location: linkLocation });
	        return;
	      }
	      if (link.getAttribute('data-ga-cta') === 'true' || link.getAttribute('data-ga-event') === 'click_cta') {
	        ga4Event('click_cta', { button_name: ctaText, button_location: linkLocation, service_name: serviceName });
	        return;
	      }
      if (isConsultation && !isNavOrFooter) {
        ga4Event('consultation_click', { page_path: pagePath, link_location: linkLocation, cta_text: ctaText });
      }
      if (service && !isNavOrFooter && (isConversionLink(link) || article)) {
        if (article) {
          ga4Event('blog_service_click', { article: article, target_service: service, cta_text: ctaText });
        } else {
          ga4Event('service_cta_click', { service: service, page_path: pagePath, cta_text: ctaText });
        }
      }
      if (isWork && !isNavOrFooter && isConversionLink(link)) {
        ga4Event('work_cta_click', { page_path: pagePath, cta_text: ctaText, link_location: linkLocation });
      }
      if (/^\/contact(?:\/|$)/.test(href) && !isNavOrFooter && isConversionLink(link)) {
        ga4Event('contact_click', { page_path: pagePath, link_location: linkLocation, cta_text: ctaText });
      }
    });
  }

  function initBlogNavState() {
    if (!window.location.pathname.startsWith('/blog')) return;
    document.querySelectorAll('[data-nav-blog]').forEach((link) => {
      link.classList.remove('border-transparent');
      link.classList.add('text-primary', 'border-primary');
      link.setAttribute('aria-current', 'page');
    });
  }

  function init() {
    initGa4Tracking();

    const navTarget = document.getElementById('site-nav');
    const footerTarget = document.getElementById('site-footer');

    if (navTarget) navTarget.innerHTML = NAV_HTML;
    if (footerTarget) footerTarget.innerHTML = FOOTER_HTML;

    initLocalPreviewLinks();
    initBlogNavState();
    initStickyHeader();
    initMobileMenuAndServices();
    initFaqAccordion();
    initFinalCtaTreatment();
    initFloatingWhatsapp();

    // Ensure any Service URL hash navigation doesn't break mobile UI state.
    // (No-op, but keeps the script deterministic.)
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
