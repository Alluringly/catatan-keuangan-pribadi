\# Product Requirements Document (PRD) - Catatan Keuangan Pribadi



\## 1. Tujuan Produk

Aplikasi web berbasis React untuk mencatat pemasukan dan pengeluaran pribadi, memantau ringkasan saldo secara otomatis, dan menyimpan data secara lokal di browser.



\## 2. Pembagian Modul Fitur (Iteratif)

\### Iterasi 1: Form Tambah Transaksi (`fitur/tambah-transaksi`)

\- Input judul/keterangan transaksi, nominal (angka > 0), tipe (`Pemasukan` / `Pengeluaran`), dan kategori.

\- Menyimpan daftar transaksi ke `localStorage` dengan kunci `catatan-keuangan-data`.



\### Iterasi 2: Ringkasan Saldo (`fitur/ringkasan-saldo`)

\- Menampilkan 3 kartu ringkasan: Total Pemasukan, Total Pengeluaran, dan Saldo Akhir.

\- Format mata uang menggunakan Rupiah (`Rp`).



\### Iterasi 3: Filter \& Hapus Transaksi (`fitur/filter-dan-hapus`)

\- Filter transaksi berdasarkan tipe: `Semua`, `Pemasukan`, `Pengeluaran`.

\- Tombol `Hapus` pada setiap item transaksi.



\## 3. Kontrak Struktur Data

\- `id` (number / timestamp)

\- `title` (string)

\- `amount` (number)

\- `type` (`"Pemasukan"` atau `"Pengeluaran"`)

\- `category` (string)

\- `date` (string format `YYYY-MM-DD`)

