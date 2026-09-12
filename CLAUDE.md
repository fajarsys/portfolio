@AGENTS.md

# Blog Writing Guide

Panduan wajib saat menulis blog post di `content/blog/`.

## Struktur Blog Post

1. **Judul spesifik dan menjanjikan hasil** — Bukan "Server Saya" tapi "Dari Laptop Rusak ke Server Production". Judul spesifik bagus untuk SEO dan menarik pembaca.
2. **Hook di paragraf pembuka** — Jangan langsung "Pertama saya install X...". Mulai dengan konteks yang bikin penasaran, ada tensi/konflik di awal.
3. **Konteks/masalah (The Problem)** — Situasi awal singkat, kenapa proyek dimulai, apa yang mau dicapai.
4. **Proses/perjalanan (The Journey)** — **BAGIAN PALING PENTING**. Tulis dalam narasi masalah-solusi:
   - Apa yang dicoba
   - Apa yang gagal, dan kenapa
   - Bagaimana menemukan akar masalahnya
   - Apa solusinya
5. **Kode/command pendukung** — Sisipkan potongan kode, perintah terminal, atau narasi teknis di titik relevan dalam cerita, BUKAN di akhir. Screenshot opsional, bukan keharusan.
6. **Insight/pembelajaran (What I Learned)** — Refleksi: apa yang berubah dari cara pikir, apa yang dilakukan beda jika mengulang.
7. **Penutup dengan call-to-action ringan** — Ajak pembaca ke project terkait atau ceritakan rencana selanjutnya.

## Prinsip Utama: "Show, don't just tell"

- ❌ "Saya mengalami masalah jaringan dan berhasil memperbaikinya."
- ✅ "Ping ke 8.8.8.8 dari dalam LXC selalu gagal dengan 100% packet loss. Saya cek DNS, ternyata itu bukan masalahnya — masalahnya di IP forwarding yang masih mati di Proxmox host."

## Panjang Ideal

800-1500 kata. Cukup detail tanpa bikin pembaca capek.

## Gaya Penulisan

- Narasi personal, jujur, berdasarkan pengalaman riil
- Tidak boleh mengarang atau melebih-lebihkan
- Tunjukkan proses debugging nyata, bukan versi yang "dipoles mulus"
