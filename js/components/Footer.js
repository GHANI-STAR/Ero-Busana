export function Footer({ brandShort, brandName, waBaseUrl }) {
  const floatingWaUrl = `${waBaseUrl}?text=${encodeURIComponent('Halo Ero Busana, saya tertarik dengan jasa jahit custom.')}`;

  return `
    <footer class="bg-black border-t border-white/10 py-12 text-center">
      <div class="max-w-4xl mx-auto px-5">
        <a href="#home" class="font-serif text-2xl font-bold text-gold-400 tracking-wider">${brandShort}.</a>
        <p class="text-[11px] tracking-[0.2em] text-zinc-500 uppercase mt-3">
          &copy; 2026 ${brandName.toUpperCase()}. ALL RIGHTS RESERVED.
        </p>
        <p class="text-xs text-gold-500/80 mt-2">
          &mdash; Made by Ghani Ismail &mdash;
        </p>
      </div>
    </footer>

    <a href="${floatingWaUrl}" target="_blank" rel="noopener"
       aria-label="Chat WhatsApp ${brandName}"
       class="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-2xl shadow-emerald-950/60 transition transform hover:scale-105">
      <i data-lucide="message-circle" class="w-5 h-5"></i>
      <span class="hidden sm:inline text-xs font-semibold tracking-wide">Tanya Jahit</span>
    </a>
  `;
}