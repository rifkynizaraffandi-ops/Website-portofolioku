/* ============================================================
   FILE INI SATU-SATUNYA YANG PERLU KAMU EDIT.
   Ganti teks, tambah/hapus project, lalu refresh index.html.
   Path file selalu relatif dari index.html, contoh: "media/proyek-1/cover.jpg"
   ============================================================ */

const SITE = {
  name: "Rifky Nizar",
  initials: "RN",
  headline1: "Video Mapping",
  headline2: "Artist",
  tagline: "Creating new perspectives through art and technology.",
  email: "rifkynizaraffandi@gmail.com",
  ctaTitle: " Beyond Visual, Into Experience.",
  availability: "Tersedia untuk project freelance dan kolaborasi.",
  socials: [
    { label: "Instagram", url: "https://www.instagram.com/rfkiy_nzr" },
    { label: "Behance",   url: "https://www.instagram.com/rfkiy_nzr" },
    { label: "Vimeo",     url: "https://www.instagram.com/rfkiy_nzr" },
    { label: "LinkedIn",  url: "https://www.instagram.com/rfkiy_nzr" }
  ],
  // Showreel: isi salah satu. Kosongkan ("") kalau belum ada.
  showreelFile: "",   // contoh: "media/showreel/showreel.mp4"
  showreelEmbed: "",  // contoh: "https://player.vimeo.com/video/123456789"
  about: [
    "Saya adalah mahasiswa jurusan Desain Komunikasi Visual (DKV) dengan pengalaman selama 3 tahun di bidang projection mapping dan generative visual. Saya terbiasa mengembangkan ide menjadi karya visual melalui motion graphics, video editing, dan berbagai eksplorasi visual.",
    "Dalam proses kreatif, saya menggunakan TouchDesigner untuk menciptakan generative visual dan visual interaktif secara real-time. Saya senang bereksperimen dengan perpaduan seni dan teknologi untuk menghasilkan pengalaman visual yang unik dan dinamis."
  ],
  tools: ["After Effects","Cinema 4D","TouchDesigner","Resolume Arena","Blender","Premiere Pro","Photoshop","Illustrator"],
  skills: [
    { title: "Konten video mapping", desc: "Animasi fasad, pemetaan ke geometri bangunan, penyesuaian dengan template proyektor." },
    { title: "VJing live",           desc: "Pertunjukan visual real-time untuk videotron, konser, dan acara korporat." },
    { title: "Motion graphic & 3D",  desc: "Storyboard, desain gerak, simulasi, render, sampai output sesuai resolusi venue." },
    { title: "Konsep visual",        desc: "Menerjemahkan brief klien menjadi narasi cahaya yang jelas." }
  ]
};

/* Setiap project:
   cover   : foto sampul (muncul saat hover di daftar & di atas halaman detail). Boleh "".
   video   : file video lokal (mp4). Boleh "".
   embed   : link embed Vimeo/YouTube. Boleh "". (dipakai kalau "video" kosong)
   link    : tombol "Tonton videonya" ke tab baru. Boleh "".
   gallery : daftar foto tambahan. Boleh [].
   mode    : gaya animasi pratinjau kalau belum ada cover/video (0 Gelombang, 1 Riak, 2 Pemindai, 3 Pecahan)
   hue     : warna pratinjau (0-360) */
const PROJECTS = [
  {
    title: "Steel Meets Culture", client: "Fasad tank bersejarah", year: "2026",
    role: "Motion graphic artist", tools: "After Effects, Cinema 4D", venue: "Idjen Boulevard, Malang",
    description: "Menceritakan perpaduan antara ketangguhan tank dan keindahan budaya Nusantara melalui eksplorasi visual projection mapping.",
    cover: "media/proyek-1/cover.jpeg", video: "", embed: "", link: "-",
    gallery: ["media/proyek-1/01.jpg", "media/proyek-1/02.jpg", "media/proyek-1/03.jpg"],
    mode: 1, hue: 190
  },
  {
    title: "Festival Nusantara", client: "Videotron outdoor", year: "2025",
    role: "VJ", tools: "Resolume Arena, TouchDesigner", venue: "Videotron 40 × 8 m",
    description: "Set VJ selama tiga malam dengan visual generatif yang bereaksi terhadap musik, dimainkan langsung di videotron luar ruang.",
    cover: "media/proyek-2/cover.jpg", video: "", embed: "", link: "",
    gallery: ["media/proyek-2/01.jpg", "media/proyek-2/02.jpg"],
    mode: 0, hue: 320
  },
  {
    title: "Nol Kilometer", client: "Peresmian pusat perbelanjaan", year: "2024",
    role: "Lead animator", tools: "Blender, After Effects", venue: "Atrium & fasad mal",
    description: "Pertunjukan pembukaan dengan bangunan yang seolah pecah dan tersusun kembali menjadi logo klien.",
    cover: "media/proyek-3/cover.jpg", video: "", embed: "", link: "",
    gallery: [], mode: 3, hue: 290
  },
  {
    title: "Malam Berpijar", client: "Konser musik", year: "2024",
    role: "Visual designer & VJ", tools: "TouchDesigner, Resolume", venue: "Panggung LED",
    description: "Visual panggung berlapis yang menyinkronkan pemindai cahaya dengan tempo setiap lagu.",
    cover: "media/proyek-4/cover.jpg", video: "", embed: "", link: "",
    gallery: [], mode: 2, hue: 160
  }
];
