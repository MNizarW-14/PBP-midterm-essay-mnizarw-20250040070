# Midterm Project: Student Data REST API

REST API sederhana menggunakan Node.js dan Express 5 dengan penyimpanan data berbasis array di memori (tanpa database).

## Identitas Mahasiswa
Nama: Muhammad Nizar Wirapradana
NIM: 20250040070
Tema: Student Data (`/students`)

## Cara Menjalankan Proyek
1. Instal dependensi:
   npm install
(Pastikan Express 5 terinstal dan nodeman di foldernya)

2. npm run dev

3. Server berjalan di http://localhost:3000

## Daftar Route
(bisa menggunakan thunder client)

1. GET / — Pesan sambutan berisi nama dan tema (200)

2. GET /students — Menampilkan seluruh data mahasiswa (200)

3. GET /students/:id — Menampilkan satu mahasiswa berdasarkan id (200, atau 404 jika tidak ada)

4. POST /students — Menambah data mahasiswa baru dengan id otomatis (201, atau 400 jika field wajib kurang/kosong)

5. PUT /students/:id — Memperbarui data mahasiswa berdasarkan id (200, atau 404 jika tidak ada)

6. DELETE /students/:id — Menghapus data mahasiswa berdasarkan id dengan header token autentikasi (200, 401 tanpa token valid, 404 jika ID tidak ada)

7. GET /students/major{/:name} — Filter berdasarkan jurusan; tanpa {/:name} menampilkan semua data (200)

8. GET /files/*path — Mengembalikan segmen path wildcard sebagai array (200)

9. GET ke URL tidak dikenal — Ditangani oleh 404 handler (404)
