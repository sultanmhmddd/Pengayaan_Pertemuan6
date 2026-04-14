8.2 Pertanyaan Refleksi

1. staleTime vs gcTime
staleTime: Durasi data dianggap "masih layak pakai". Selama durasi ini, aplikasi nggak bakal minta data ulang ke internet meski kita pindah-pindah halaman. Cocok diatur lama buat data yang jarang berubah (kayak daftar kategori).

gcTime: Durasi data disimpan di memori cadangan sebelum dihapus permanen. Gunanya biar pas user balik ke halaman sebelumnya, data bisa langsung muncul instan tanpa nunggu loading lagi.

2. Kenapa Harus Debounce?
Intinya: Biar aplikasi nggak "panic" manggil API setiap kali jari kita nekan satu huruf.

Dampaknya: Kalau nggak pakai debounce, kuota API (NewsAPI) bakal cepat habis dalam hitungan detik karena satu kata pencarian bisa memicu puluhan request sampah. Ini juga mencegah akun kita dianggap melakukan serangan spam.

3. React Query vs Apollo Cache
React Query: Pakai sistem "laci" (Query Keys). Simpel banget buat aplikasi yang pakai REST API.

Apollo: Pakai sistem "label ID" (Normalized Cache). Kalau satu data diupdate, semua layar yang nampilin data itu bakal berubah otomatis.

Pilih Apollo kalau: Aplikasi kamu sangat besar, datanya saling nyambung (relasional), dan butuh sinkronisasi data antar layar yang sangat ketat.

4. Refresh Token & Request Queuing
Refresh Token: Cara biar user nggak perlu login ulang pas kunci aksesnya (accessToken) habis. Aplikasi diam-diam minta kunci baru di balik layar.

Request Queuing: Kalau ada banyak permintaan data barengan pas kunci habis, permintaan itu "disuruh antre" dulu.

Gunanya: Biar aplikasi nggak berkali-kali minta kunci baru ke server. Cukup sekali minta, setelah dapat, semua antrean tadi langsung jalan bareng pakai kunci baru tersebut.


Fitur Tugas 8.1 yang Selesai Diimplementasikan
Bookmarks: Menyimpan artikel ke memori HP agar tetap bisa dibaca tanpa koneksi internet.

Search Debounce: Fitur pencarian cerdas dengan jeda 500ms untuk optimasi performa.

Filter Berita: Kemampuan menyaring berita berdasarkan sumber tertentu dan rentang waktu.

Dark Mode: Dukungan tema gelap otomatis yang mengikuti pengaturan sistem perangkat.

Share Artikel: Fitur untuk membagikan tautan berita ke aplikasi lain seperti WhatsApp atau sosial media.

Screenshot Output
Berikut adalah tampilan aplikasi:

1. Halaman Utama (Home)
![Home Screen](./screenshots/home.jpeg)

2. Fitur Pencarian & Filter
![Search Screen](./screenshots/search.jpeg)

3. Berita Tersimpan (Offline Storage)
![Saved Screen](./screenshots/saved.jpeg)