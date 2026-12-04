
/*
  PROJECT DETAIL SCRIPT
  Menampilkan detail proyek berdasarkan URL:
  project-detail.html?id=guardnet-ai
  project-detail.html?id=network-security
  project-detail.html?id=web-security

  Simpan screenshot di folder images dan sesuaikan properti image.
  Jika gambar tidak ditemukan, ilustrasi visual akan ditampilkan sebagai fallback.
*/

const projects = {
  'guardnet-ai': {
    category: 'PROJECT DEEP LEARNING',
    title: 'GuardNet AI',
    image: 'foto/foto judol 3.png',

    lead: 'Sistem deteksi dini konten yang terindikasi mempromosikan judi online. GuardNet AI menggabungkan analisis konten, pemeriksaan bukti pembayaran, pemetaan indikator, dan pencatatan kasus untuk membantu proses dokumentasi serta pelaporan.',

    role: 'Pengembangan proyek / tim',
    status: 'Dalam pengembangan',
    focus: 'Deteksi multimodal & threat intelligence',
    tags: [
      'Python',
      'FastAPI',
      'JavaScript',
      'OCR',
      'AI/ML',
      'PostgreSQL',
      'Chrome Extension'
    ],
    visual: 'guard',

    sections: [
      
      {
        title: '07. Status dan rencana pengembangan',
        bullets: [
          'GuardNet AI adalah proyek pengembangan sistem deteksi dini konten yang terindikasi mempromosikan',
          'judi online dengan pendekatan AI multimodal. Sistem ini menggabungkan analisis teks, OCR, indikator',
          'visual, dan konten mencurigakan secara lebih terstruktur.'
        ]
      }
    ]
  },

  'network-security': {
    category: 'LEARNING LAB / NETWORK SECURITY',
    title: 'Network Security Notes',
    image: 'images/network-security.png',

    lead: 'Dokumentasi belajar jaringan komputer, Linux, dan pengenalan alat analisis jaringan dalam lingkungan lab milik sendiri atau sistem yang telah memberikan izin.',

    role: 'Personal learning lab',
    status: 'Aktif dipelajari',
    focus: 'Networking & defensive security',
    tags: [
      'Linux',
      'Kali Linux',
      'Nmap',
      'Wireshark',
      'TCP/IP'
    ],
    visual: 'network',

    sections: [
      {
        title: '01. Tujuan pembelajaran',
        bullets: [
          'Memahami konsep IP address, port, protokol, dan layanan jaringan.',
          'Mempelajari cara membaca hasil pemindaian dan membedakan informasi penting dari noise.',
          'Mengenali dasar analisis paket dan alur komunikasi jaringan.',
          'Membiasakan dokumentasi temuan, interpretasi, dan langkah mitigasi.'
        ]
      },
      {
        title: '02. Ruang lingkup latihan',
        paragraphs: [
          'Latihan dilakukan pada perangkat pribadi, mesin virtual, atau lab yang secara eksplisit mengizinkan pengujian. Setiap catatan idealnya menyimpan tujuan, lingkungan, perintah yang digunakan, hasil, interpretasi, dan rekomendasi defensif.'
        ]
      },
      {
        title: '03. Tools dan konsep',
        bullets: [
          'Linux/Kali Linux untuk lingkungan pembelajaran.',
          'Nmap untuk mengenali host dan layanan pada target yang diizinkan.',
          'Wireshark untuk mempelajari paket dan protokol jaringan.',
          'Dasar TCP/IP, DNS, HTTP/HTTPS, port, dan firewall.'
        ]
      },
      {
        title: '04. Template dokumentasi temuan',
        bullets: [
          'Tujuan dan tanggal pengujian.',
          'Lingkungan lab dan batas izin pengujian.',
          'Langkah serta perintah yang digunakan.',
          'Ringkasan hasil dan bukti yang relevan.',
          'Risiko, keterbatasan, dan rekomendasi mitigasi.'
        ]
      }
    ]
  },

  'web-security': {
    category: 'PLANNED LAB / APPLICATION SECURITY',
    title: 'Web Security Practice',
    image: 'images/web-security.png',

    lead: 'Rencana dokumentasi latihan keamanan aplikasi web yang berfokus pada pemahaman kerentanan umum, pengujian yang aman, dan mitigasi berdasarkan praktik pengembangan yang baik.',

    role: 'Personal learning plan',
    status: 'Direncanakan / bertahap',
    focus: 'Secure web development',
    tags: [
      'OWASP',
      'HTTP',
      'Authentication',
      'Input Validation',
      'Documentation'
    ],
    visual: 'web',

    sections: [
      {
        title: '01. Tujuan pembelajaran',
        bullets: [
          'Memahami bagaimana aplikasi web menangani input, sesi, dan autentikasi.',
          'Mengenali kategori risiko aplikasi web yang umum melalui materi dan lab legal.',
          'Mendokumentasikan temuan dengan langkah reproduksi yang aman serta rekomendasi perbaikan.'
        ]
      },
      {
        title: '02. Rencana latihan',
        bullets: [
          'Mempelajari dasar HTTP request/response, cookie, session, dan autentikasi.',
          'Membuat aplikasi uji lokal atau menggunakan lab pembelajaran yang memang disediakan untuk latihan.',
          'Mempelajari validasi input, kontrol akses, manajemen sesi, dan penanganan error.',
          'Mencatat hasil uji dan memperbaiki kode untuk memahami mitigasi.'
        ]
      },
      {
        title: '03. Format laporan',
        bullets: [
          'Ringkasan dan ruang lingkup pengujian.',
          'Lingkungan uji serta izin pengujian.',
          'Langkah reproduksi di lab yang aman.',
          'Dampak yang mungkin terjadi dan tingkat prioritas.',
          'Rekomendasi mitigasi dan hasil pengujian ulang.'
        ]
      }
    ]
  }
};

/* =========================================
   1. PILIH PROYEK BERDASARKAN URL
========================================= */

const params = new URLSearchParams(window.location.search);
const id = params.get('id') || 'guardnet-ai';
const project = projects[id] || projects['guardnet-ai'];

document.title = `${project.title} — Kanaya Naila`;

/* =========================================
   2. AMBIL ELEMEN HTML
========================================= */

const getElement = (id) => document.getElementById(id);

const categoryEl = getElement('detail-category');
const titleEl = getElement('detail-title');
const leadEl = getElement('detail-lead');
const roleEl = getElement('detail-role');
const statusEl = getElement('detail-status');
const focusEl = getElement('detail-focus');
const tagsEl = getElement('detail-tags');
const visualEl = getElement('detail-visual');
const bodyEl = getElement('detail-body');

/* =========================================
   3. TAMPILKAN INFORMASI PROYEK
========================================= */

if (categoryEl) categoryEl.textContent = project.category;
if (titleEl) titleEl.textContent = project.title;
if (leadEl) leadEl.textContent = project.lead;
if (roleEl) roleEl.textContent = project.role;
if (statusEl) statusEl.textContent = project.status;
if (focusEl) focusEl.textContent = project.focus;

/* =========================================
   4. TAMPILKAN TAG
========================================= */

if (tagsEl) {
  tagsEl.replaceChildren();

  project.tags.forEach((tag) => {
    const span = document.createElement('span');
    span.textContent = tag;
    tagsEl.appendChild(span);
  });
}

/* =========================================
   5. VISUAL FALLBACK
   Ditampilkan jika screenshot belum tersedia
========================================= */

const visualMarkup = {
  guard: `
    <div class="project-art guard-art">
      <span class="project-label">GUARDNET AI / SYSTEM OVERVIEW</span>
      <div class="guard-symbol">
        <div class="guard-inner">G<span>.</span></div>
      </div>
      <div class="guard-lines"></div>
      <span class="project-art-foot">DETECT · ANALYZE · DOCUMENT</span>
    </div>
  `,

  network: `
    <div class="project-art network-art">
      <span class="project-label">NETWORK SECURITY / LAB NOTES</span>
      <div class="network-map">
        <i></i><i></i><i></i><i></i><i></i>
        <b>01</b>
      </div>
      <span class="project-art-foot">OBSERVE · UNDERSTAND · DOCUMENT</span>
    </div>
  `,

  web: `
    <div class="project-art web-art">
      <span class="project-label">APPLICATION SECURITY / SAFE LAB</span>
      <div class="web-card">
        <div class="web-card-top">
          <span>○ ○ ○</span>
          <span>web-lab.local</span>
        </div>
        <div class="web-card-body">
          <span class="web-lock">01 /</span>
          <b>APPLICATION<br>SECURITY</b>
          <div class="web-line"></div>
          <div class="web-line short"></div>
          <span class="web-caption">LEARN / TEST / FIX</span>
        </div>
      </div>
    </div>
  `
};

/* =========================================
   6. TAMPILKAN FOTO PROYEK
   Jika foto gagal dimuat, gunakan fallback
========================================= */

function renderProjectVisual() {
  if (!visualEl) return;

  const fallback = visualMarkup[project.visual] || visualMarkup.guard;

  // Bersihkan visual sebelumnya.
  visualEl.replaceChildren();

  // Gunakan ilustrasi jika belum ada alamat gambar.
  if (!project.image) {
    visualEl.innerHTML = fallback;
    return;
  }

  const img = document.createElement('img');

  img.className = 'detail-project-image';
  img.alt = `Screenshot ${project.title}`;
  img.src = project.image;
  img.loading = 'eager';
  img.decoding = 'async';

  // Gunakan fallback jika file gambar tidak ditemukan.
  img.addEventListener('error', () => {
    visualEl.innerHTML = fallback;
  }, { once: true });

  visualEl.appendChild(img);
}

renderProjectVisual();

/* =========================================
   7. TAMPILKAN DETAIL DAN PENJELASAN PROYEK
========================================= */

if (bodyEl) {
  bodyEl.replaceChildren();

  project.sections.forEach((section) => {
    const sectionEl = document.createElement('section');
    sectionEl.className = 'detail-section';

    const heading = document.createElement('h2');
    heading.textContent = section.title;
    sectionEl.appendChild(heading);

    // Paragraf penjelasan.
    (section.paragraphs || []).forEach((paragraphText) => {
      const paragraph = document.createElement('p');
      paragraph.textContent = paragraphText;
      sectionEl.appendChild(paragraph);
    });

    // Daftar poin.
    if (section.bullets && section.bullets.length > 0) {
      const list = document.createElement('ul');

      section.bullets.forEach((bulletText) => {
        const item = document.createElement('li');
        item.textContent = bulletText;
        list.appendChild(item);
      });

      sectionEl.appendChild(list);
    }

    bodyEl.appendChild(sectionEl);
  });
}
