export function About({ brandName }) {
  return `
    <section id="about" class="py-24 sm:py-32 relative">
      <div class="max-w-6xl mx-auto px-5 sm:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div class="lg:col-span-5 reveal">
            <div class="relative group mx-auto max-w-sm lg:max-w-none">
              <div class="absolute -inset-3 rounded-2xl border border-gold-500/30 translate-x-2 translate-y-2 group-hover:translate-x-1 group-hover:translate-y-1 transition duration-500"></div>
              <div class="relative overflow-hidden rounded-2xl bg-card border border-white/10 aspect-[3/4]">
                <img
                  src="assets/about-tunik.jpg"
                  onerror="this.src='https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80'"
                  alt="Hasil Jahitan Custom ${brandName}"
                  class="w-full h-full object-cover object-center group-hover:scale-105 transition duration-700"
                />
              </div>
            </div>
          </div>

          <div class="lg:col-span-7 reveal">
            <div class="bg-card/90 backdrop-blur-md border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
              <div class="absolute -top-20 -right-20 w-52 h-52 bg-gold-500/10 rounded-full blur-3xl pointer-events-none"></div>

              <span class="text-xs font-semibold tracking-[0.25em] uppercase text-gold-400">Tentang Kami</span>
              <h2 class="font-serif text-4xl sm:text-5xl font-bold text-white mt-2">
                Ketelitian di Setiap Helai Benang
              </h2>
              <div class="w-14 h-0.5 bg-gold-500 my-6"></div>

              <p class="text-zinc-300 leading-relaxed text-base sm:text-lg mb-6">
                Di <strong class="text-white font-semibold">${brandName}</strong>, kami mewujudkan pakaian yang benar-benar pas dengan karakter dan ukuran tubuh Anda. Mengandalkan ketelitian dan pengalaman bertahun-tahun, kami menghadirkan jahitan custom yang rapi dan nyaman dipakai seharian.
              </p>
              <p class="text-zinc-400 leading-relaxed text-sm sm:text-base mb-8">
                Lebih dari sekadar menjahit kain, kami membantu Anda memilih potongan terbaik—mulai dari kebaya acara spesial, kemeja batik formal, hingga seragam keluarga dan instansi.
              </p>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/10">
                <div class="flex items-start gap-3">
                  <div class="p-2 rounded-lg bg-gold-500/10 text-gold-400 shrink-0">
                    <i data-lucide="ruler" class="w-5 h-5"></i>
                  </div>
                  <div>
                    <h3 class="text-sm font-semibold text-white">Pengukuran Presisi</h3>
                    <p class="text-xs text-zinc-400 mt-0.5">Pola digambar khusus sesuai postur tubuh Anda.</p>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <div class="p-2 rounded-lg bg-gold-500/10 text-gold-400 shrink-0">
                    <i data-lucide="sparkles" class="w-5 h-5"></i>
                  </div>
                  <div>
                    <h3 class="text-sm font-semibold text-white">Finishing Bersih</h3>
                    <p class="text-xs text-zinc-400 mt-0.5">Obras rapi, furing nyaman, dan jahitan kuat.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}