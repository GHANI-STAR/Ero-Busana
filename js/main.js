import { SITE_CONFIG, SERVICES_DATA, GALLERY_DATA, PROCESS_STEPS, FAQ_DATA } from './data/siteData.js';
import { Navbar, initNavbar } from './components/Navbar.js';
import { Hero } from './components/Hero.js';
import { About } from './components/About.js';
import { Services } from './components/Services.js';
import { Gallery, initGallery } from './components/Gallery.js';
import { ProcessFaq, initProcessFaq } from './components/ProcessFaq.js';
import { Location, initLocation } from './components/Location.js';
import { Footer } from './components/Footer.js';

// 1. Render seluruh komponen ke dalam #app
const app = document.getElementById('app');
app.innerHTML = `
  ${Navbar(SITE_CONFIG)}
  <main>
    ${Hero(SITE_CONFIG)}
    ${About(SITE_CONFIG)}
    ${Services(SERVICES_DATA)}
    ${Gallery(GALLERY_DATA)}
    ${ProcessFaq({ steps: PROCESS_STEPS, faqs: FAQ_DATA })}
    ${Location(SITE_CONFIG)}
  </main>
  ${Footer(SITE_CONFIG)}
`;

// 2. Render seluruh ikon Lucide
lucide.createIcons();

// 3. Aktifkan logika interaktif masing-masing komponen
initNavbar();
initGallery(SITE_CONFIG.waBaseUrl);
initProcessFaq();
initLocation();

// 4. Aktifkan animasi Scroll Reveal
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, idx) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('active');
      }, idx * 70);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealElements.forEach(el => revealObserver.observe(el));