export function Services(servicesList) {
  const cardsHtml = servicesList.map(item => `
    <div class="bg-card border border-white/10 rounded-2xl p-7 gold-card-hover reveal">
      <div class="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400 mb-6">
        <i data-lucide="${item.icon}" class="w-6 h-6"></i>
      </div>
      <h3 class="font-serif text-2xl font-bold text-white mb-2">${item.title}</h3>
      <p class="text-sm text-zinc-400 leading-relaxed">${item.description}</p>
    </div>
  `).join('');

  return `
    <section id="services" class="py-20 bg-charcoal/50 border-y border-white/5">
      <div class="max-w-7xl mx-auto px-5 sm:px-8">
        <div class="text-center max-w-2xl mx-auto mb-14 reveal">
          <span class="text-xs font-semibold tracking-[0.25em] uppercase text-gold-400">Layanan Kami</span>
          <h2 class="font-serif text-4xl sm:text-5xl font-bold text-white mt-2">Spesialisasi Jahitan</h2>
          <div class="w-12 h-0.5 bg-gold-500 mx-auto my-4"></div>
          <p class="text-sm sm:text-base text-zinc-400">
            Melayani pembuatan busana satuan maupun pesanan seragam dengan standar kualitas butik.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          ${cardsHtml}
        </div>
      </div>
    </section>
  `;
}