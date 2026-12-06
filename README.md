## Informasi Mahasiswa & Proyek

- **Nama Lengkap:** Thoriq Abdurrohman Taqy
- **NIM:** 103022430006
- **Kelas:** SE-48-04
- **Program Studi:** S1 Rekayasa Perangkat Lunak (Software Engineering)
- **Mata Kuliah:** Perancangan dan Pemrograman Web (CCK3DAB3)
- **Nama Aplikasi:** **Bengkelin** (Sistem Manajemen Servis Motor Konvensional & Motor Listrik)

---

# Bengkelin Fullstack (Pekan 12: Testing + Optimisasi Performa)

Proyek ini adalah pengembangan lanjutan aplikasi **Bengkelin** (React + Vite Frontend & NestJS + PostgreSQL + Prisma ORM Backend) dengan fokus pada **Unit Testing menggunakan Vitest** dan **Optimisasi Performa Frontend** berdasarkan audit Lighthouse.

---

## Ringkasan Pekerjaan Pekan 12

1. **Ekstraksi & Kontrak Fungsi Murni (`frontend/src/utils/servisUtils.js`)**
   - `formatRupiah(nilai)`, memformat angka ke mata uang IDR secara aman (fallback ke `Rp 0` untuk input tidak valid).
   - `validasiFormServis(data)`, memvalidasi field wajib, biaya non-negatif, dan menormalkan spasi serta plat nomor kapital.
   - `filterDaftarServis(daftarServis, filterAktif, kataKunci)`, memfilter daftar servis berdasarkan kategori dan kata kunci tanpa memutasi data asli.
2. **Unit Testing dengan Vitest (`frontend/src/utils/servisUtils.test.js`)**
   - Total **12 test case** (4 per fungsi) dengan pola **Arrange-Act-Assert**, mencakup *happy path*, *edge case*, dan input tidak valid.
   - Seluruh **12 test lulus** (`npm test`).
3. **Optimisasi Performa Frontend**
   - **Code Splitting (`React.lazy` + `Suspense`)** pada komponen dashboard di `App.jsx` untuk mengurangi ukuran bundle awal (`244.93 kB` -> `235.71 kB`).
   - **Memoization (`useMemo` + `React.memo`)** pada `RingkasanStatistik.jsx`, `DaftarServis.jsx`, `KartuServis.jsx`, dan `KartuMotor.jsx`.
   - **Debouncing (300 ms)** pada input pencarian jadwal servis di `DaftarServis.jsx`.
   - **Paginasi "Muat Lebih Banyak"** di `DaftarServis.jsx` dan `ReferensiMotor.jsx`.

---

## Cara Menjalankan Proyek & Testing

### 1. Menjalankan Unit Test Frontend (Vitest)

```bash
cd frontend
npm install
npm test
```

### 2. Menjalankan Frontend React

```bash
cd frontend
npm run dev                   # Berjalan di http://localhost:5173
```

### 3. Menjalankan Backend NestJS + PostgreSQL (Opsional / Mode Fullstack)

```bash
cd backend
npm install --legacy-peer-deps
cp .env.example .env          # Sesuaikan DATABASE_URL & JWT_SECRET
npx prisma migrate dev --name add_user_auth
npm run start:dev             # Backend berjalan di http://localhost:3001
```

---

## Dokumentasi & Screenshot

Laporan lengkap (kontrak fungsi, hasil unit test, perbandingan Lighthouse Before vs After, dan penjelasan optimisasi) tersedia di [docs/PENJELASAN_TUGAS_12.md](docs/PENJELASAN_TUGAS_12.md).

### Screenshot Tahapan (`docs/screenshots/`)

| Tahapan                   | Screenshot                                                      |
| ------------------------- | --------------------------------------------------------------- |
| Hasil Unit Test Vitest (12/12 Passed) | ![Vitest](docs/screenshots/01_vitest_unit_test.jpg) |
| Audit Lighthouse (Before) | ![Lighthouse Before](docs/screenshots/02_lighthouse_before.png) |
| Audit Lighthouse (After)  | ![Lighthouse After](docs/screenshots/03_lighthouse_after.png)   |
| Tampilan Desktop          | ![Desktop](docs/screenshots/04_desktop_bengkelin_week12.png)    |
| Tampilan Mobile           | ![Mobile](docs/screenshots/05_mobile_bengkelin_week12.png)      |
