export function Navbar({ brandShort, waBaseUrl }) {
  const defaultWa = `${waBaseUrl}?text=${encodeURIComponent('Halo Ero Busana, saya ingin konsultasi jahit custom.')}`;

  return `
    <header id="navbar" class="fixed top-0 inset-x-0 z-50 transition-all duration-300 py-5">
      <div class="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        <a href="#home" class="font-serif text-3xl font-bold tracking-wider text-gold-400 hover:text-gold-300 transition">
          ${brandShort}<span class="text-white">.</span>
        </a>

        <nav class="hidden md:flex items-center gap-8 text-xs font-medium tracking-[0.2em] uppercase text-zinc-300">
          <a href="#about" class="hover:text-gold-400 transition">About</a>
          <a href="#services" class="hover:text-gold-400 transition">Layanan</a>
          <a href="#gallery" class="hover:text-gold-400 transition">Gallery</a>
          <a href="#process" class="hover:text-gold-400 transition">Cara Pesan</a>
          <a href="#location" class="hover:text-gold-400 transition">Lokasi</a>
        </nav>

        <div class="hidden md:flex items-center gap-4">
          <a href="${defaultWa}" target="_blank" rel="noopener"
             class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold-500 hover:bg-gold-400 text-obsidian text-xs font-bold tracking-wider uppercase transition shadow-lg shadow-gold-500/20">
            <i data-lucide="message-circle" class="w-4 h-4"></i>
            Konsultasi WA
          </a>
        </div>

        <button id="menu-btn" aria-label="Buka Menu" class="md:hidden p-2 rounded-lg text-zinc-200 hover:text-gold-400 hover:bg-white/5 transition">
          <i data-lucide="menu" class="w-6 h-6"></i>
        </button>
      </div>

      <div id="mobile-menu" class="hidden md:hidden bg-charcoal/95 backdrop-blur-xl border-b border-white/10 px-6 pt-4 pb-6 mt-3">
        <nav class="flex flex-col space-y-4 text-sm tracking-widest uppercase text-zinc-300">
          <a href="#about" class="mobile-link py-1 hover:text-gold-400 transition">About</a>
          <a href="#services" class="mobile-link py-1 hover:text-gold-400 transition">Layanan</a>
          <a href="#gallery" class="mobile-link py-1 hover:text-gold-400 transition">Gallery</a>
          <a href="#process" class="mobile-link py-1 hover:text-gold-400 transition">Cara Pesan</a>
          <a href="#location" class="mobile-link py-1 hover:text-gold-400 transition">Lokasi</a>
          <a href="${defaultWa}" target="_blank" rel="noopener"
             class="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gold-500 text-obsidian text-xs font-bold tracking-wider uppercase">
            <i data-lucide="message-circle" class="w-4 h-4"></i>
            Konsultasi via WhatsApp
          </a>
        </nav>
      </div>
    </header>
  `;
}

export function initNavbar() {
  const navbar = document.getElementById('navbar');
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('bg-obsidian/85', 'backdrop-blur-lg', 'border-b', 'border-white/10', 'py-3.5');
      navbar.classList.remove('py-5');
    } else {
      navbar.classList.remove('bg-obsidian/85', 'backdrop-blur-lg', 'border-b', 'border-white/10', 'py-3.5');
      navbar.classList.add('py-5');
    }
  });

  menuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
  });
}