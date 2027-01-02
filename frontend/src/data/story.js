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
      how: {
        question: "Who is really ready to fly?",
        answers: [
          "A trainee passes through several divisions, and one missing document only shows up when departure is close.",
          "Check readiness in the system: the departure form does not open until every document is ticked off and the basic personal data is filled in.",
          "Staff see the reason for the refusal straight away, before a departure date is entered.",
        ],
      },
    },
    id: {
      when: "Maret sampai Juli",
      title: "Satu sistem untuk seluruh lembaga pelatihan",
      text: "LPK Universal Japan Course menyiapkan orang untuk bekerja di Jepang. Saat magang, saya membangun ERP yang mengikuti setiap peserta melalui 11 tahap, dari pendaftaran sampai pemantauan alumni, sekaligus membuat dokumen Jepangnya.",
      how: {
        question: "Siapa yang benar-benar siap terbang?",
        answers: [
          "Seorang peserta melewati beberapa divisi, dan satu dokumen yang kurang baru ketahuan saat keberangkatan sudah dekat.",
          "Kesiapannya diperiksa oleh sistem: form keberangkatan tidak terbuka sebelum semua dokumen dicentang dan data diri dasarnya terisi.",
          "Staf langsung melihat alasan penolakannya, sebelum tanggal berangkat diisi.",
        ],
      },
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
      how: {
        question: "How do you sell half a box of shoes?",
        answers: [
          "A wholesale box holds many sizes, and not every buyer wants a whole one. Splitting it by size range gives one buyer only the small sizes and the other only the large ones.",
          "Split the pairs of each size instead. Leftover pairs go to the packages in turn, so the totals never differ by more than one. If a size has too few pairs, the system refuses the split and sells the box whole.",
          "Every package keeps every size. An automated test checks this on 3,000 random boxes, and the cashier sees which package can come from a box that is already open.",
        ],
      },
    },
    id: {
      when: "Sejak Agustus",
      title: "Kembali ke gudang, untuk skripsi",
      text: "Jenis usahanya sama seperti Januari, tetapi sistemnya jauh lebih dalam: kasir, stok, dan harga untuk empat peran. Sistem ini menyarankan stok yang perlu ditambah dari riwayat penjualan dan bulan ramai, dan 150+ automated test menjaga aturannya.",
      how: {
        question: "Bagaimana menjual setengah dus sepatu?",
        answers: [
          "Satu dus grosir berisi banyak ukuran, dan tidak semua pembeli mau satu dus penuh. Kalau dibagi per rentang ukuran, satu pembeli hanya dapat ukuran kecil dan yang lain hanya ukuran besar.",
          "Yang dibagi adalah jumlah pasang di tiap ukuran. Sisanya digilir ke setiap paket, jadi selisih totalnya paling banyak satu pasang. Kalau ada ukuran yang jumlahnya kurang, sistem menolak membagi dan dus dijual utuh.",
          "Setiap paket tetap punya semua ukuran. Automated test memeriksanya pada 3.000 dus acak, dan kasir bisa melihat paket mana yang bisa diambil dari dus yang sudah terbuka.",
        ],
      },
    },
    image: "/images/projects/mhb-bakul.webp",
    alt: "MHB Bakul stock analysis, ranking which shoes to restock first (sample data)",
    // SP-2001 in the sample data, as split by ProductVariant::packageOptions()
    split: { sizes: [39, 40, 41, 42, 43], pairs: [[2, 3, 3, 2, 2], [1, 2, 1, 1, 1], [1, 1, 2, 1, 1]] },
  },
  {
    en: {
      when: "December",
      title: "Karcis, tickets done properly",
      text: "My second take on ticketing, this time in Laravel for my campus coding workshop. Buyers choose ticket types, check out and pay in a simulated QR or bank flow, while admins run events, stock and transactions. Stock is locked during checkout so tickets are never oversold.",
      how: {
        question: "What if two people buy the last ticket?",
        answers: [
          "Two checkouts at the same moment can both read the last ticket as available, and it gets sold twice.",
          "Lock the ticket rows in the database while an order is processed, check the stock, then reduce it in the same transaction.",
          "An order above the stock is refused as a whole. A test confirms that no order is saved and the stock stays the same.",
        ],
      },
    },
    id: {
      when: "Desember",
      title: "Karcis, tiket yang digarap serius",
      text: "Percobaan kedua saya membuat web tiket, kali ini dengan Laravel untuk Bengkel Koding di kampus. Pembeli memilih tipe tiket, checkout, lalu membayar lewat simulasi QR atau bank, sementara admin mengatur event, stok, dan transaksi. Stok dikunci saat checkout supaya tiket tidak terjual berlebih.",
      how: {
        question: "Bagaimana kalau dua orang membeli tiket terakhir?",
        answers: [
          "Dua checkout di saat yang sama bisa sama-sama membaca tiket terakhir masih ada, lalu tiket itu terjual dua kali.",
          "Baris tiket dikunci di database selama pesanan diproses, stoknya diperiksa, lalu dikurangi dalam satu transaksi.",
          "Pesanan yang melebihi stok ditolak seluruhnya. Test memastikan tidak ada pesanan tersimpan dan stoknya tetap.",
        ],
      },
    },
    image: "/images/projects/karcis.webp",
    alt: "Karcis home page featuring a concert and event categories",
  },
  {
    en: {
      when: "December",
      title: "A place to learn, start to certificate",
      text: "Simple LMS began as coursework and grew into a full platform: courses unlock lesson by lesson, instructors run their own studio, and anyone can check that a certificate is real. Built with Django and PostgreSQL.",
      how: {
        question: "How do you trust an online certificate?",
        answers: [
          "A certificate means little if lessons can be skipped or its number can be guessed.",
          "The server checks the lesson order, not only the page. The certificate is issued once everything is finished, with a random number.",
          "Anyone can check a certificate on a public page. Tests cover the lesson order and the certificate rules.",
        ],
      },
    },
    id: {
      when: "Desember",
      title: "Tempat belajar, dari awal sampai sertifikat",
      text: "Simple LMS berawal dari tugas kuliah dan tumbuh menjadi platform lengkap: materi terbuka satu per satu, pengajar punya studio sendiri, dan siapa pun bisa mengecek keaslian sertifikatnya. Dibangun dengan Django dan PostgreSQL.",
      how: {
        question: "Bagaimana sertifikat online bisa dipercaya?",
        answers: [
          "Sertifikat tidak banyak artinya kalau materinya bisa dilompati atau nomornya bisa ditebak.",
          "Urutan materi diperiksa di server, bukan hanya di halaman. Sertifikat terbit setelah semuanya selesai, dengan nomor acak.",
          "Siapa pun bisa mengecek sertifikat di halaman publik. Urutan materi dan aturan sertifikatnya dijaga oleh test.",
        ],
      },
    },
    image: "/images/projects/simple-lms.webp",
    alt: "Simple LMS home page with its course catalogue",
    link: { url: "https://lms.faidzulumam.xyz", label: "lms.faidzulumam.xyz" },
  },
];
