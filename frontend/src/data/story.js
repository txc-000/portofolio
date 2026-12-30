// The scroll story, in the order it happened. Facts mirror `experiences` in content.js.
export const story = [
  {
    en: {
      when: "January",
      title: "An inventory app for a shoe wholesaler",
      text: "Stock going in and out, visible in real time, behind a secure login. I built it with React and Supabase and deployed it to production on Vercel.",
    },
    id: {
      when: "Januari",
      title: "Aplikasi stok untuk grosir sepatu",
      text: "Barang masuk dan keluar terpantau langsung, di balik login yang aman. Saya membangunnya dengan React dan Supabase, lalu merilisnya di Vercel.",
    },
    image: "/images/projects/warehouse-v1.jpg",
    alt: "Screenshot of the shoe warehouse management app",
  },
  {
    en: {
      when: "February",
      title: "Tuku-Tiket, for finding a concert",
      text: "A web app to search and book event tickets, with category filters and user accounts.",
    },
    id: {
      when: "Februari",
      title: "Tuku-Tiket, untuk mencari konser",
      text: "Aplikasi web untuk mencari dan memesan tiket acara, lengkap dengan filter kategori dan akun pengguna.",
    },
    image: "/images/projects/tuku-tiket.jpg",
    alt: "Tuku-Tiket home page with an event search field",
  },
  {
    en: {
      when: "March to July",
      title: "One system for a whole training institute",
      text: "LPK Universal Japan Course prepares people for jobs in Japan. As an intern I built the ERP that follows each trainee through 11 stages, from registration to alumni monitoring, and generates the Japanese paperwork along the way.",
    },
    id: {
      when: "Maret sampai Juli",
      title: "Satu sistem untuk seluruh lembaga pelatihan",
      text: "LPK Universal Japan Course menyiapkan orang untuk bekerja di Jepang. Saat magang, saya membangun ERP yang mengikuti setiap peserta melalui 11 tahap, dari pendaftaran sampai pemantauan alumni, sekaligus membuat dokumen Jepangnya.",
    },
    image: "/images/projects/ujc-erp.jpg",
    alt: "LPK Universal Japan Course website and system login",
  },
  {
    en: {
      when: "September to December",
      title: "Learning what happens after the code",
      text: "At PT Antares Sintesa Digital I worked on Kurvas, the company's software for construction contractors. I started with bug fixes, then tested features, filmed the demo videos and trained the people who use it.",
    },
    id: {
      when: "September sampai Desember",
      title: "Belajar apa yang terjadi setelah kode",
      text: "Di PT Antares Sintesa Digital saya mengerjakan Kurvas, software perusahaan untuk kontraktor konstruksi. Saya mulai dari memperbaiki bug, lalu menguji fitur, membuat video demo, dan melatih penggunanya.",
    },
    image: "/images/projects/kurvas.webp",
    alt: "Public website of Kurvas, project software for construction contractors",
    link: { url: "https://kurvas.id", label: "kurvas.id" },
  },
  {
    en: {
      when: "Since August",
      title: "Back to the warehouse, for my thesis",
      text: "The same kind of business as in January, with a much deeper system: point of sale, stock and pricing for four roles. It recommends what to restock from sales history and busy months, and 150+ automated tests guard the rules.",
    },
    id: {
      when: "Sejak Agustus",
      title: "Kembali ke gudang, untuk skripsi",
      text: "Jenis usahanya sama seperti Januari, tetapi sistemnya jauh lebih dalam: kasir, stok, dan harga untuk empat peran. Sistem ini menyarankan stok yang perlu ditambah dari riwayat penjualan dan bulan ramai, dan 150+ automated test menjaga aturannya.",
    },
    image: "/images/projects/mhb-bakul.jpg",
    alt: "MHB Bakul login screen, a management system for shoe wholesale",
  },
  {
    en: {
      when: "December",
      title: "Karcis, tickets done properly",
      text: "My second take on ticketing, this time in Laravel for my campus coding workshop. Buyers choose ticket types, check out and pay in a simulated QR or bank flow, while admins run events, stock and transactions. Stock is locked during checkout so tickets are never oversold.",
    },
    id: {
      when: "Desember",
      title: "Karcis, tiket yang digarap serius",
      text: "Percobaan kedua saya membuat web tiket, kali ini dengan Laravel untuk Bengkel Koding di kampus. Pembeli memilih tipe tiket, checkout, lalu membayar lewat simulasi QR atau bank, sementara admin mengatur event, stok, dan transaksi. Stok dikunci saat checkout supaya tiket tidak terjual berlebih.",
    },
    image: "/images/projects/karcis.webp",
    alt: "Karcis home page featuring a concert and event categories",
  },
  {
    en: {
      when: "December",
      title: "A place to learn, start to certificate",
      text: "Simple LMS began as coursework and grew into a full platform: courses unlock lesson by lesson, instructors run their own studio, and anyone can check that a certificate is real. Built with Django and PostgreSQL.",
    },
    id: {
      when: "Desember",
      title: "Tempat belajar, dari awal sampai sertifikat",
      text: "Simple LMS berawal dari tugas kuliah dan tumbuh menjadi platform lengkap: materi terbuka satu per satu, pengajar punya studio sendiri, dan siapa pun bisa mengecek keaslian sertifikatnya. Dibangun dengan Django dan PostgreSQL.",
    },
    image: "/images/projects/simple-lms.webp",
    alt: "Simple LMS home page with its course catalogue",
    link: { url: "https://lms.faidzulumam.xyz", label: "lms.faidzulumam.xyz" },
  },
];
