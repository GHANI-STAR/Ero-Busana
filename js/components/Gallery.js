export function Gallery(galleryItems) {
  const itemsHtml = galleryItems.map(item => `
    <div class="gallery-item group relative overflow-hidden rounded-2xl bg-card border border-white/10 aspect-[3/4] cursor-pointer reveal"
         data-category="${item.category}"
         data-title="${item.title}"
         data-desc="${item.description}">
      <img src="${item.image}"
           onerror="this.src='${item.fallback}'"
           alt="${item.title}"
           class="w-full h-full object-cover object-center group-hover:scale-110 transition duration-700" />
      <div class="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent opacity-80 group-hover:opacity-95 transition"></div>
      <div class="absolute bottom-0 inset-x-0 p-5 translate-y-2 group-hover:translate-y-0 transition duration-300">
        <span class="text-[10px] font-bold tracking-widest uppercase text-gold-400">${item.categoryLabel}</span>
        <h3 class="font-serif text-xl font-bold text-white mt-0.5">${item.title}</h3>
        <p class="text-xs text-zinc-300 mt-1 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center gap-1">
          <i data-lucide="maximize-2" class="w-3.5 h-3.5 text-gold-400"></i> Klik untuk detail
        </p>
      </div>
    </div>
  `).join('');

  return `
    <section id="gallery" class="py-24 sm:py-32">
      <div class="max-w-7xl mx-auto px-5 sm:px-8">
        <div class="text-center max-w-2xl mx-auto mb-10 reveal">
          <span class="text-xs font-semibold tracking-[0.25em] uppercase text-gold-400">Koleksi &amp; Hasil Karya</span>
          <h2 class="font-serif text-4xl sm:text-5xl font-bold text-white mt-2">Gallery</h2>
          <div class="w-12 h-0.5 bg-gold-500 mx-auto my-4"></div>
          <p class="text-sm text-zinc-400">Klik pada foto untuk melihat detail busana atau menanyakan estimasi pembuatan.</p>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-2.5 mb-12 reveal" id="gallery-filters">
          <button data-filter="all" class="filter-btn px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase bg-gold-500 text-obsidian transition">
            Semua Karya
          </button>
          <button data-filter="kebaya" class="filter-btn px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase bg-card text-zinc-300 border border-white/10 hover:border-gold-500/40 transition">
            Kebaya &amp; Brokat
          </button>
          <button data-filter="batik" class="filter-btn px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase bg-card text-zinc-300 border border-white/10 hover:border-gold-500/40 transition">
            Batik &amp; Formal
          </button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="gallery-grid">
          ${itemsHtml}
        </div>
      </div>

      <!-- Lightbox Modal -->
      <div id="lightbox-modal" class="fixed inset-0 z-50 hidden items-center justify-center bg-black/90 backdrop-blur-md p-4">
        <div class="relative max-w-3xl w-full bg-card border border-white/15 rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2">
          <button id="close-modal" aria-label="Tutup Preview" class="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-white hover:text-gold-400 transition">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
          <div class="aspect-[3/4] bg-obsidian">
            <img id="modal-img" src="" alt="Preview Busana" class="w-full h-full object-cover" />
          </div>
          <div class="p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <span class="text-xs font-semibold tracking-widest uppercase text-gold-400">Detail Karya</span>
              <h3 id="modal-title" class="font-serif text-3xl font-bold text-white mt-2"></h3>
              <div class="w-10 h-0.5 bg-gold-500 my-4"></div>
              <p id="modal-desc" class="text-sm text-zinc-300 leading-relaxed"></p>
            </div>
            <div class="mt-8 pt-5 border-t border-white/10">
              <a id="modal-wa-link" href="#" target="_blank" rel="noopener"
                 class="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gold-500 hover:bg-gold-400 text-obsidian text-xs font-bold uppercase tracking-wider transition">
                <i data-lucide="message-circle" class="w-4 h-4"></i>
                Tanya Model Ini via WA
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initGallery(waBaseUrl) {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('bg-gold-500', 'text-obsidian');
        b.classList.add('bg-card', 'text-zinc-300', 'border', 'border-white/10');
      });
      btn.classList.add('bg-gold-500', 'text-obsidian');
      btn.classList.remove('bg-card', 'text-zinc-300', 'border', 'border-white/10');

      const filter = btn.getAttribute('data-filter');
      galleryItems.forEach(item => {
        item.classList.toggle('hidden', filter !== 'all' && item.getAttribute('data-category') !== filter);
      });
    });
  });

  const modal = document.getElementById('lightbox-modal');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalWaLink = document.getElementById('modal-wa-link');
  const closeModal = document.getElementById('close-modal');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const title = item.getAttribute('data-title');
      modalImg.src = item.querySelector('img').src;
      modalTitle.textContent = title;
      modalDesc.textContent = item.getAttribute('data-desc');
      modalWaLink.href = `${waBaseUrl}?text=${encodeURIComponent(`Halo Ero Busana, saya tertarik menanyakan pembuatan model "${title}".`)}`;
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    });
  });

  const hideModal = () => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  };
  closeModal.addEventListener('click', hideModal);
  modal.addEventListener('click', e => {
    if (e.target === modal) hideModal();
  });
}