import { DeveloperFact, LevelConfig, StickerItem } from '../types/game';

export const ASSET_PATHS = {
  heroKampung: '/src/assets/images/hero_kampung_warung_1795765519046.jpg',
  playerAvatar: '/src/assets/images/avatar_pemain_anak_1795765520940.jpg',
  ibuWarungAvatar: '/src/assets/images/avatar_bu_sari_1795765520623.jpg',
  devAvatar: '/src/assets/images/avatar_pengembang_anak_1795765521811.jpg',
};

export const STICKERS: StickerItem[] = [
  {
    id: 'stiker-pagi',
    title: 'Langkah Pagi Tenang',
    caption: 'Menyelesaikan perjalanan santai pertama ke Warung Ibu Nani.',
    symbol: 'Pagi',
    accentBg: 'bg-[#E6F4EE]',
    accentText: 'text-[#0F766E]',
  },
  {
    id: 'stiker-siang',
    title: 'Penjelajah Garis Angka',
    caption: 'Berhasil menghitung langkah maju dan mundur dengan cermat.',
    symbol: 'Siang',
    accentBg: 'bg-[#FEF3C7]',
    accentText: 'text-[#B45309]',
  },
  {
    id: 'stiker-sore',
    title: 'Koki Pecahan Senilai',
    caption: 'Ahli memotong kue dan menakar sirup di Warung Ibu Nani.',
    symbol: 'Sore',
    accentBg: 'bg-[#E0F2FE]',
    accentText: 'text-[#0369A1]',
  },
  {
    id: 'stiker-jagoan',
    title: 'Jagoan Kebanggaan Emak',
    caption: 'Menaklukkan semua tantangan bilangan bulat dan pecahan!',
    symbol: 'Jagoan',
    accentBg: 'bg-[#FCE7F3]',
    accentText: 'text-[#9D174D]',
  },
];

export const LEVELS: LevelConfig[] = [
  {
    id: 'pagi',
    orderNumber: '01',
    title: 'Pagi Santai',
    subtitle: 'Bilangan Bulat (-5 s.d. +5) & Pecahan Dasar',
    gradeHint: 'Cocok untuk pemanasan (Kelas 3–4 SD)',
    description:
      'Jalan pagi yang tenang menuju warung. Latihan langkah maju (+), mundur (-), serta memotong kue menjadi 1/2 dan 1/4 bagian.',
    stickerId: 'stiker-pagi',
    questions: [
      {
        id: 'pagi-1',
        type: 'number_line',
        sceneTitle: 'Halaman Rumah Emak',
        storyText:
          'Kamu berdiri di batu angka 0 (Pos Rumah). Karena bersemangat pagi ini, kamu melangkah maju +4 batu ke kanan menuju pohon mangga.',
        characterEmoji: 'Langkah Maju',
        minRange: -5,
        maxRange: 5,
        startPos: 0,
        delta1: 4,
        targetPos: 4,
        hintText: 'Dari angka 0, hitung 4 batu ke kanan: +1, +2, +3, +4.',
        conceptLabel: 'Bilangan Bulat Positif',
      },
      {
        id: 'pagi-2',
        type: 'number_line',
        sceneTitle: 'Kucing Oranye Tertidur',
        storyText:
          'Kamu sekarang di batu angka +2. Di depan ada kucing oranye yang tidur nyenyak! Kamu mundur pelan -5 langkah ke kiri agar tidak membangunkannya.',
        characterEmoji: 'Langkah Mundur',
        minRange: -5,
        maxRange: 5,
        startPos: 2,
        delta1: -5,
        targetPos: -3,
        hintText: 'Mulai dari +2, geser 5 langkah ke kiri melewati 0 hingga berhenti di -3.',
        conceptLabel: 'Pengurangan Melewati Nol',
      },
      {
        id: 'pagi-3',
        type: 'fraction',
        sceneTitle: 'Warung Ibu Nani: Kue Bolu',
        storyText:
          'Sampai di Warung Ibu Nani! Emak berpesan membeli 1/2 bagian kue bolu pandan. Pilih potongannya lalu masukkan ke keranjang.',
        visualKind: 'cake',
        itemName: 'Kue Bolu Pandan',
        totalParts: 2,
        targetNumerator: 1,
        displayTargetLabel: '1/2',
        hintText: 'Kue dibagi menjadi 2 bagian sama besar. Ketuk 1 potong saja untuk 1/2.',
        conceptLabel: 'Pecahan 1/2',
      },
      {
        id: 'pagi-4',
        type: 'fraction',
        sceneTitle: 'Warung Ibu Nani: Martabak Manis',
        storyText:
          'Emak juga ingin 3/4 loyang martabak cokelat untuk dimakan bersama di rumah. Ketuk potongan martabak yang dibutuhkan!',
        visualKind: 'martabak',
        itemName: 'Martabak Cokelat',
        totalParts: 4,
        targetNumerator: 3,
        displayTargetLabel: '3/4',
        hintText: 'Angka di atas (pembilang) adalah 3. Pilih 3 dari 4 potongan martabak.',
        conceptLabel: 'Pecahan 3/4',
      },
    ],
  },
  {
    id: 'siang',
    orderNumber: '02',
    title: 'Siang Ceria',
    subtitle: 'Dua Langkah Bilangan Bulat & Takaran Pecahan',
    gradeHint: 'Latihan dua langkah (Kelas 4–5 SD)',
    description:
      'Menghadapi dua kejadian berurutan di jalan kampung dan menakar sirup serta semangka di warung.',
    stickerId: 'stiker-siang',
    questions: [
      {
        id: 'siang-1',
        type: 'number_line',
        sceneTitle: 'Bertemu Teman Sebangku',
        storyText:
          'Kamu mulai dari batu -2. Temanmu mengajak jalan bareng maju +6 langkah, lalu kalian mundur -1 langkah untuk melihat kupu-kupu. Di mana posisimu sekarang?',
        characterEmoji: 'Dua Langkah',
        minRange: -8,
        maxRange: 8,
        startPos: -2,
        delta1: 6,
        delta2: -1,
        targetPos: 3,
        hintText: 'Hitung bertahap: -2 + 6 = +4, lalu +4 - 1 = +3.',
        conceptLabel: 'Penjumlahan & Pengurangan',
      },
      {
        id: 'siang-2',
        type: 'thermometer',
        sceneTitle: 'Kulkas Minuman Ibu Nani',
        storyText:
          'Hari ini udara hangat! Ibu Nani membuka lemari es. Es Sirup Melon bersuhu -2°C, sedangkan Es Lilin Kacang Hijau bersuhu -6°C. Mana yang lebih dingin?',
        items: [
          {
            id: 'es-melon',
            name: 'Es Sirup Melon',
            temp: -2,
            description: 'Sejuk menyegarkan',
          },
          {
            id: 'es-lilin',
            name: 'Es Lilin Kacang Hijau',
            temp: -6,
            description: 'Beku lebih dalam',
          },
        ],
        correctItemId: 'es-lilin',
        comparisonRule: 'colder',
        hintText: 'Pada bilangan negatif, semakin jauh ke bawah dari 0°C, suhunya semakin dingin (-6 < -2).',
        conceptLabel: 'Membandingkan Bilangan Negatif',
      },
      {
        id: 'siang-3',
        type: 'fraction',
        sceneTitle: 'Takaran Sirup Melati',
        storyText:
          'Ibu Nani menuang sirup ke gelas ukur yang punya 5 garis takar. Emak minta 3/5 gelas sirup manis. Ketuk garis ke-3 dari bawah untuk mengisi gelas!',
        visualKind: 'jar',
        itemName: 'Gelas Sirup Melati',
        totalParts: 5,
        targetNumerator: 3,
        displayTargetLabel: '3/5',
        hintText: 'Gelas terbagi menjadi 5 bagian. Isi sebanyak 3 bagian dari bawah.',
        conceptLabel: 'Pecahan pada Gelas Ukur',
      },
      {
        id: 'siang-4',
        type: 'fraction',
        sceneTitle: 'Semangka Segar Pak Tani',
        storyText:
          'Semangka segar sudah dipotong menjadi 6 bagian sama besar. Emak berpesan ambil 4/6 bagian saja untuk camilan sore.',
        visualKind: 'watermelon',
        itemName: 'Semangka Merah',
        totalParts: 6,
        targetNumerator: 4,
        displayTargetLabel: '4/6',
        hintText: 'Pilih tepat 4 potong dari 6 potong semangka yang tersedia.',
        conceptLabel: 'Pecahan Bagian per Enam',
      },
    ],
  },
  {
    id: 'sore',
    orderNumber: '03',
    title: 'Sore Rindang',
    subtitle: 'Garis Bilangan (-10 s.d. +10) & Penjumlahan Pecahan',
    gradeHint: 'Pecahan senilai & penjumlahan (Kelas 5 SD)',
    description:
      'Suasana sore yang sejuk. Menjumlahkan langkah bilangan negatif, menemukan pecahan senilai, dan menggabung takaran.',
    stickerId: 'stiker-sore',
    questions: [
      {
        id: 'sore-1',
        type: 'number_line',
        sceneTitle: 'Mengambil Topi Tertiup Angin',
        storyText:
          'Posisi awalmu di batu +3. Angin sore meniup topimu ke belakang sehingga kamu mundur -7 langkah, lalu mundur lagi -2 langkah untuk memungut bunga kamboja.',
        characterEmoji: 'Mundur Berturut',
        minRange: -10,
        maxRange: 10,
        startPos: 3,
        delta1: -7,
        delta2: -2,
        targetPos: -6,
        hintText: 'Dari +3 mundur 7 ke -4, lalu mundur lagi 2 langkah ke kiri menjadi -6.',
        conceptLabel: 'Operasi Bilangan Negatif',
      },
      {
        id: 'sore-2',
        type: 'fraction',
        sceneTitle: 'Pecahan Senilai di Meja Kue',
        storyText:
          'Ibu Nani memotong kue bolu menjadi 6 potong sama besar. Jika Emak meminta kue yang nilainya sama dengan 1/2 loyang, berapa potong yang harus kamu ambil?',
        visualKind: 'cake',
        itemName: 'Kue Bolu Senilai',
        totalParts: 6,
        targetNumerator: 3,
        displayTargetLabel: '3/6 (senilai 1/2)',
        equivalentContext: {
          baseNum: 1,
          baseDen: 2,
        },
        hintText: 'Setengah dari 6 potong adalah 3 potong, karena 1/2 = 3/6.',
        conceptLabel: 'Pecahan Senilai',
      },
      {
        id: 'sore-3',
        type: 'fraction',
        sceneTitle: 'Menggabung Takaran Gula Cair',
        storyText:
          'Untuk resep Emak, tuang 1/4 gelas gula cair terlebih dahulu, lalu tambah 2/4 gelas lagi. Berapa total bagian yang ada di gelas ukur sekarang?',
        visualKind: 'jar',
        itemName: 'Gelas Takar Gula',
        totalParts: 4,
        targetNumerator: 3,
        displayTargetLabel: '1/4 + 2/4 = 3/4',
        additionContext: {
          firstNum: 1,
          secondNum: 2,
        },
        hintText: 'Penyebutnya sama (4), jadi tinggal menjumlahkan pembilangnya: 1 + 2 = 3 bagian (3/4).',
        conceptLabel: 'Penjumlahan Pecahan',
      },
      {
        id: 'sore-4',
        type: 'number_line',
        sceneTitle: 'Bergegas Pulang Sebelum Senja',
        storyText:
          'Kamu berada di batu -5. Ibu Nani melambai sambil memberi semangat! Kamu berjalan maju +9 langkah, lalu maju lagi +3 langkah.',
        characterEmoji: 'Pulang Ceria',
        minRange: -10,
        maxRange: 10,
        startPos: -5,
        delta1: 9,
        delta2: 3,
        targetPos: 7,
        hintText: 'Dari -5 maju 9 langkah melewati 0 menuju +4, lalu tambah 3 menjadi +7.',
        conceptLabel: 'Melintasi Nol ke Positif',
      },
    ],
  },
  {
    id: 'jagoan',
    orderNumber: '04',
    title: 'Jagoan Emak',
    subtitle: 'Tantangan Lengkap (-12 s.d. +12) & Pecahan Perdelapan',
    gradeHint: 'Tantangan mahir (Kelas 5–6 SD)',
    description:
      'Misi lengkap membantu Emak belanja sore: membandingkan suhu beku, jarak garis bilangan jauh, dan pecahan perdelapan.',
    stickerId: 'stiker-jagoan',
    questions: [
      {
        id: 'jagoan-1',
        type: 'number_line',
        sceneTitle: 'Jembatan Bambu Kampung',
        storyText:
          'Berangkat dari posisi +6, kamu mundur -11 langkah karena lupa membawa tas anyaman, kemudian berjalan maju lagi +8 langkah ke warung.',
        characterEmoji: 'Misi Lengkap',
        minRange: -12,
        maxRange: 12,
        startPos: 6,
        delta1: -11,
        delta2: 8,
        targetPos: 3,
        hintText: 'Langkah 1: +6 - 11 = -5. Langkah 2: -5 + 8 = +3.',
        conceptLabel: 'Campuran Bilangan Bulat',
      },
      {
        id: 'jagoan-2',
        type: 'thermometer',
        sceneTitle: 'Lemari Beku Es Krim',
        storyText:
          'Di lemari es bagian atas, Es Krim Durian bersuhu -8°C sedangkan Es Krim Vanila bersuhu -5°C. Ibu Nani mencari yang suhunya lebih hangat di antara keduanya.',
        items: [
          {
            id: 'durian',
            name: 'Es Krim Durian',
            temp: -8,
            description: 'Sangat beku',
          },
          {
            id: 'vanila',
            name: 'Es Krim Vanila',
            temp: -5,
            description: 'Sedikit lebih lembut',
          },
        ],
        correctItemId: 'vanila',
        comparisonRule: 'warmer',
        hintText: 'Pada termometer, angka -5 terletak lebih tinggi (lebih dekat ke 0) dibanding -8, jadi -5°C lebih hangat.',
        conceptLabel: 'Perbandingan Suhu Negatif',
      },
      {
        id: 'jagoan-3',
        type: 'fraction',
        sceneTitle: 'Loyang Martabak Spesial 8 Potong',
        storyText:
          'Martabak spesial dipotong menjadi 8 bagian. Ambil 2/8 untuk adik, lalu tambah 3/8 untuk Emak dan Ayah. Berapa total potong martabak yang kamu ambil?',
        visualKind: 'martabak',
        itemName: 'Martabak Spesial',
        totalParts: 8,
        targetNumerator: 5,
        displayTargetLabel: '2/8 + 3/8 = 5/8',
        additionContext: {
          firstNum: 2,
          secondNum: 3,
        },
        hintText: '2 bagian ditambah 3 bagian sama dengan 5 bagian dari 8 total potongan (5/8).',
        conceptLabel: 'Penjumlahan Perdelapan',
      },
      {
        id: 'jagoan-4',
        type: 'fraction',
        sceneTitle: 'Pecahan Senilai Gelas Sirup',
        storyText:
          'Ibu Nani memakai gelas ukur dengan 8 garis takar. Emak berpesan membeli sirup sebanyak 3/4 gelas. Berapa garis (perdelapan) yang harus diisi agar sama dengan 3/4?',
        visualKind: 'jar',
        itemName: 'Gelas Takar 8 Garis',
        totalParts: 8,
        targetNumerator: 6,
        displayTargetLabel: '6/8 (senilai 3/4)',
        equivalentContext: {
          baseNum: 3,
          baseDen: 4,
        },
        hintText: 'Kalikan pembilang dan penyebut 3/4 dengan 2: (3×2)/(4×2) = 6/8. Isi hingga garis ke-6!',
        conceptLabel: 'Pecahan Senilai Lanjutan',
      },
    ],
  },
];

export const DEVELOPER_FACTS: DeveloperFact[] = [
  {
    id: 'fact-1',
    question: 'Kenapa game ini dibuat tenang tanpa timer?',
    answer: 'Supaya adik-adik bisa berpikir santai tanpa rasa panik!',
    funDetail:
      'Matematika itu seperti jalan-jalan pagi di kampung—tidak perlu terburu-buru, yang penting menikmati setiap langkahnya.',
  },
  {
    id: 'fact-2',
    question: 'Apa jajanan warung kesukaan Kak Aini?',
    answer: 'Martabak cokelat keju potong 8 & es sirup melati!',
    funDetail:
      'Setiap kali membagi martabak menjadi 8 potong sama rata bersama teman, sebenarnya kita sedang bermain pecahan lho!',
  },
  {
    id: 'fact-3',
    question: 'Kenapa ada kucing tidur di pinggir jalan?',
    answer: 'Si Oren adalah penjaga batu angka nol dan pengingat senyum.',
    funDetail:
      'Saat bertemu rintangan lucu di jalan, kita belajar menghitung mundur ke bilangan negatif dengan cara yang seru.',
  },
  {
    id: 'fact-4',
    question: 'Rahasia supaya cepat paham bilangan bulat & pecahan?',
    answer: 'Bayangkan batu pijakan untuk melangkah dan kue untuk dibagi!',
    funDetail:
      'Kalau angka dibayangkan sebagai benda nyata—seperti langkah kaki dan potongan kue—semuanya jadi jauh lebih mudah.',
  },
];
