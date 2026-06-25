# Smart Campus Facility API

## Deskripsi Proyek

Smart Campus Facility API adalah REST API yang dikembangkan untuk membantu pengelolaan fasilitas kampus secara digital. Sistem ini menyediakan layanan untuk mengelola data fasilitas, kategori fasilitas, peminjaman fasilitas, jadwal penggunaan, laporan, serta autentikasi pengguna.

Proyek ini dibuat untuk meningkatkan efisiensi pengelolaan fasilitas kampus yang sebelumnya dilakukan secara manual. Dengan adanya sistem ini, proses peminjaman dan pengelolaan fasilitas menjadi lebih terstruktur, terdokumentasi, dan mudah dipantau.

---

## Tujuan Proyek

Tujuan pengembangan Smart Campus Facility API adalah:

* Mempermudah pengelolaan fasilitas kampus.
* Mempermudah proses peminjaman fasilitas.
* Mengurangi risiko bentrok jadwal penggunaan fasilitas.

---

## Teknologi yang Digunakan

### Node.js

Node.js merupakan runtime environment yang digunakan untuk menjalankan JavaScript di sisi server. Node.js memungkinkan aplikasi backend dibangun menggunakan bahasa JavaScript sehingga pengembangan menjadi lebih efisien.

### Express.js

Express.js adalah framework backend yang digunakan untuk membangun REST API. Framework ini membantu dalam pengelolaan routing, middleware, request, dan response.

### Prisma ORM

Prisma digunakan sebagai Object Relational Mapping (ORM) untuk menghubungkan aplikasi dengan database MySQL.

Fungsi Prisma:

* Mengelola koneksi database.
* Mempermudah proses query data.
* Mengurangi penulisan SQL secara manual.
* Mendukung proses seeding data awal.

### MySQL

MySQL digunakan sebagai database relasional untuk menyimpan seluruh data aplikasi, seperti data pengguna, fasilitas, kategori, booking, jadwal, dan laporan.

### JWT (JSON Web Token)

JWT digunakan sebagai sistem autentikasi untuk mengamankan endpoint tertentu agar hanya dapat diakses oleh pengguna yang memiliki token yang valid.

### Zod

Zod digunakan untuk melakukan validasi data input sebelum data diproses oleh sistem.

### Swagger OpenAPI

Swagger digunakan sebagai dokumentasi API interaktif sehingga seluruh endpoint dapat dilihat dan diuji langsung melalui browser.

### Railway

Railway digunakan sebagai platform deployment backend dan database sehingga aplikasi dapat diakses secara online.

---

## Fitur Utama

### Authentication

Fitur autentikasi pengguna menggunakan JWT.

Endpoint:

* Login
* Register (jika tersedia)

### Category Management

Fitur untuk mengelola kategori fasilitas.

* Menampilkan kategori
* Menambahkan kategori
* Mengubah kategori
* Menghapus kategori

### Facility Management

Fitur untuk mengelola data fasilitas kampus.

* Menampilkan fasilitas
* Menambahkan fasilitas
* Mengubah fasilitas
* Menghapus fasilitas

### Booking Management

Fitur untuk mengelola peminjaman fasilitas.

* Membuat booking
* Melihat booking
* Mengubah booking
* Menghapus booking

### Schedule Management

Fitur untuk mengelola jadwal penggunaan fasilitas.

### Report Management

Fitur untuk melihat dan mengelola laporan penggunaan fasilitas.

---

## Struktur Folder

```text
smart-campus-facility-api
│
├── prisma
│   ├── schema.prisma
│   └── seed.js
│
├── src
│   ├── controllers
│   ├── routes
│   ├── middleware
│   ├── docs
│   ├── app.js
│   └── server.js
│
├── package.json
├── package-lock.json
└── README.md
```

### Penjelasan Struktur Folder

| Folder/File   | Fungsi                                       |
| ------------- | -------------------------------------------- |
| prisma        | Menyimpan konfigurasi database dan data seed |
| schema.prisma | Struktur model database Prisma               |
| seed.js       | Data awal database                           |
| controllers   | Logika bisnis aplikasi                       |
| routes        | Endpoint API                                 |
| middleware    | Middleware autentikasi dan otorisasi         |
| docs          | Dokumentasi Swagger                          |
| app.js        | Konfigurasi aplikasi Express                 |
| server.js     | Menjalankan server                           |
| package.json  | Konfigurasi project dan dependency           |

---

## Environment Variables

Buat file `.env` pada root project.

Contoh:

```env
DATABASE_URL=
JWT_SECRET=
PORT=
```

### Penjelasan Environment Variables

| Variable     | Fungsi                                         |
| ------------ | ---------------------------------------------- |
| DATABASE_URL | URL koneksi database MySQL                     |
| JWT_SECRET   | Secret key untuk membuat dan memverifikasi JWT |
| PORT         | Port yang digunakan server                     |

---

## Local Setup

### 1. Clone Repository

```bash
git clone <repository-url>
```

### 2. Masuk ke Folder Project

```bash
cd smart-campus-facility-api
```

### 3. Install Dependency

```bash
npm install
```

### 4. Buat File .env

Buat file `.env` berdasarkan `.env.example`.

Contoh:

```env
DATABASE_URL=
JWT_SECRET=
PORT=3000
```

### 5. Jalankan Seeder

```bash
npm run seed
```

### 6. Jalankan Server Development

```bash
npm run dev
```

### 7. Jalankan Server Production

```bash
npm start
```

---

## Daftar Dependency

| Package            | Fungsi                               |
| ------------------ | ------------------------------------ |
| express            | Framework backend                    |
| prisma             | ORM database                         |
| @prisma/client     | Client Prisma                        |
| mysql2             | Driver MySQL                         |
| bcrypt             | Hash password                        |
| jsonwebtoken       | JWT Authentication                   |
| cors               | Mengatur akses lintas domain         |
| dotenv             | Membaca file .env                    |
| zod                | Validasi data                        |
| swagger-ui-express | Menampilkan Swagger UI               |
| yamljs             | Membaca file Swagger YAML            |
| nodemon            | Auto restart server saat development |

---

## Dokumentasi API

Swagger Documentation:

https://project-capstone-production-cc49.up.railway.app/api-docs

Dokumentasi Swagger digunakan untuk melihat seluruh endpoint API serta melakukan pengujian langsung melalui browser.

---

## Deployment

Backend API telah di-deploy menggunakan Railway.

### Backend URL

https://project-capstone-production-cc49.up.railway.app

### Swagger URL

https://project-capstone-production-cc49.up.railway.app/api-docs

---

## Dokumentasi Pendukung

Dokumen pendukung yang disertakan dalam pengumpulan:

1. ERD (Entity Relationship Diagram)
2. Postman Collection
3. Desain Skema Database
4. Dokumentasi Swagger

---

## Pengembang

Smart Campus Facility API dikembangkan sebagai proyek backend untuk sistem manajemen fasilitas kampus menggunakan Node.js, Express.js, Prisma ORM, MySQL, JWT Authentication, dan Swagger Documentation.
