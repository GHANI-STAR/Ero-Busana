export function ProcessFaq({ steps, faqs }) {
  const stepsHtml = steps.map(step => `
    <div class="bg-card border border-white/10 rounded-2xl p-6 relative reveal">
      <span class="font-serif text-5xl font-bold text-gold-500/20 absolute top-4 right-5">${step.number}</span>
      <h3 class="text-base font-bold text-white mt-4 mb-2">${step.title}</h3>
      <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed">${step.description}</p>
    </div>
  `).join('');

  const faqsHtml = faqs.map(faq => `
    <div class="bg-card border border-white/10 rounded-xl overflow-hidden">
      <button class="faq-btn w-full px-6 py-4 text-left flex items-center justify-between gap-4 text-sm sm:text-base font-medium text-white hover:text-gold-400 transition">
        <span>${faq.question}</span>
        <i data-lucide="chevron-down" class="w-5 h-5 text-gold-400 transition-transform duration-300 shrink-0"></i>
      </button>
      <div class="accordion-content">
        <div class="accordion-inner">
          <p class="px-6 pb-4 text-xs sm:text-sm text-zinc-400 leading-relaxed">${faq.answer}</p>
        </div>
      </div>
    </div>
  `).join('');

  return `
    <section id="process" class="py-24 bg-charcoal/50 border-y border-white/5">
      <div class="max-w-6xl mx-auto px-5 sm:px-8">
        <div class="text-center max-w-2xl mx-auto mb-16 reveal">
          <span class="text-xs font-semibold tracking-[0.25em] uppercase text-gold-400">Alur Pemesanan</span>
          <h2 class="font-serif text-4xl sm:text-5xl font-bold text-white mt-2">4 Langkah Mudah Menjahit</h2>
          <div class="w-12 h-0.5 bg-gold-500 mx-auto my-4"></div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          ${stepsHtml}
        </div>

        <div class="max-w-3xl mx-auto reveal">
          <h3 class="font-serif text-3xl font-bold text-white text-center mb-8">Pertanyaan yang Sering Diajukan</h3>
          <div class="space-y-3" id="faq-list">
            ${faqsHtml}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initProcessFaq() {
  document.querySelectorAll('.faq-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const content = btn.nextElementSibling;
      const icon = btn.querySelector('svg');
      content.classList.toggle('open');
      icon.classList.toggle('rotate-180');
    });
  });
}