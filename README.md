# Study Focus and Assignment Tracker

Aplikasi web untuk pelajar: catat tugas sekolah, atur to-do harian per pelajaran,
belajar fokus dengan timer Pomodoro, dan lihat progres belajar.
Dibuat dari desain Figma **"UI/UX DESIGN"** (5 layar).

🔗 **Coba langsung:** https://nathaniastudent-commits.github.io/study-focus-tracker/

## Layar

| Layar | Fungsi |
|---|---|
| **App opening** | Layar pembuka. Ketuk tombol ▶ untuk masuk. |
| **Home Dashboard** | Tabel tugas, deadline, dan status. Ketuk status untuk mengganti `NOT YET → ON PROGRESS → DONE`. Ketuk nama tugas untuk mengubah/menghapus. Tombol **+ ADD ASSIGNMENT** untuk menambah. |
| **To-do (Assignment Tracker)** | Kalender minggu ini (tanggal asli). Angka di kotak = jumlah tugas belum selesai, ✓ = semua selesai. Tombol **+** di tiap pelajaran untuk menambah tugas pada hari yang dipilih. |
| **Focus (Pomodoro Timer)** | Ketuk jam untuk mulai/jeda. **create new timer** = atur menit sendiri, **Preset timers** = 25/30/45/60 menit, **Past timers** = riwayat sesi yang selesai. Timer tetap jalan walau pindah layar. |
| **Progress Tracker** | Semua angka dihitung otomatis dari tugas Home + To-do + sesi fokus. Ketuk nama untuk menggantinya. |

### Cara angka di Progress dihitung
- **Overall progress** = tugas selesai ÷ semua tugas (Home + To-do).
- **Subject progress** = sama, tapi per pelajaran (Math, English, Chemistry, Biology).
- **Task summary** = jumlah tugas *selesai*, *on progress*, dan *belum mulai*.
- **Weekly progress** (Senin–Jumat) = dicentang kalau di hari itu ada tugas selesai atau sesi fokus selesai.
- **This week's goal** = tugas yang diselesaikan minggu ini, target 5.

## Menjalankan di komputer

Butuh [Node.js](https://nodejs.org) versi 18 atau lebih baru.

```bash
npm install
npm run dev
```

Lalu buka alamat yang muncul (biasanya http://localhost:5173).
Untuk mencoba di HP yang satu Wi-Fi: `npm run dev -- --host`, lalu buka alamat "Network" di HP.

Membuat versi siap upload: `npm run build` (hasilnya di folder `dist/`).

## Memperbarui link online (GitHub Pages)

Setelah mengubah kode, jalankan:

```bash
npm run deploy
```

Perintah ini membuat versi terbaru lalu meng-upload-nya ke branch `gh-pages`.
Dalam 1–2 menit, link di atas sudah menampilkan versi baru.

## Struktur kode

```
src/
├── App.jsx            # otak aplikasi: data, pindah layar, timer
├── store.js           # penyimpanan (localStorage), data awal, warna, fungsi tanggal
├── styles.css         # semua tampilan (warna & font dari Figma)
├── components/
│   ├── BottomNav.jsx  # menu bawah Home / To-do / Focus / Progress
│   └── Sheet.jsx      # panel form yang muncul dari bawah
└── screens/
    ├── Splash.jsx     # App opening
    ├── Home.jsx       # Home Dashboard
    ├── Todo.jsx       # Assignment Tracker
    ├── Focus.jsx      # Pomodoro Timer
    └── Progress.jsx   # Progress Tracker
```

## Catatan desain

- **Font** dari Figma: *Irish Grover* (Home), *Andika* (To-do & Focus), *Inter* (menu bawah), dimuat dari Google Fonts.
- **Warna** diambil langsung dari file Figma (misalnya `#CCF1FF`, `#FFF4B4`, `#FBCFCF`, `#8BD2FF`, `#3D8789`).
- Layar **Progress Tracker** di Figma berupa gambar, jadi warna diambil dari pikselnya dan judulnya memakai font Irish Grover agar serasi dengan Home.
- Nama pelajaran tiap layar mengikuti desain: Home (Math, Biology, Chemistry, IT), To-do (English, Chemistry, Biology), Progress (Math, English, Chemistry, Biology).
- Tambahan yang tidak ada di desain (supaya aplikasinya bisa dipakai): tombol *+ ADD ASSIGNMENT*, tombol × untuk menghapus tugas to-do, petunjuk "Tap the clock to start", hari Sabtu di kalender, dan form di panel bawah.
- Data tersimpan di **browser** (localStorage): tidak hilang saat di-refresh, tapi tidak tersinkron antar perangkat.
