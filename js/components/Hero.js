export function Hero({ brandName, tagline, waBaseUrl }) {
  const consultUrl = `${waBaseUrl}?text=${encodeURIComponent('Halo Ero Busana, saya ingin menjadwalkan pengukuran dan konsultasi jahit.')}`;

  return `
    <section id="home" class="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div class="absolute inset-0 z-0">
        <img
          src="assets/hero-workshop.jpg"
          onerror="this.src='https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1920&q=80'"
          alt="Workshop Jahit ${brandName}"
          class="w-full h-full object-cover object-center animate-slow-zoom opacity-40"
        />
        <div class="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-obsidian/65 to-obsidian"></div>
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0F0F0F_90%)]"></div>
      </div>

      <div class="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-500/30 bg-gold-500/10 text-gold-300 text-xs tracking-[0.25em] uppercase mb-6 reveal">
          <span class="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse"></span>
          ${tagline}
        </div>

        <h1 class="font-serif text-5xl sm:text-7xl md:text-8xl font-bold text-gold-400 tracking-tight leading-[1.05] mb-5 reveal">
          ${brandName}
        </h1>

        <p class="text-base sm:text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto leading-relaxed font-light mb-9 reveal">
          Menghadirkan jahitan <span class="text-white font-medium">custom fit</span> yang rapi, presisi, dan nyaman—dirancang khusus mengikuti karakter serta ukuran tubuh Anda.
        </p>

        <div class="flex flex-col sm:flex-row items-center justify-center gap-4 reveal">
          <a href="${consultUrl}" target="_blank" rel="noopener"
             class="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-gold-500 hover:bg-gold-400 text-obsidian font-semibold text-sm tracking-wider uppercase transition transform hover:-translate-y-0.5 shadow-xl shadow-gold-500/20">
            <i data-lucide="calendar-check" class="w-4 h-4"></i>
            Jadwalkan Ukur &amp; Konsultasi
          </a>
          <a href="#gallery"
             class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-gold-500/50 hover:border-gold-400 hover:bg-gold-500/10 text-gold-300 text-sm font-medium tracking-wider uppercase transition">
            Jelajahi Karya Kami
            <i data-lucide="arrow-down-right" class="w-4 h-4"></i>
          </a>
        </div>

        <div class="mt-16 pt-8 border-t border-white/10 grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto reveal">
          <div>
            <p class="font-serif text-3xl sm:text-4xl font-bold text-gold-400">100%</p>
            <p class="text-[11px] sm:text-xs text-zinc-400 uppercase tracking-widest mt-1">Custom Ukuran Tubuh</p>
          </div>
          <div class="border-x border-white/10 px-2">
            <p class="font-serif text-3xl sm:text-4xl font-bold text-white">Rapi</p>
            <p class="text-[11px] sm:text-xs text-zinc-400 uppercase tracking-widest mt-1">Detail Jahitan Halus</p>
          </div>
          <div>
            <p class="font-serif text-3xl sm:text-4xl font-bold text-gold-400">Gratis</p>
            <p class="text-[11px] sm:text-xs text-zinc-400 uppercase tracking-widest mt-1">Konsultasi Model &amp; Kain</p>
          </div>
        </div>
      </div>
    </section>
  `;
}