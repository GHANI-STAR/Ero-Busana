export function Location(config) {
  const { lat, lng } = config.coordinates;
  const formattedCoords = `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
  const waVisitUrl = `${config.waBaseUrl}?text=${encodeURIComponent('Halo Ero Busana, saya mau berkunjung ke lokasi untuk ukur baju.')}`;

  return `
    <section id="location" class="py-24 sm:py-32">
      <div class="max-w-7xl mx-auto px-5 sm:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <!-- Info Card -->
          <div class="lg:col-span-5 bg-card border border-white/10 rounded-3xl p-8 sm:p-10 flex flex-col justify-between reveal">
            <div>
              <span class="text-xs font-semibold tracking-[0.25em] uppercase text-gold-400">Kunjungi Workshop</span>
              <h2 class="font-serif text-4xl font-bold text-white mt-2">Location</h2>
              <div class="w-12 h-0.5 bg-gold-500 my-5"></div>

              <div class="space-y-5 mt-6">
                <div class="flex items-start gap-3.5">
                  <i data-lucide="map-pin" class="w-5 h-5 text-gold-400 shrink-0 mt-0.5"></i>
                  <div>
                    <h3 class="text-sm font-semibold text-white">Alamat Lengkap</h3>
                    <p class="text-sm text-zinc-400 mt-1 leading-relaxed">${config.address}</p>
                    <button id="copy-coords-btn"
                            data-coords="${lat}, ${lng}"
                            class="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-mono text-gold-300 transition">
                      <i data-lucide="copy" class="w-3 h-3"></i>
                      <span id="copy-coords-text">${formattedCoords}</span>
                    </button>
                  </div>
                </div>

                <div class="flex items-start gap-3.5">
                  <i data-lucide="clock" class="w-5 h-5 text-gold-400 shrink-0 mt-0.5"></i>
                  <div>
                    <h3 class="text-sm font-semibold text-white">Jam Operasional</h3>
                    <p class="text-sm text-zinc-400 mt-1">${config.hoursWeekday}</p>
                    <p class="text-xs text-zinc-500 mt-0.5">${config.hoursWeekend}</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="mt-8 pt-6 border-t border-white/10 space-y-3">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a href="${config.mapPinUrl}" target="_blank" rel="noopener"
                   class="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-semibold uppercase tracking-wider transition">
                  <i data-lucide="map-pin" class="w-4 h-4 text-gold-400"></i>
                  Lihat Pin Maps
                </a>
                <a href="${config.mapDirectionsUrl}" target="_blank" rel="noopener"
                   class="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-semibold uppercase tracking-wider transition">
                  <i data-lucide="navigation" class="w-4 h-4 text-gold-400"></i>
                  Petunjuk Arah
                </a>
              </div>

              <a href="${waVisitUrl}" target="_blank" rel="noopener"
                 class="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-obsidian text-xs font-bold uppercase tracking-wider transition">
                <i data-lucide="message-circle" class="w-4 h-4"></i>
                Konfirmasi Kunjungan via WA
              </a>
            </div>
          </div>

          <!-- Embedded Map dengan Pin Akurat -->
          <div class="lg:col-span-7 rounded-3xl overflow-hidden border border-white/10 min-h-[380px] bg-card relative reveal">
            <iframe
              title="Pin Lokasi ${config.brandName}"
              src="${config.mapEmbedUrl}"
              class="w-full h-full min-h-[380px] grayscale contrast-125 opacity-90 hover:grayscale-0 hover:opacity-100 transition duration-500"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade">
            </iframe>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initLocation() {
  const copyBtn = document.getElementById('copy-coords-btn');
  const copyText = document.getElementById('copy-coords-text');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', async () => {
    const rawCoords = copyBtn.getAttribute('data-coords');
    const originalLabel = copyText.textContent;
    try {
      await navigator.clipboard.writeText(rawCoords);
      copyText.textContent = 'Koordinat Tersalin!';
      setTimeout(() => {
        copyText.textContent = originalLabel;
      }, 2000);
    } catch {
      copyText.textContent = rawCoords;
    }
  });
}