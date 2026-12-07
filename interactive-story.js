
const COIN_KEY = "playverseCoins";
const STORY_KEY = "playverseStoryProgress";

const stories = {
  ambangawi: {
    title: "Misteri Hilangnya Orang di Desa Ambangawi",
    category: "Mystery · Thriller",
    description: "Desa Ambangawi terlihat seperti desa biasa. Namun setiap malam, selalu ada penduduk yang menghilang tanpa meninggalkan jejak. Kamu datang untuk mencari seseorang yang terakhir terlihat di desa itu.",
    cover: "cover-ambangawi",
    emoji: "🌫️",
    episodes: 8,
    scenes: [
      {
        location: "DESA AMBANGAWI — 23:45",
        emoji: "🌫️",
        speaker: "NARRATOR",
        text: "Malam itu kamu tiba di Desa Ambangawi. Kabut tebal menutupi jalanan. Seorang warga tua menghampirimu dan berkata bahwa tidak ada seorang pun yang boleh keluar rumah setelah pukul dua belas malam.",
        choices: [
          { text: "Tanyakan tentang orang-orang yang hilang.", next: 1 },
          { text: "Abaikan peringatannya dan cari penginapan.", next: 2 }
        ]
      },
      {
        location: "WARUNG TUA",
        emoji: "🏚️",
        speaker: "PAK SASTRO",
        text: "Pak Sastro menatapmu dengan wajah pucat. 'Mereka semua mendengar suara lonceng dari hutan sebelum menghilang. Kalau kamu mendengarnya, jangan pernah menoleh.'",
        choices: [
          { text: "Pergi menuju hutan.", next: 3 },
          { text: "Cari informasi dari kepala desa.", next: 4 }
        ]
      },
      {
        location: "PENGINAPAN",
        emoji: "🏠",
        speaker: "NARRATOR",
        text: "Kamu tiba di sebuah penginapan tua. Saat membuka kamar, kamu menemukan foto seseorang yang wajahnya mirip dengan orang yang sedang kamu cari.",
        choices: [
          { text: "Periksa foto itu.", next: 4 },
          { text: "Tidur dan tunggu pagi.", next: 5 }
        ]
      },
      {
        location: "HUTAN TERLARANG",
        emoji: "🌲",
        speaker: "NARRATOR",
        text: "Suara lonceng terdengar dari balik pepohonan. Kamu melihat sebuah sosok berdiri jauh di depanmu. Sosok itu perlahan mengangkat tangannya.",
        choices: [
          { text: "Ikuti sosok tersebut.", next: 6 },
          { text: "Bersembunyi di balik pohon.", next: 7 }
        ]
      },
      {
        location: "BALAI DESA",
        emoji: "🏛️",
        speaker: "KEPALA DESA",
        text: "Kepala desa akhirnya mengaku bahwa ada sebuah terowongan tua di bawah desa. Namun ia melarangmu untuk masuk karena sesuatu telah dikurung di dalamnya.",
        choices: [
          { text: "Masuk ke terowongan.", next: 6 },
          { text: "Laporkan semuanya kepada polisi.", next: 5 }
        ]
      },
      {
        location: "PAGI YANG ANEH",
        emoji: "🌅",
        speaker: "NARRATOR",
        text: "Pagi datang. Tetapi tidak ada seorang pun di desa yang mengingat kejadian semalam. Bahkan foto yang kamu temukan telah berubah. Wajahmu kini berada di dalam foto tersebut.",
        choices: [
          { text: "Cari jalan keluar desa.", next: 7 },
          { text: "Tetap tinggal dan mencari jawaban.", next: 6 }
        ]
      },
      {
        location: "TEROWONGAN RAHASIA",
        emoji: "🕳️",
        speaker: "NARRATOR",
        text: "Di dalam terowongan, kamu menemukan semua orang yang hilang. Mereka berdiri diam menghadap sebuah pintu hitam. Dari balik pintu terdengar suaramu sendiri meminta pertolongan.",
        choices: [
          { text: "Buka pintu hitam.", next: 8 },
          { text: "Selamatkan warga dan lari.", next: 9 }
        ]
      },
      {
        location: "JALAN KELUAR",
        emoji: "🌄",
        speaker: "NARRATOR",
        text: "Kamu berhasil keluar dari Desa Ambangawi. Namun ketika melihat ke belakang, seluruh desa telah menghilang. Tidak ada satu pun bangunan yang tersisa.",
        ending: "ENDING: THE VANISHED VILLAGE",
        choices: [
          { text: "Mainkan kembali cerita.", next: 0, restart: true }
        ]
      },
      {
        location: "DI BALIK PINTU",
        emoji: "🚪",
        speaker: "NARRATOR",
        text: "Pintu terbuka. Di baliknya terdapat desa yang sama, tetapi semua penduduk memiliki wajah yang sama denganmu. Salah satu dari mereka tersenyum dan berkata, 'Akhirnya kamu pulang.'",
        ending: "ENDING: THE OTHER SIDE",
        choices: [
          { text: "Mainkan kembali cerita.", next: 0, restart: true }
        ]
      },
      {
        location: "PENGORBANAN",
        emoji: "🕯️",
        speaker: "NARRATOR",
        text: "Kamu berhasil membawa para warga keluar. Namun ketika semua orang sudah selamat, kamu menyadari bahwa namamu kini tercatat sebagai penduduk baru yang hilang.",
        ending: "ENDING: THE SACRIFICE",
        choices: [
          { text: "Mainkan kembali cerita.", next: 0, restart: true }
        ]
      }
    ]
  },

  jendral: {
    title: "Kisah Cinta Seorang Jendral di Ngawi Timur",
    category: "Romance · Historical",
    description: "Seorang jendral muda pulang ke kampung halamannya. Di tengah tugas dan kehormatan, ia bertemu kembali dengan perempuan yang pernah menjadi cinta pertamanya.",
    cover: "cover-jendral",
    emoji: "⚔️",
    episodes: 10,
    scenes: [
      {
        location: "NGawi TIMUR — SORE",
        emoji: "🌇",
        speaker: "NARRATOR",
        text: "Setelah bertahun-tahun bertugas, Jendral Arka akhirnya pulang. Di sebuah pasar kecil, ia melihat seorang perempuan yang sangat dikenalnya. Namanya Laras.",
        choices: [
          { text: "Sapa Laras dengan ramah.", next: 1 },
          { text: "Pura-pura tidak mengenalnya.", next: 2 }
        ]
      },
      {
        location: "PASAR DESA",
        emoji: "🌸",
        speaker: "LARAS",
        text: "'Arka? Benarkah itu kamu? Sudah lama sekali kita tidak bertemu.' Laras tersenyum, tetapi matanya menyimpan banyak pertanyaan.",
        choices: [
          { text: "Ceritakan alasan kepulanganmu.", next: 3 },
          { text: "Ajak Laras minum kopi.", next: 4 }
        ]
      },
      {
        location: "JALAN DESA",
        emoji: "🚶",
        speaker: "NARRATOR",
        text: "Kamu berjalan melewati Laras. Namun sepanjang perjalanan, bayangan masa lalu terus menghantuimu. Kamu mulai menyesali keputusanmu.",
        choices: [
          { text: "Kembali menemui Laras.", next: 3 },
          { text: "Fokus pada tugas militer.", next: 5 }
        ]
      },
      {
        location: "KAFE KECIL",
        emoji: "☕",
        speaker: "LARAS",
        text: "Laras bercerita bahwa keluarganya sedang menghadapi masalah. Ia ingin meninggalkan desa, tetapi belum memiliki keberanian.",
        choices: [
          { text: "Tawarkan bantuan.", next: 6 },
          { text: "Berikan semangat dan dukungan.", next: 7 }
        ]
      },
      {
        location: "KEDAI KOPI",
        emoji: "☕",
        speaker: "NARRATOR",
        text: "Kalian tertawa mengenang masa sekolah. Namun telepon Arka berbunyi. Ia mendapat perintah untuk kembali bertugas malam ini.",
        choices: [
          { text: "Tunda keberangkatan untuk Laras.", next: 6 },
          { text: "Patuhi perintah atasan.", next: 5 }
        ]
      },
      {
        location: "MARKAS MILITER",
        emoji: "🪖",
        speaker: "KOMANDAN",
        text: "Arka mendapat tugas penting yang tidak bisa ditunda. Ia harus memilih antara tanggung jawabnya sebagai jendral atau menyelesaikan masalah pribadi.",
        choices: [
          { text: "Minta waktu untuk pulang sebentar.", next: 7 },
          { text: "Jalankan tugas tanpa kompromi.", next: 8 }
        ]
      },
      {
        location: "RUMAH LARAS",
        emoji: "🏡",
        speaker: "LARAS",
        text: "Laras akhirnya menerima bantuanmu. Namun ia bertanya, 'Arka, apakah setelah semua ini selesai, kamu masih akan tinggal di sini?'",
        choices: [
          { text: "Aku ingin tinggal bersamamu.", next: 9 },
          { text: "Aku belum bisa menjanjikan apa pun.", next: 8 }
        ]
      },
      {
        location: "STASIUN",
        emoji: "🚉",
        speaker: "NARRATOR",
        text: "Arka harus kembali bertugas. Laras mengantarnya ke stasiun dan memberikan sebuah surat yang telah lama disimpannya.",
        choices: [
          { text: "Buka surat sekarang.", next: 9 },
          { text: "Simpan surat dan berangkat.", next: 8 }
        ]
      },
      {
        location: "MEDAN TUGAS",
        emoji: "⚔️",
        speaker: "NARRATOR",
        text: "Arka berhasil menyelesaikan tugasnya. Namun ketika kembali ke desa, ia mendapati bahwa Laras telah pergi meninggalkan Ngawi.",
        ending: "ENDING: DUTY ABOVE LOVE",
        choices: [
          { text: "Mainkan kembali cerita.", next: 0, restart: true }
        ]
      },
      {
        location: "RUMAH DI NGawi TIMUR",
        emoji: "❤️",
        speaker: "NARRATOR",
        text: "Arka memilih menetap. Di bawah langit senja Ngawi Timur, ia akhirnya menyampaikan perasaannya kepada Laras. Mereka memulai kehidupan baru bersama.",
        ending: "ENDING: A LOVE TO REMEMBER",
        choices: [
          { text: "Mainkan kembali cerita.", next: 0, restart: true }
        ]
      }
    ]
  },

  sopir: {
    title: "CEO yang Menyamar Menjadi Sopir",
    category: "Romance · Comedy",
    description: "Demi mengetahui sifat asli karyawannya, seorang CEO menyamar menjadi sopir perusahaan. Namun rencana penyamarannya justru mempertemukannya dengan seseorang yang mengubah hidupnya.",
    cover: "cover-sopir",
    emoji: "🚘",
    episodes: 12,
    scenes: [
      {
        location: "KANTOR PUSAT",
        emoji: "🏢",
        speaker: "NARRATOR",
        text: "Raka adalah CEO muda yang bosan dengan orang-orang yang selalu bersikap baik hanya karena kekayaannya. Ia memutuskan menyamar menjadi sopir perusahaan.",
        choices: [
          { text: "Mulai penyamaran besok pagi.", next: 1 },
          { text: "Uji karyawan secara diam-diam.", next: 2 }
        ]
      },
      {
        location: "PARKIRAN KANTOR",
        emoji: "🚗",
        speaker: "NARRATOR",
        text: "Raka bertemu dengan Alya, seorang karyawan baru yang tidak sengaja menjatuhkan tumpukan dokumen ke dalam mobilnya.",
        choices: [
          { text: "Bantu Alya mengambil dokumen.", next: 3 },
          { text: "Bercanda dan menggoda Alya.", next: 4 }
        ]
      },
      {
        location: "RUANG DIREKTUR",
        emoji: "💼",
        speaker: "NARRATOR",
        text: "Raka melihat seorang manajer memperlakukan karyawan dengan buruk. Ia mulai memahami bahwa ada banyak hal yang tidak terlihat dari ruang direksi.",
        choices: [
          { text: "Selidiki perilaku manajer.", next: 5 },
          { text: "Kembali ke penyamaran.", next: 3 }
        ]
      },
      {
        location: "DALAM MOBIL",
        emoji: "🚘",
        speaker: "ALYA",
        text: "Alya mengira Raka hanyalah sopir biasa. Ia bercerita tentang impiannya membangun bisnis sendiri dan bagaimana ia bekerja keras untuk keluarganya.",
        choices: [
          { text: "Dengarkan cerita Alya.", next: 6 },
          { text: "Ceritakan sedikit tentang dirimu.", next: 7 }
        ]
      },
      {
        location: "KAFE",
        emoji: "☕",
        speaker: "ALYA",
        text: "Alya mengajak Raka makan karena mengira ia belum makan siang. Raka terkejut karena selama ini tidak banyak orang yang peduli padanya.",
        choices: [
          { text: "Terima ajakan makan.", next: 6 },
          { text: "Tolak karena harus bekerja.", next: 7 }
        ]
      },
      {
        location: "KORIDOR KANTOR",
        emoji: "🏢",
        speaker: "NARRATOR",
        text: "Raka menemukan bukti bahwa seorang manajer menyalahgunakan uang perusahaan. Ia harus menentukan langkah selanjutnya.",
        choices: [
          { text: "Ungkap identitas sebagai CEO.", next: 8 },
          { text: "Kumpulkan bukti lebih banyak.", next: 7 }
        ]
      },
      {
        location: "TAMAN KOTA",
        emoji: "🌳",
        speaker: "ALYA",
        text: "Alya mulai nyaman bersama Raka. Namun ia tidak tahu bahwa orang yang duduk di sampingnya sebenarnya adalah pemilik perusahaan tempatnya bekerja.",
        choices: [
          { text: "Jujur tentang identitasmu.", next: 9 },
          { text: "Tunggu waktu yang tepat.", next: 7 }
        ]
      },
      {
        location: "RUANG RAPAT",
        emoji: "📋",
        speaker: "NARRATOR",
        text: "Bukti sudah cukup. Raka mengadakan rapat besar untuk mengungkap masalah di perusahaan. Alya juga hadir di sana.",
        choices: [
          { text: "Ungkap semuanya di depan karyawan.", next: 8 },
          { text: "Bicara empat mata dengan manajer.", next: 9 }
        ]
      },
      {
        location: "KANTOR CEO",
        emoji: "👔",
        speaker: "NARRATOR",
        text: "Seluruh karyawan mengetahui bahwa sopir mereka adalah CEO perusahaan. Alya merasa dibohongi dan memilih menjauh.",
        ending: "ENDING: THE HIDDEN TRUTH",
        choices: [
          { text: "Mainkan kembali cerita.", next: 0, restart: true }
        ]
      },
      {
        location: "ATAP GEDUNG",
        emoji: "🌇",
        speaker: "NARRATOR",
        text: "Raka mengakui semua kesalahannya kepada Alya. Ia berjanji tidak akan lagi menyembunyikan siapa dirinya. Alya tersenyum dan memberinya kesempatan kedua.",
        ending: "ENDING: LOVE WITHOUT MASKS",
        choices: [
          { text: "Mainkan kembali cerita.", next: 0, restart: true }
        ]
      }
    ]
  },

  pewaris: {
    title: "Kembalinya Sang Pewaris",
    category: "Action · Revenge",
    description: "Dikhianati oleh keluarganya sendiri, seorang pewaris kembali dengan identitas baru untuk merebut kembali apa yang menjadi haknya.",
    cover: "cover-pewaris",
    emoji: "🏙️",
    episodes: 9,
    scenes: [
      {
        location: "KOTA METROPOLITAN",
        emoji: "🌃",
        speaker: "NARRATOR",
        text: "Lima tahun setelah diusir dari keluarganya, Adrian kembali ke kota. Ia mengetahui bahwa perusahaan ayahnya kini dikuasai oleh orang yang pernah mengkhianatinya.",
        choices: [
          { text: "Temui orang yang mengkhianatimu.", next: 1 },
          { text: "Cari sekutu terlebih dahulu.", next: 2 }
        ]
      },
      {
        location: "GEDUNG PERUSAHAAN",
        emoji: "🏢",
        speaker: "NARRATOR",
        text: "Adrian bertemu dengan mantan sahabatnya yang kini menjadi direktur. Sahabatnya tidak mengenalinya.",
        choices: [
          { text: "Tantang dia secara langsung.", next: 3 },
          { text: "Berpura-pura menjadi investor.", next: 4 }
        ]
      },
      {
        location: "KAFE EKSKLUSIF",
        emoji: "☕",
        speaker: "NARRATOR",
        text: "Seorang investor bersedia membantu Adrian. Namun ia meminta sebagian besar saham perusahaan sebagai imbalan.",
        choices: [
          { text: "Terima tawarannya.", next: 4 },
          { text: "Cari jalan lain.", next: 3 }
        ]
      },
      {
        location: "RUANG DIREKTUR",
        emoji: "💼",
        speaker: "NARRATOR",
        text: "Pertemuan berlangsung panas. Mantan sahabatmu mulai curiga bahwa kamu bukan orang biasa.",
        choices: [
          { text: "Buka identitasmu.", next: 5 },
          { text: "Tetap merahasiakannya.", next: 6 }
        ]
      },
      {
        location: "RUANG INVESTOR",
        emoji: "📊",
        speaker: "NARRATOR",
        text: "Kamu memperoleh dukungan finansial, tetapi ada risiko besar kehilangan kendali perusahaan.",
        choices: [
          { text: "Lanjutkan kerja sama.", next: 6 },
          { text: "Batalkan kerja sama.", next: 5 }
        ]
      },
      {
        location: "RUANG RAPAT",
        emoji: "⚖️",
        speaker: "NARRATOR",
        text: "Adrian menunjukkan dokumen kepemilikan asli. Semua orang terkejut mengetahui bahwa pewaris sah telah kembali.",
        choices: [
          { text: "Ambil alih perusahaan.", next: 7 },
          { text: "Ungkap seluruh kejahatan mereka.", next: 8 }
        ]
      },
      {
        location: "KANTOR PUSAT",
        emoji: "🏙️",
        speaker: "NARRATOR",
        text: "Kamu berhasil masuk ke jajaran pimpinan. Namun pengkhianat itu telah melarikan diri membawa sebagian aset perusahaan.",
        choices: [
          { text: "Kejar pengkhianat.", next: 8 },
          { text: "Bangun perusahaan kembali.", next: 7 }
        ]
      },
      {
        location: "PUNCAK KEKUASAAN",
        emoji: "👑",
        speaker: "NARRATOR",
        text: "Adrian kembali menjadi pemilik perusahaan. Ia memilih membangun masa depan dan meninggalkan dendam masa lalunya.",
        ending: "ENDING: THE TRUE HEIR",
        choices: [
          { text: "Mainkan kembali cerita.", next: 0, restart: true }
        ]
      },
      {
        location: "KEADILAN",
        emoji: "⚖️",
        speaker: "NARRATOR",
        text: "Seluruh bukti diserahkan kepada pihak berwenang. Kebenaran terungkap, tetapi Adrian kehilangan sebagian besar kekayaannya dalam proses tersebut.",
        ending: "ENDING: JUSTICE HAS A PRICE",
        choices: [
          { text: "Mainkan kembali cerita.", next: 0, restart: true }
        ]
      }
    ]
  },

  naga: {
    title: "Legenda Kerajaan Naga",
    category: "Fantasy · Adventure",
    description: "Seorang pemuda menemukan telur naga kuno dan terlibat dalam peperangan kerajaan yang telah berlangsung selama ratusan tahun.",
    cover: "cover-naga",
    emoji: "🐉",
    episodes: 11,
    scenes: [
      {
        location: "HUTAN TERLARANG",
        emoji: "🌲",
        speaker: "NARRATOR",
        text: "Saat berburu, seorang pemuda menemukan telur bercahaya di dalam gua. Telur tersebut tiba-tiba retak dan seekor naga kecil keluar dari dalamnya.",
        choices: [
          { text: "Lindungi naga kecil itu.", next: 1 },
          { text: "Bawa telur itu ke kerajaan.", next: 2 }
        ]
      },
      {
        location: "GUA KUNO",
        emoji: "🐉",
        speaker: "NARRATOR",
        text: "Naga kecil itu menganggapmu sebagai tuannya. Ia menunjukkan sebuah simbol yang sama dengan lambang kerajaan yang telah lama hilang.",
        choices: [
          { text: "Pelajari simbol tersebut.", next: 3 },
          { text: "Sembunyikan naga dari manusia.", next: 4 }
        ]
      },
      {
        location: "ISTANA KERAJAAN",
        emoji: "🏰",
        speaker: "RAJA",
        text: "Raja melihat telur naga dan langsung memerintahkan pengawalnya untuk menangkapmu. Telur itu ternyata merupakan peninggalan dinasti kuno.",
        choices: [
          { text: "Lawan para pengawal.", next: 4 },
          { text: "Coba bernegosiasi dengan raja.", next: 3 }
        ]
      },
      {
        location: "PERPUSTAKAAN KUNO",
        emoji: "📜",
        speaker: "NARRATOR",
        text: "Kamu menemukan ramalan tentang naga terakhir yang akan menentukan nasib kerajaan. Namun ramalan itu memiliki dua kemungkinan.",
        choices: [
          { text: "Percaya pada ramalan.", next: 5 },
          { text: "Tentukan takdirmu sendiri.", next: 6 }
        ]
      },
      {
        location: "PEGUNUNGAN",
        emoji: "⛰️",
        speaker: "NARRATOR",
        text: "Pasukan kerajaan mengejarmu hingga ke pegunungan. Naga kecilmu mulai menunjukkan kekuatan yang luar biasa.",
        choices: [
          { text: "Terbang bersama naga.", next: 5 },
          { text: "Bersembunyi di gua.", next: 6 }
        ]
      },
      {
        location: "MEDAN PEPERANGAN",
        emoji: "🔥",
        speaker: "NARRATOR",
        text: "Pasukan kegelapan menyerang kerajaan. Naga kecilmu kini telah tumbuh menjadi naga raksasa yang siap bertempur.",
        choices: [
          { text: "Gunakan kekuatan naga.", next: 7 },
          { text: "Cari cara menghentikan perang.", next: 8 }
        ]
      },
      {
        location: "PUNCAK GUNUNG",
        emoji: "🐲",
        speaker: "NARRATOR",
        text: "Kamu menemukan kekuatan kuno yang memungkinkan manusia dan naga bersatu. Tetapi kekuatan itu membutuhkan pengorbanan.",
        choices: [
          { text: "Satukan kekuatan kalian.", next: 7 },
          { text: "Hancurkan sumber kekuatan.", next: 8 }
        ]
      },
      {
        location: "KERAJAAN NAGA",
        emoji: "👑",
        speaker: "NARRATOR",
        text: "Perang berakhir. Kamu dan naga menjadi pelindung kerajaan. Namamu akan dikenang sebagai legenda sepanjang masa.",
        ending: "ENDING: THE DRAGON KING",
        choices: [
          { text: "Mainkan kembali cerita.", next: 0, restart: true }
        ]
      },
      {
        location: "ERA PERDAMAIAN",
        emoji: "🌅",
        speaker: "NARRATOR",
        text: "Kamu menghancurkan sumber kekuatan kuno. Semua naga kembali ke alamnya dan manusia mulai hidup berdampingan tanpa peperangan.",
        ending: "ENDING: A WORLD WITHOUT WAR",
        choices: [
          { text: "Mainkan kembali cerita.", next: 0, restart: true }
        ]
      }
    ]
  },

  salah: {
    title: "Salah Kirim Pesan, Salah Jatuh Cinta",
    category: "Comedy · Romance",
    description: "Sebuah pesan yang salah kirim membuat dua orang asing bertemu. Awalnya penuh kesalahpahaman, tetapi perlahan berubah menjadi kisah cinta.",
    cover: "cover-salah",
    emoji: "💌",
    episodes: 7,
    scenes: [
      {
        location: "KAMAR RANI",
        emoji: "📱",
        speaker: "NARRATOR",
        text: "Rani tidak sengaja mengirim pesan kepada nomor yang salah. Ia mengira sedang menghubungi sahabatnya, padahal pesan itu masuk ke ponsel seorang pria bernama Dimas.",
        choices: [
          { text: "Minta maaf atas kesalahan pesan.", next: 1 },
          { text: "Lanjutkan percakapan seolah tidak terjadi apa-apa.", next: 2 }
        ]
      },
      {
        location: "CHAT ROOM",
        emoji: "💬",
        speaker: "DIMAS",
        text: "'Tidak apa-apa. Tapi boleh tahu kenapa kamu mengirim pesan tentang resep ayam geprek jam dua pagi?'",
        choices: [
          { text: "Jelaskan dengan jujur.", next: 3 },
          { text: "Balas dengan candaan.", next: 4 }
        ]
      },
      {
        location: "CHAT ROOM",
        emoji: "📱",
        speaker: "DIMAS",
        text: "Dimas mulai tertarik dengan orang asing yang mengirim pesan kepadanya. Mereka akhirnya berbicara hampir setiap malam.",
        choices: [
          { text: "Ajak bertemu.", next: 3 },
          { text: "Tetap berteman melalui chat.", next: 4 }
        ]
      },
      {
        location: "KAFE",
        emoji: "☕",
        speaker: "NARRATOR",
        text: "Pertemuan pertama berlangsung canggung. Dimas datang dengan membawa bunga, tetapi Rani justru mengira bunga itu untuk orang lain.",
        choices: [
          { text: "Terima bunganya.", next: 5 },
          { text: "Goda Dimas karena salah tingkah.", next: 4 }
        ]
      },
      {
        location: "KAFE",
        emoji: "🌷",
        speaker: "DIMAS",
        text: "Dimas tertawa melihat tingkah Rani. Mereka semakin dekat dan mulai saling mengenal.",
        choices: [
          { text: "Ceritakan impianmu.", next: 5 },
          { text: "Tanyakan tentang masa lalu Dimas.", next: 6 }
        ]
      },
      {
        location: "TAMAN KOTA",
        emoji: "🌆",
        speaker: "NARRATOR",
        text: "Dimas mengakui bahwa ia menyukai Rani sejak pertama kali mereka bertemu. Rani harus menentukan jawabannya.",
        choices: [
          { text: "Terima perasaan Dimas.", next: 7 },
          { text: "Minta waktu untuk berpikir.", next: 6 }
        ]
      },
      {
        location: "STASIUN",
        emoji: "🚉",
        speaker: "NARRATOR",
        text: "Dimas mendapat pekerjaan di luar kota. Ia ingin tetap berhubungan dengan Rani, tetapi belum berani mengungkapkan perasaannya.",
        choices: [
          { text: "Kejar Dimas sebelum berangkat.", next: 7 },
          { text: "Biarkan Dimas pergi.", next: 8 }
        ]
      },
      {
        location: "TAMAN KOTA",
        emoji: "❤️",
        speaker: "NARRATOR",
        text: "Rani dan Dimas akhirnya bersama. Mereka tertawa mengingat pesan salah kirim yang menjadi awal kisah cinta mereka.",
        ending: "ENDING: THE RIGHT MESSAGE",
        choices: [
          { text: "Mainkan kembali cerita.", next: 0, restart: true }
        ]
      },
      {
        location: "KOTA YANG BERBEDA",
        emoji: "🌧️",
        speaker: "NARRATOR",
        text: "Mereka memilih jalan masing-masing. Beberapa bulan kemudian, sebuah pesan kembali masuk ke ponsel Rani. 'Hai, salah kirim lagi?'",
        ending: "ENDING: ONE MORE MESSAGE",
        choices: [
          { text: "Mainkan kembali cerita.", next: 0, restart: true }
        ]
      }
    ]
  }
};

let activeStory = null;
let activeScene = 0;
let activeStoryId = null;

function getProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORY_KEY)) || {};
  } catch {
    return {};
  }
}

function saveProgress() {
  const progress = getProgress();

  progress[activeStoryId] = {
    scene: activeScene,
    updatedAt: new Date().toISOString(),
    completed: activeStory.scenes[activeScene].ending || null
  };

  localStorage.setItem(STORY_KEY, JSON.stringify(progress));
  updateContinue();
}

function updateWallet() {
  const coins = Number(localStorage.getItem(COIN_KEY) || 0);
  document.getElementById("walletBalance").textContent =
    `${coins.toLocaleString("id-ID")} Coins`;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => toast.classList.remove("show"), 2300);
}

function openDetail(storyId) {
  const story = stories[storyId];
  if (!story) return;

  activeStoryId = storyId;
  activeStory = story;

  document.getElementById("detailCover").className =
    `detail-cover ${story.cover}`;

  document.getElementById("detailCover").textContent = story.emoji;
  document.getElementById("detailTitle").textContent = story.title;
  document.getElementById("detailDescription").textContent = story.description;

  document.getElementById("detailMeta").textContent =
    `${story.category} · ${story.episodes} Episodes · Multiple Endings`;

  document.getElementById("detailModal").classList.add("show");
}

function startStory(storyId) {
  activeStoryId = storyId;
  activeStory = stories[storyId];

  const progress = getProgress();
  const saved = progress[storyId];

  activeScene = saved ? saved.scene : 0;

  if (activeStory.scenes[activeScene]?.ending) {
    activeScene = 0;
  }

  document.getElementById("detailModal").classList.remove("show");
  document.getElementById("playerModal").classList.add("show");
  document.getElementById("playerTitle").textContent = activeStory.title;

  renderScene();
}

function renderScene() {
  const scene = activeStory.scenes[activeScene];
  const progress = Math.round(
    (activeScene / (activeStory.scenes.length - 1)) * 100
  );

  document.getElementById("episodeLabel").textContent =
    `SCENE ${String(activeScene + 1).padStart(2, "0")}`;

  document.getElementById("episodeProgress").style.width = `${progress}%`;
  document.getElementById("sceneEmoji").textContent = scene.emoji;
  document.getElementById("sceneLocation").textContent = scene.location;
  document.getElementById("sceneSpeaker").textContent = scene.speaker;
  document.getElementById("sceneText").textContent = scene.text;

  document.getElementById("playerProgressText").textContent =
    scene.ending || "Your decisions matter.";

  const choiceArea = document.getElementById("choiceArea");

  if (scene.ending) {
    choiceArea.innerHTML = `
      <div class="ending-banner">
        <span>🏆</span>
        <strong>${scene.ending}</strong>
        <small>Ending berhasil ditemukan!</small>
      </div>
    `;
  } else {
    choiceArea.innerHTML = scene.choices.map((choice, index) => `
      <button class="choice-button" data-choice="${index}">
        ${String.fromCharCode(65 + index)}. ${choice.text}
      </button>
    `).join("");

    choiceArea.querySelectorAll(".choice-button").forEach(button => {
      button.addEventListener("click", () => {
        chooseOption(Number(button.dataset.choice));
      });
    });
  }

  saveProgress();
}

function chooseOption(index) {
  const scene = activeStory.scenes[activeScene];
  const choice = scene.choices[index];

  if (!choice) return;

  if (choice.restart) {
    activeScene = 0;
    renderScene();
    return;
  }

  activeScene = choice.next;
  renderScene();
}

function restartStory() {
  activeScene = 0;
  renderScene();
  showToast("Cerita dimulai kembali!");
}

function updateContinue() {
  const progress = getProgress();

  let latestId = null;
  let latestTime = 0;

  Object.entries(progress).forEach(([id, data]) => {
    const time = new Date(data.updatedAt || 0).getTime();

    if (time >= latestTime) {
      latestTime = time;
      latestId = id;
    }
  });

  const button = document.getElementById("continueButton");

  if (!latestId || !stories[latestId]) {
    document.getElementById("continueTitle").textContent = "Belum Ada Cerita";
    document.getElementById("continueEpisode").textContent =
      "Pilih cerita dan mulai petualanganmu.";
    document.getElementById("continueProgress").style.width = "0%";
    document.getElementById("continueProgressText").textContent = "0% completed";
    document.getElementById("continuePoster").textContent = "🎬";
    button.disabled = true;
    button.onclick = null;
    return;
  }

  const story = stories[latestId];
  const scene = progress[latestId].scene || 0;
  const percent = Math.round(
    (scene / (story.scenes.length - 1)) * 100
  );

  document.getElementById("continueTitle").textContent = story.title;
  document.getElementById("continueEpisode").textContent =
    `Scene ${scene + 1} · ${story.category}`;

  document.getElementById("continueProgress").style.width = `${percent}%`;
  document.getElementById("continueProgressText").textContent =
    `${percent}% completed`;

  document.getElementById("continuePoster").textContent = story.emoji;

  button.disabled = false;
  button.onclick = () => startStory(latestId);
}

document.querySelectorAll("[data-open]").forEach(button => {
  button.addEventListener("click", () => openDetail(button.dataset.open));
});

document.getElementById("startStoryButton").addEventListener("click", () => {
  if (activeStoryId) startStory(activeStoryId);
});

document.getElementById("restartStoryButton").addEventListener("click", restartStory);

document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById(button.dataset.close).classList.remove("show");
  });
});

document.querySelectorAll(".modal-overlay").forEach(modal => {
  modal.addEventListener("click", event => {
    if (event.target === modal) {
      modal.classList.remove("show");
    }
  });
});

// FILTER GENRE
let selectedCategory = "All";

function filterStories() {
  const keyword = document.getElementById("storySearch").value.toLowerCase();

  let visible = 0;

  document.querySelectorAll(".story-card").forEach(card => {
    const id = card.dataset.story;
    const story = stories[id];

    const matchesCategory =
      selectedCategory === "All" ||
      story.category.toLowerCase().includes(selectedCategory.toLowerCase());

    const matchesSearch =
      story.title.toLowerCase().includes(keyword) ||
      story.description.toLowerCase().includes(keyword);

    const show = matchesCategory && matchesSearch;

    card.style.display = show ? "" : "none";
    if (show) visible++;
  });

  document.getElementById("noResults").hidden = visible !== 0;
}

document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;

    document.querySelectorAll(".filter-button").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    filterStories();
  });
});

document.getElementById("storySearch").addEventListener("input", filterStories);

updateWallet();
updateContinue();
