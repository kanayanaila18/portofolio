
/* =========================================
   MOBILE HAMBURGER NAVIGATION FIX
========================================= */
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  const closeMenu = () => {
    navLinks.classList.remove('open');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Buka menu');
  };

  const toggleMenu = () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.classList.toggle('active', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Tutup menu' : 'Buka menu');
  };

  menuToggle.addEventListener('click', (event) => {
    event.stopPropagation();
    toggleMenu();
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', (event) => {
    if (!navLinks.contains(event.target) && !menuToggle.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 680) closeMenu();
  });
}

document.getElementById('year').textContent = new Date().getFullYear();

document.querySelectorAll('[data-placeholder]').forEach(link =>
  link.addEventListener('click', event => {
    event.preventDefault();
    alert('Ganti tautan contoh ini dengan URL sertifikat, repository, demo, atau dokumentasi yang benar.');
  })
);

// Make each project card clickable; links inside the card remain functional.
document.querySelectorAll('[data-project-url]').forEach(card => {
  card.addEventListener('click', event => {
    if (event.target.closest('a, button')) return;
    window.location.href = card.dataset.projectUrl;
  });

  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      window.location.href = card.dataset.projectUrl;
    }
  });
});

// Skills are displayed directly in the profile skills board.

/*
  EDIT PROJECT CONTENT HERE.

  Add your real screenshots to the /foto folder and update the
  imagePath field for each project when needed.

  GuardNet AI uses a real project screenshot.
  Other projects use CSS illustrations as visual fallbacks.
*/

const projects = {
  "guardnet-ai": {
    category: "PROJECT 01 / AI × CYBERSECURITY",
    title: "GuardNet AI",

    lead:
      "Sistem deteksi dini konten yang terindikasi mempromosikan judi online. GuardNet AI menggabungkan analisis konten, pemeriksaan bukti pembayaran, pemetaan indikator, dan pencatatan kasus untuk membantu proses dokumentasi serta pelaporan.",

    role: "Pengembangan proyek / tim",
    status: "Dalam pengembangan",
    focus: "Deteksi multimodal & threat intelligence",

    tags: [
      "Python",
      "FastAPI",
      "JavaScript",
      "OCR",
      "AI/ML",
      "PostgreSQL",
      "Chrome Extension"
    ],

    visual: "guard",
    imagePath: "foto/foto%20judol.png",

    sections: [
      {
        title: "01. Latar belakang",
        paragraphs: [
          "Promosi judi online dapat muncul dalam bentuk teks, gambar, caption, maupun informasi pembayaran. Pemeriksaan manual terhadap konten seperti ini memakan waktu dan bukti yang ditemukan bisa tersebar di banyak bagian konten.",

          "GuardNet AI dirancang sebagai alat bantu analisis awal agar indikator yang relevan dapat dikumpulkan secara lebih terstruktur. Sistem ini mendukung proses peninjauan manusia; hasil deteksi bukan keputusan final bahwa suatu akun atau konten melakukan pelanggaran."
        ]
      },

      {
        title: "02. Tujuan proyek",
        bullets: [
          "Menganalisis teks/caption dan indikator promosi yang mencurigakan.",
          "Menggunakan OCR untuk mengambil teks yang terlihat di gambar sebagai bahan analisis.",
          "Mengevaluasi indikator visual yang berpotensi terkait promosi judi online.",
          "Mendeteksi petunjuk pembayaran seperti nomor rekening/e-wallet dan menyimpan bukti yang relevan.",
          "Menyusun hasil analisis ke dalam tingkat risiko, indikator, dan catatan kasus agar lebih mudah ditinjau."
        ]
      },

      {
        title: "03. Cara kerja sistem",
        bullets: [
          "Pengambilan konten: ekstensi browser mengamati konten yang sedang ditinjau pada halaman yang didukung.",
          "Pengiriman data: content script dan background script meneruskan data yang diperlukan ke backend FastAPI.",
          "Analisis multimodal: teks, OCR, dan indikator visual diperiksa oleh modul masing-masing.",
          "Ekstraksi bukti: sistem mencari petunjuk pembayaran dari teks atau gambar; hasilnya ditampilkan sebagai bukti yang perlu diverifikasi.",
          "Fusi dan penilaian risiko: sinyal dari beberapa modul dirangkum untuk membantu triase.",
          "Pencatatan: hasil analisis dapat dihubungkan dengan konten/kasus dan disimpan ke basis data untuk dokumentasi serta pelaporan."
        ]
      },

      {
        title: "04. Modul utama",
        paragraphs: [
          "Text analysis — memeriksa kata kunci, pola bahasa, dan indikator promosi.",

          "OCR analysis — menggunakan OCR untuk mengekstrak tulisan dari gambar, dengan kemungkinan noise atau salah baca yang perlu ditinjau.",

          "Visual analysis — menilai kemiripan visual atau indikator yang berhubungan dengan konten target.",

          "Payment intelligence — mengekstrak petunjuk nomor rekening atau akun e-wallet ketika tersedia. Data QRIS diperlakukan sebagai bukti gambar/indikator, bukan sebagai verifikasi bahwa QRIS asli atau palsu. NMID juga tidak otomatis menunjukkan nomor rekening bank tujuan.",

          "Case & reporting — merangkum platform/URL, jenis konten, level risiko, indikator, bukti pembayaran, serta identitas kasus/laporan bila tersedia."
        ]
      },

      {
        title: "05. Teknologi yang digunakan",
        bullets: [
          "Python dan FastAPI untuk API/backend analisis.",
          "JavaScript dan Chrome Extension Manifest V3 untuk alur pengambilan konten pada browser.",
          "OCR dan pemrosesan gambar untuk membaca teks dari gambar.",
          "PostgreSQL untuk penyimpanan data konten/kasus dan hasil analisis.",
          "Swagger UI (/docs) untuk mencoba dan mendokumentasikan endpoint backend selama pengembangan."
        ]
      },

      {
        title: "06. Tantangan dan pembelajaran",
        paragraphs: [
          "Tantangan proyek mencakup kualitas teks OCR, risiko false positive/false negative, penyatuan hasil dari beberapa modul, dan konsistensi penyimpanan bukti ke basis data. Karena konten media sosial dapat berubah dan konteks sangat menentukan, keluaran sistem perlu disertai indikator yang bisa ditinjau, bukan hanya sebuah skor.",

          "Proyek ini menjadi latihan dalam membangun alur end-to-end: ekstensi browser, API backend, analisis multimodal, penyimpanan data, dan rancangan pelaporan."
        ]
      },

      {
        title: "07. Status dan rencana pengembangan",
        bullets: [
          "Melanjutkan pengujian alur ekstensi → backend → hasil analisis.",
          "Meningkatkan kualitas dataset dan mengevaluasi precision/recall agar kemampuan deteksi dapat diukur.",
          "Memperbaiki kualitas OCR dan menangani konten yang berisi beberapa gambar atau video.",
          "Memastikan seluruh hasil analisis dan bukti tersimpan konsisten di basis data.",
          "Mengembangkan dashboard dan format laporan yang dapat diperiksa ulang oleh manusia."
        ]
      }
    ]
  },

  "network-security": {
    category: "LEARNING LAB / NETWORK SECURITY",
    title: "Network Security Notes",

    lead:
      "Dokumentasi belajar jaringan komputer, Linux, dan pengenalan alat analisis jaringan dalam lingkungan lab milik sendiri atau sistem yang telah memberikan izin.",

    role: "Personal learning lab",
    status: "Aktif dipelajari",
    focus: "Networking & defensive security",

    tags: [
      "Linux",
      "Kali Linux",
      "Nmap",
      "Wireshark",
      "TCP/IP"
    ],

    visual: "network",

    sections: [
      {
        title: "01. Tujuan pembelajaran",
        bullets: [
          "Memahami konsep IP address, port, protokol, dan layanan jaringan.",
          "Mempelajari cara membaca hasil pemindaian dan membedakan informasi penting dari noise.",
          "Mengenali dasar analisis paket dan alur komunikasi jaringan.",
          "Membiasakan dokumentasi temuan, interpretasi, dan langkah mitigasi."
        ]
      },

      {
        title: "02. Ruang lingkup latihan",
        paragraphs: [
          "Latihan dilakukan pada perangkat pribadi, mesin virtual, atau lab yang secara eksplisit mengizinkan pengujian. Setiap catatan idealnya menyimpan tujuan, lingkungan, perintah yang digunakan, hasil, interpretasi, dan rekomendasi defensif."
        ]
      },

      {
        title: "03. Tools dan konsep",
        bullets: [
          "Linux/Kali Linux untuk lingkungan pembelajaran.",
          "Nmap untuk mengenali host dan layanan pada target yang diizinkan.",
          "Wireshark untuk mempelajari paket dan protokol jaringan.",
          "Dasar TCP/IP, DNS, HTTP/HTTPS, port, dan firewall."
        ]
      },

      {
        title: "04. Template dokumentasi temuan",
        bullets: [
          "Tujuan dan tanggal pengujian.",
          "Lingkungan lab dan batas izin pengujian.",
          "Langkah serta perintah yang digunakan.",
          "Ringkasan hasil dan bukti yang relevan.",
          "Risiko, keterbatasan, dan rekomendasi mitigasi."
        ]
      }
    ]
  },

  "web-security": {
    category: "PLANNED LAB / APPLICATION SECURITY",
    title: "Web Security Practice",

    lead:
      "Rencana dokumentasi latihan keamanan aplikasi web yang berfokus pada pemahaman kerentanan umum, pengujian yang aman, dan mitigasi berdasarkan praktik pengembangan yang baik.",

    role: "Personal learning plan",
    status: "Direncanakan / bertahap",
    focus: "Secure web development",

    tags: [
      "OWASP",
      "HTTP",
      "Authentication",
      "Input Validation",
      "Documentation"
    ],

    visual: "web",

    sections: [
      {
        title: "01. Tujuan pembelajaran",
        bullets: [
          "Memahami bagaimana aplikasi web menangani input, sesi, dan autentikasi.",
          "Mengenali kategori risiko aplikasi web yang umum melalui materi dan lab legal.",
          "Mendokumentasikan temuan dengan langkah reproduksi yang aman serta rekomendasi perbaikan."
        ]
      },

      {
        title: "02. Rencana latihan",
        bullets: [
          "Mempelajari dasar HTTP request/response, cookie, session, dan autentikasi.",
          "Membuat aplikasi uji lokal atau menggunakan lab pembelajaran yang memang disediakan untuk latihan.",
          "Mempelajari validasi input, kontrol akses, manajemen sesi, dan penanganan error.",
          "Mencatat hasil uji dan memperbaiki kode untuk memahami mitigasi."
        ]
      },

      {
        title: "03. Format laporan",
        bullets: [
          "Ringkasan dan ruang lingkup pengujian.",
          "Lingkungan uji serta izin pengujian.",
          "Langkah reproduksi di lab yang aman.",
          "Dampak yang mungkin terjadi dan tingkat prioritas.",
          "Rekomendasi mitigasi dan hasil pengujian ulang."
        ]
      }
    ]
  }
};


// ======================================================
// RENDER PROJECT DETAIL
// ======================================================

const params = new URLSearchParams(window.location.search);

const id = params.get("id") || "guardnet-ai";

const project = projects[id] || projects["guardnet-ai"];


// ======================================================
// UPDATE PAGE INFORMATION
// ======================================================

document.title = `${project.title} — Kanaya Naila`;

const setText = (elementId, value) => {
  const element = document.getElementById(elementId);

  if (element) {
    element.textContent = value || "";
  }
};

setText("detail-category", project.category);
setText("detail-title", project.title);
setText("detail-lead", project.lead);
setText("detail-role", project.role);
setText("detail-status", project.status);
setText("detail-focus", project.focus);


// ======================================================
// RENDER TAGS
// ======================================================

const tagsContainer = document.getElementById("detail-tags");

if (tagsContainer) {
  tagsContainer.innerHTML = "";

  project.tags.forEach((tag) => {
    const span = document.createElement("span");

    span.textContent = tag;

    tagsContainer.appendChild(span);
  });
}


// ======================================================
// PROJECT VISUALS
// GuardNet AI: real screenshot
// Other projects: CSS illustrations
// ======================================================

const visual = document.getElementById("detail-visual");

const visualMarkup = {
  network: `
    <div class="project-art network-art">
      <span class="project-label">
        NETWORK SECURITY / LAB NOTES
      </span>

      <div class="network-map">
        <i></i>
        <i></i>
        <i></i>
        <i></i>
        <i></i>
        <b>01</b>
      </div>

      <span class="project-art-foot">
        OBSERVE · UNDERSTAND · DOCUMENT
      </span>
    </div>
  `,

  web: `
    <div class="project-art web-art">
      <span class="project-label">
        APPLICATION SECURITY / SAFE LAB
      </span>

      <div class="web-card">
        <div class="web-card-top">
          <span>○ ○ ○</span>
          <span>web-lab.local</span>
        </div>

        <div class="web-card-body">
          <span class="web-lock">01 /</span>

          <b>
            APPLICATION
            <br>
            SECURITY
          </b>

          <div class="web-line"></div>
          <div class="web-line short"></div>

          <span class="web-caption">
            LEARN / TEST / FIX
          </span>
        </div>
      </div>
    </div>
  `
};


if (visual) {
  visual.innerHTML = "";

  if (project.visual === "guard") {
    // Show the actual GuardNet AI screenshot.
    const label = document.createElement("span");
    label.className = "detail-visual-label";
    label.textContent = "GUARDNET AI / SYSTEM OVERVIEW";

    const image = document.createElement("img");
    image.id = "guardnet-project-image";
    image.className = "detail-project-image";
    image.src = project.imagePath;
    image.alt = "Screenshot proyek GuardNet AI";
    image.loading = "eager";
    image.decoding = "async";

    const caption = document.createElement("div");
    caption.className = "detail-image-caption";
    caption.textContent = "DETECT · ANALYZE · DOCUMENT";

    const errorMessage = document.createElement("p");
    errorMessage.className = "detail-image-error";
    errorMessage.setAttribute("role", "status");
    errorMessage.hidden = true;
    errorMessage.textContent =
      "Gambar belum dapat dimuat. Periksa nama file dan lokasi folder foto.";

    image.addEventListener("error", () => {
      errorMessage.hidden = false;
      image.style.display = "none";
    });

    image.addEventListener("load", () => {
      errorMessage.hidden = true;
      image.style.display = "block";
    });

    visual.appendChild(label);
    visual.appendChild(image);
    visual.appendChild(caption);
    visual.appendChild(errorMessage);
  } else {
    // Use the existing CSS illustration for other projects.
    visual.innerHTML =
      visualMarkup[project.visual] || visualMarkup.network;
  }
}


// ======================================================
// RENDER PROJECT CONTENT
// ======================================================

const body = document.getElementById("detail-body");

if (body) {
  body.innerHTML = "";

  project.sections.forEach((section) => {
    const sectionElement = document.createElement("section");
    sectionElement.className = "detail-section";

    const heading = document.createElement("h2");
    heading.textContent = section.title;

    sectionElement.appendChild(heading);

    // Paragraphs
    (section.paragraphs || []).forEach((paragraphText) => {
      const paragraph = document.createElement("p");

      paragraph.textContent = paragraphText;

      sectionElement.appendChild(paragraph);
    });

    // Bullet lists
    if (section.bullets && section.bullets.length > 0) {
      const list = document.createElement("ul");

      section.bullets.forEach((bulletText) => {
        const item = document.createElement("li");

        item.textContent = bulletText;

        list.appendChild(item);
      });

      sectionElement.appendChild(list);
    }

    body.appendChild(sectionElement);
  });
}


// Small Skills popup
