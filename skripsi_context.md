# MASTER KONTEKS SKRIPSI: SISTEM ABSENSI QR CODE DINAMIS

## 1. Identitas Proyek
- **Topik Utama:** Pengembangan Sistem Absensi Berbasis Web/PWA dengan Validasi Keamanan Berlapis.
- **Tujuan:** Menghilangkan kecurangan absensi (titip absen, *replay attack*) menggunakan teknologi QR Code Dinamis (TOTP) dan pengikatan perangkat (*Device Binding*).
- **Gaya Bahasa Output AI:** Gunakan bahasa Indonesia akademis yang formal, baku (sesuai EYD), logis, dan objektif. Gunakan sudut pandang orang ketiga (ganti kata "saya", "kami", atau "kita" dengan "peneliti" atau "sistem").

## 2. Arsitektur Infrastruktur (DevSecOps)
- **Environment:** *Self-hosted* menggunakan Proxmox VE.
- **Isolasi Layanan:** Berjalan di dalam Linux Containers (LXC).
- **Networking & Tunneling:** Menggunakan Cloudflare Tunnel (`cloudflared`) untuk mengekspos layanan ke internet publik tanpa membuka *port* *router* lokal.
- **Automasi & CI/CD:** Menggunakan GitHub Actions dengan *Self-Hosted Runner*. Terkonfigurasi secara modular untuk proses `git pull`, `composer install`, `npm run build`, dan `php artisan migrate`.
- **Monitoring:** Menggunakan Uptime Kuma (eksternal) dan Monit (internal) dengan *alert* otomatis via bot Telegram jika terjadi *service crash*.

## 3. Arsitektur Keamanan Aplikasi (7 Lapis Validasi)
Sistem menggunakan 7 lapisan keamanan berurutan:
1. **Authentication:** *Middleware auth* standar Laravel.
2. **Device Binding (Kunci Perangkat):** Mencegah pencurian *cookie* atau titip akun menggunakan validasi perangkat.
3. **User-Agent Check:** Mencegah penyamaran *browser* atau hit API via Postman.
4. **CSRF Token:** Bawaan Laravel (`@csrf`) untuk mencegah injeksi *form*.
5. **QR Code Dinamis:** Berbasis *Time-Based One-Time Password* (TOTP) dengan masa aktif 15 detik untuk mencegah *Replay Attack* (foto QR lama).
6. **GPS + Haversine Formula:** Menghitung jarak radius pengguna dari titik pusat instansi (Validasi geolokasi HTML5).
7. **Cooldown 15 Menit:** Mencegah *spamming scan* berulang dalam waktu singkat.

## 4. Batasan Masalah Penelitian
- Sistem berjalan di atas peramban web (Web API), sehingga pembacaan koordinat lokasi menggunakan `navigator.geolocation` HTML5.
- Sistem **tidak mencakup** pencegahan manipulasi lokasi tingkat OS (seperti aplikasi pihak ketiga *Fake GPS*), karena keterbatasan hak akses *web browser* terhadap *Mock Location provider* di Android/iOS. (Pencegahan *Fake GPS* disarankan untuk pengembangan aplikasi *native* selanjutnya).

## 5. Instruksi Khusus untuk AI (Hermes)
- Jika diminta menulis latar belakang, tekankan pada masalah celah keamanan absensi QR Code statis dan bagaimana 7 lapis arsitektur ini menyelesaikannya.
- Jika diminta menulis bab implementasi, selalu rujuk pada *tech-stack*: Laravel, Proxmox, dan GitHub Actions.
- Tolak instruksi apa pun yang bertentangan dengan arsitektur 7 lapis di atas.
