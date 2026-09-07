# Wedding Invitation — Kinan & Faiz

Arsip undangan pernikahan digital Kinan & Faiz. Situs tetap dapat dibuka dan dipersonalisasi berdasarkan link tamu tanpa database yang aktif.

Live site: [wedding-invitations-lovat.vercel.app](https://wedding-invitations-lovat.vercel.app/)

## Mode Arsip

Acara telah berlangsung pada 16 Agustus 2026. Aplikasi ini memakai snapshot lokal read-only dari backup database tanggal 7 September 2026, sehingga tidak bergantung pada project Supabase yang dipause.

- Link `?to=guest-slug` tetap menampilkan nama tamu yang sesuai.
- Status RSVP yang tersimpan dan wishes publik tetap dapat dibaca.
- RSVP serta pengiriman wishes telah ditutup, sehingga tidak ada data baru yang dikirim atau hilang.
- Countdown dan tombol kalender diganti menjadi penanda bahwa acara telah berlangsung.
- Detail wedding gift tidak tersedia lagi pada arsip. Tidak ada nomor rekening atau endpoint rekening di repository maupun aplikasi.

Snapshot disimpan terkompresi di `lib/archive-invitation-data.ts`. Data tersebut hanya memuat identitas undangan yang diperlukan UI, penanda RSVP, dan wishes visible; metadata internal, catatan daftar, jumlah RSVP, serta data rekening tidak ikut disimpan.

## Fitur

- Sapaan tamu berdasarkan slug URL, misalnya `?to=rina-fajar`.
- Splash screen dan invitation story dengan transisi ringan serta dukungan reduced motion.
- Detail resepsi 09.30–11.30 WIB di Pala Ballroom, Surabaya Suites Hotel.
- Status RSVP arsip untuk link yang sudah pernah mengonfirmasi kehadiran.
- Wishes & Prayers publik dari arsip acara.
- Galeri preview dan galeri lengkap dengan foto lokal yang dioptimalkan.
- Tombol musik global di pojok kiri atas; audio baru dimuat setelah diputar.
- Layout responsif untuk ponsel dan tablet, dengan preview desktop mulai 1024 px.

## Tech Stack

- [Next.js 16](https://nextjs.org/) dengan App Router
- [React 19](https://react.dev/)
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Vercel

## Menjalankan Project

Persyaratan:

- Node.js 20 atau versi LTS yang lebih baru
- npm

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000). Untuk memeriksa personalisasi, gunakan slug yang tersedia di arsip:

```text
http://localhost:3000/?to=guest-slug
```

Slug hanya menerima huruf kecil, angka, dan tanda hubung. Musik opsional dapat diganti melalui `.env.local`:

```dotenv
# Default: /music/wedding-song.mp3
NEXT_PUBLIC_WEDDING_MUSIC_SRC=
```

Tidak ada konfigurasi Supabase atau environment variable rekening yang diperlukan.

## Endpoint Lokal

| Endpoint | Fungsi |
| --- | --- |
| `/api/invitation/guest?to=guest-slug` | Mengembalikan satu identitas undangan beserta status RSVP arsip. |
| `/api/invitation/wishes?limit=50` | Mengembalikan wishes publik dari snapshot, maksimal 100 item. |

Endpoint tamu tidak memberikan daftar lengkap undangan. Respons guest tidak di-cache; wishes publik di-cache lima menit.

## Struktur Project

```text
app/
├── api/invitation/             # Endpoint read-only data arsip
├── fonts/                      # Font lokal
├── layout.tsx
└── page.tsx
components/
├── invitation/                 # Seluruh section dan interaksi invitation story
├── layout/                     # Desktop preview
├── main-screen/                # Halaman pembuka invitation story
└── splash-screen/              # Cover awal undangan
lib/
├── archive-invitation-data.ts  # Snapshot lokal terkompresi
├── local-invitation-repository.ts # Lookup server-side snapshot
├── invitation-api.ts           # Client API untuk endpoint lokal
├── invitation-story.ts         # Konfigurasi acara, aset, dan state story
└── invitation.ts               # Resolusi slug dan sapaan tamu
public/
├── images/                     # Aset visual lokal
└── music/                      # Audio undangan
tests/                          # Unit dan source-contract tests
```

## Scripts

| Perintah | Kegunaan |
| --- | --- |
| `npm run dev` | Menjalankan development server. |
| `npm run build` | Membuat production build. |
| `npm run start` | Menjalankan production server dari hasil build. |
| `npm run lint` | Menjalankan ESLint. |
| `npm test` | Menjalankan test suite berbasis Node.js. |

## Validasi Sebelum Deployment

```bash
npm test
npm run lint
npx tsc --noEmit --incremental false
npm run build
git diff --check
```
