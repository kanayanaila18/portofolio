# Kanaya Portfolio — Full Project

## Cara menjalankan
1. Extract ZIP.
2. Buka folder `kanaya-naila-portfolio` di VS Code.
3. Jalankan `index.html` dengan Live Server.

## Menambahkan sertifikat (manual melalui HTML)
Tidak ada fitur Add Certificate, tombol plus, form upload, atau database.

1. Simpan gambar sertifikat di folder `assets/certificates/`.
2. Buka `certificates.html`.
3. Cari komentar `COPY CARD ABOVE, THEN EDIT DETAILS TO ADD MORE CERTIFICATES`.
4. Salin satu blok `<article class="certificate-card certificate-item">...</article>`.
5. Tempel di dalam `<div id="certificateGrid">`.
6. Ubah `data-category`, `data-title`, `href`, `src`, `alt`, judul, penerbit, dan nama kategori.

Kategori yang tersedia hanya:
- `Cybersecurity`
- `Machine Learning`
- `All Certificates` (filter seluruh sertifikat)

### Contoh penambahan card
```html
<article class="certificate-card certificate-item"
         data-category="Cybersecurity"
         data-title="Nama Sertifikat">
  <a class="certificate-thumb"
     href="assets/certificates/cybersecurity/nama-sertifikat.png"
     target="_blank" rel="noopener">
    <img src="assets/certificates/cybersecurity/nama-sertifikat.png"
         alt="Nama Sertifikat" loading="lazy">
  </a>
  <div class="certificate-meta">
    <h3>Nama Sertifikat</h3>
    <p>Nama Penerbit</p>
    <div class="meta-bottom">
      <span class="pill">Cybersecurity</span>
      <span class="mini-arrow">↗</span>
    </div>
  </div>
</article>
```

Untuk Machine Learning, ganti kedua nilai kategori menjadi `Machine Learning`.

## File penting
- `index.html`: halaman utama
- `style.css`: styling halaman utama
- `script.js`: interaksi halaman utama
- `certificates.html`: seluruh kartu sertifikat ditulis manual di sini
- `certificates.css`: styling halaman sertifikat
- `certificates.js`: hanya filter, search, sort, dan pagination; tidak menyimpan data sertifikat
- `projects.html`: halaman khusus daftar proyek
- Skills: ditampilkan melalui popup kecil dari kartu Skills di halaman utama
- `project-detail.html` dan `project-detail.js`: detail proyek
- `assets/certificates/`: tempat gambar sertifikat
- `foto/`: tempat foto profil dan gambar proyek

Catatan: contoh nama gambar di HTML adalah placeholder. Ganti dengan nama file gambar milikmu yang benar.


## Popup detail sertifikat
Setiap kartu sertifikat pada bagian Featured dan All Certificates dapat ditekan untuk membuka popup detail. Isi judul, kategori, penerbit, deskripsi, dan lokasi gambar melalui atribut `data-title`, `data-display-category`, `data-issuer`, `data-description`, dan `data-image` pada elemen `.certificate-detail-trigger`.

### Lokasi gambar untuk dua contoh sertifikat
Simpan kedua gambar berikut di folder `foto` pada root project (sejajar dengan `certificates.html`):
- `IBM COURSERA KRIPTOGRAFI.png`
- `IBM PROFESIONAL MECHINE LEARNING.png`

Nama file harus sama persis dengan yang ditulis di HTML. Folder ZIP ini belum menyertakan gambar sertifikat asli karena gambar tersebut belum diunggah ke percakapan.


## Update Certificates
- Kategori halaman sertifikat: All Certificates, Networking, Machine Learning, dan Other.
- Kartu Kriptografi menggunakan kategori Networking.
- Kategori Other sudah tersedia; template kartu Other ada sebagai komentar di `certificates.html`. Salin template tersebut dan isi nama, deskripsi, penerbit, serta path gambar yang benar.
- Foto sertifikat tampil mengikuti rasio asli gambar, dengan bingkai tipis dan tanpa dipotong.
- Letakkan gambar sertifikat pada folder `foto/` sesuai nama file yang dipanggil di HTML.
- Gambar sertifikat asli tidak disertakan karena tidak ada di ZIP sumber yang dikirim.


**Kategori Other:** sudah disediakan satu kartu contoh dengan gambar placeholder di `foto/other-certificate-placeholder.svg`. Ganti file gambar dan data kartu di `certificates.html` dengan sertifikat Other milikmu. Struktur kartu, filter, dan popup sama seperti Machine Learning.


### Sertifikat BTNG
Kartu Sertifikat Pelatihan BTNG sudah ditambahkan pada kategori Other. Letakkan file gambar bernama `SERTIFIKAT PELATIHAN BTNG.jpeg` di folder `foto/` agar gambarnya tampil.


### Featured Certificates update
- Sertifikat Pelatihan BTNG juga ditampilkan pada bagian Featured Certificates dengan kategori Other.
- Gunakan file gambar `foto/SERTIFIKAT PELATIHAN BTNG.jpeg` agar foto tampil di bagian Featured dan All Certificates.

## Navigasi dan tampilan mobile
- Menu Proyek pada navigasi membuka `projects.html` sebagai halaman tersendiri.
- Kartu Skills pada halaman utama membuka popup ringkas; tidak ada halaman Skills terpisah.
- Pada layar HP, foto profil dan kartu proyek memakai komposisi satu kolom dengan ukuran yang menyesuaikan layar.


Skills ditampilkan sebagai satu kartu ringkas pada bagian Profile. Klik kartu Skills untuk membuka popup kecil berisi Programming (C++), Web Development, UI/UX Design, dan Soft Skills (Public Speaking, Leadership).


Skills ditampilkan langsung pada bagian Profile dalam satu panel, tanpa tombol, popup, atau halaman terpisah.


## Pembaruan halaman utama
- Bagian Profile menampilkan About di kolom kiri dan Contact di kolom kanan pada layar laptop.
- Kartu Skills ringkas berada di bawah deskripsi About.
- Pada layar HP, About, Skills, dan Contact tersusun vertikal.
- Preview sertifikat di halaman utama dihapus; sertifikat dibuka melalui menu navigasi **Sertifikasi**.
