import HeroImage from "/assets/hero-img.webp";

const Image = {
  HeroImage,
};

export default Image;

import Tools1 from "/assets/tools/vscode.png";
import Tools2 from "/assets/tools/reactjs.png";
import Tools3 from "/assets/tools/nextjs.png";
import Tools4 from "/assets/tools/tailwind.png";
import Tools5 from "/assets/tools/js.png";
import Tools6 from "/assets/tools/nodejs.png";
import Tools7 from "/assets/tools/github.png";
import Tools8 from "/assets/tools/canva.png";
import Tools9 from "/assets/tools/figma.png";
import Tools10 from "/assets/tools/html.png";
import Tools11 from "/assets/tools/css.png";
import Tools12 from "/assets/tools/flutter.png";
import Tools13 from "/assets/tools/laravel.png";
import Tools14 from "/assets/tools/pyton.png";
import Tools15 from "/assets/tools/php.png";
import Tools16 from "/assets/tools/mysql.png";
import Tools17 from "/assets/tools/postgresql.png";
import Tools18 from "/assets/tools/prisma.png";

export const listTools = [
  {
    id: 1,
    gambar: Tools1,
    nama: "Visual Studio Code",
    ket: "Code Editor",
    dad: "100",
  },
  {
    id: 2,
    gambar: Tools2,
    nama: "React JS",
    ket: "Framework",
    dad: "200",
  },
  {
    id: 3,
    gambar: Tools3,
    nama: "Next JS",
    ket: "Framework",
    dad: "300",
  },
  {
    id: 4,
    gambar: Tools4,
    nama: "Tailwind CSS",
    ket: "Framework",
    dad: "400",
  },
  {
    id: 5,
    gambar: Tools5,
    nama: "Javascript",
    ket: "Language",
    dad: "500",
  },
  {
    id: 6,
    gambar: Tools6,
    nama: "Node JS",
    ket: "Javascript Runtime",
    dad: "600",
  },
  {
    id: 7,
    gambar: Tools7,
    nama: "Github",
    ket: "Repository",
    dad: "700",
  },
  {
    id: 8,
    gambar: Tools8,
    nama: "Canva",
    ket: "Design App",
    dad: "800",
  },
  {
    id: 9,
    gambar: Tools9,
    nama: "Figma",
    ket: "Design App",
    dad: "900",
  },
  {
    id: 10,
    gambar: Tools10,
    nama: "HTML",
    ket: "Markup Language",
    dad: "1000",
  },
  {
    id: 11,
    gambar: Tools11,
    nama: "CSS",
    ket: "Style Sheet",
    dad: "1100",
  },
  {
    id: 12,
    gambar: Tools12,
    nama: "Flutter",
    ket: "Framework",
    dad: "1200",
  },
  {
    id: 13,
    gambar: Tools13,
    nama: "Laravel",
    ket: "Framework",
    dad: "1300",
  },
  {
    id: 14,
    gambar: Tools14,
    nama: "Python",
    ket: "Language",
    dad: "1400",
  },
  {
    id: 15,
    gambar: Tools15,
    nama: "PHP",
    ket: "Language",
    dad: "1500",
  },
  {
    id: 16,
    gambar: Tools16,
    nama: "MySQL",
    ket: "Database",
    dad: "1600",
  },
  {
    id: 17,
    gambar: Tools17,
    nama: "postgresql",
    ket: "Database",
    dad: "1700",
  },
  {
    id: 18,
    gambar: Tools18,
    nama: "Prisma",
    ket: "ORM",
    dad: "1800",
  },
];

import Proyek1 from "/assets/proyek/proyek1.webp";
import Proyek2 from "/assets/proyek/proyek2.webp";
import Proyek3 from "/assets/proyek/proyek3.webp";
import Proyek4 from "/assets/proyek/proyek4.webp";
import Proyek5 from "/assets/proyek/proyek5.webp";
import Proyek6 from "/assets/proyek/proyek6.webp";
import Proyek7 from "/assets/proyek/proyek7.webp";

export const listProyek = [
  {
    id: 1,
    gambar: Proyek1,
    nama: "Website Quiz",
    kategori: "web",
    desk: "Sistem kuis interaktif berbasis web dengan tampilan sederhana dan mudah digunakan.",
    ket: "website sederhana kuis pembelajaran interaktif yang digunakan untuk ice-breaking saat saya mengajar untuk saudara saya",
    tools: ["HTML", "CSS", "Javascript"],
    dad: "200",
  },
  {
    id: 2,
    gambar: Proyek2,
    nama: "Warung Kenna App",
    kategori: "mobile",
    desk: "Aplikasi kasir sederhana untuk membantu pencatatan transaksi di Warung Kenna.",
    ket: "aplikasi kasir untuk kegiatan transaksi jual beli yang terhubung dengan printer thermal untuk struknya dan juga menggunakan Firebase untuk auth serta menggunakan SQLite untuk databasenya",
    tools: ["Flutter", "Firebase"],
    dad: "300",
  },
  {
    id: 3,
    gambar: Proyek3,
    nama: "Chatbot Penyakit Jantung",
    kategori: "ai",
    desk: "Chatbot edukasi kesehatan jantung berbasis AI dengan Flask dan Python.",
    ket: "menggunakan model LLM yang di mana mengambil vektor dari Pinecone yang dihubungkan melalui Hugging Face dan menggunakan data dari PDF yang diekstrak menjadi embedding",
    tools: ["Python", "Flask"],
    dad: "400",
  },
  {
    id: 4,
    gambar: Proyek4,
    nama: "Aplikasi Dan Website Yudha Klinik",
    kategori: "web-mobile",
    desk: "Sistem klinik terintegrasi berupa aplikasi mobile dan website untuk kebutuhan layanan pasien.",
    ket: "aplikasi dan website dari Yudha Klinik yang dihubungkan dengan IP dari website ke aplikasi yang di mana website berperan menjadi backend dan aplikasi berperan menjadi frontend yang di mana digunakan oleh suster atau dokter yang bertugas. website bisa diakses dengan web https://YudhaKlinik.my.id",
    tools: ["Flutter", "Laravel", "TablePlus"],
    dad: "500",
  },
  {
    id: 5,
    gambar: Proyek5,
    nama: "Website Yun's Collection",
    kategori: "web",
    desk: "Website katalog produk untuk menampilkan koleksi fashion dari Yun's Collection.",
    ket: "website katalog jualan fashion dari ibu saya yang dijual secara online dan juga offline",
    tools: ["HTML", "CSS", "Javascript"],
    dad: "600",
  },
  {
    id: 6,
    gambar: Proyek6,
    nama: "Website Portofolio",
    kategori: "web",
    desk: "Website portofolio pribadi untuk menampilkan proyek, skill, dan informasi diri.",
    ket: "website yang di mana menjelaskan tentang portofolio yang sudah dikerjakan oleh saya dan juga tools atau bahasa pemrograman yang saya gunakan",
    tools: ["React JS", "TailwindCSS"],
    dad: "700",
  },
  {
    id: 7,
    gambar: Proyek7,
    nama: "Website Job Application Tracker Pribadi",
    kategori: "web",
    desk: "Platform berbasis web untuk membantu pengguna mengelola, memantau, dan menganalisis seluruh proses lamaran kerja secara terstruktur.",
    ket: "Website yang digunakan untuk mencatat informasi perusahaan dan posisi yang dilamar, memantau status setiap lamaran, mengelola jadwal interview, serta melihat statistik dan perkembangan proses rekrutmen melalui dashboard.",
    tools: ["Next JS", "TypeScript", "TailwindCSS", "PostgreSQL", "Prisma"],
    dad: "800",
  },
];

import Exp1 from "/assets/experience/kcic.png";
import Exp2 from "/assets/experience/lepkom.png";

export const listExperience = [
  {
    id: 1,
    gambar: Exp1,
    posisi: "Assist HPIT in Internal Development",
    tempat: "PT Kereta Cepat Indonesia China | Internship",
    tahun: "2025 - 2026",
    points: [
      "Merancang dan mengembangkan UI/UX aplikasi internal agar lebih modern, intuitif, dan ramah pengguna menggunakan <strong>React</strong>, <strong>Next.js</strong>, <strong>Vue</strong>, dan <strong>Nuxt</strong>.",
      "Merancang UI/UX aplikasi internal agar lebih modern, intuitif, dan ramah pengguna menggunakan <strong>Figma</strong>.",
      "Mengembangkan aplikasi mobile untuk mendukung kebutuhan operasional internal menggunakan <strong>Flutter</strong>.",
      "Mengintegrasikan API dan mengelola logika aplikasi untuk mendukung kebutuhan back-end sistem menggunakan <strong>Node.js</strong>, <strong>Bun</strong>, dan <strong>Elysia</strong>.",
      "Melakukan testing, bug fixing, dan maintenance serta berkolaborasi lintas tim untuk memastikan aplikasi berjalan dengan baik."
    ],
    tools: ["Next JS", "PostgreSQL", "Figma", "Elysia JS", "Flutter", "Bun"]
  },
  {
    id: 2,
    gambar: Exp2,
    posisi: "Laboratory Assistant",
    tempat:
      "Lembaga Pengembangan Komputerisasi Universitas Gunadarma | Internship",
    tahun: "2024 - 2025",
    points: [
      "Membimbing mahasiswa selama sesi praktikum dalam pemecahan masalah algoritma dan coding.",
      "Melakukan pemeliharaan rutin, konfigurasi jaringan, serta troubleshooting sistem laboratorium.",
      "Berperan sebagai asisten pengajar dan host dalam sesi kelas, seminar, dan pelatihan teknologi."
    ],
    tools: ["MS Office", "Hardware", "Troubleshooting"]
  },
];

export const listVideo = [
  {
    id: 1,
    title: "WHOOSHER PASS",
    video: "/video/WHOOSHER PASS.mp4",
    thumbnail: "/assets/video-thumbnail/whoosher.webp",
  },
{
id: 2,
 title: "KPI Dashboard",
 video: "/video/KPI.mp4",
thumbnail: "/assets/video-thumbnail/LOGO GROW.webp",
},
];
