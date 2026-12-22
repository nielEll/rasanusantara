export const menu = [
  {
    id: 'rendang-nusantara',
    name: 'Rendang Nusantara',
    category: 'Andalan · Dimasak perlahan',
    price: 68000,
    badge: 'Paling dicari',
    image: 'menu-rendang',
    alt: 'Rendang daging berwarna cokelat pekat di atas daun pisang dengan hiasan cabai merah',
    description:
      'Daging sapi pilihan dimasak 12 jam bersama 17 rempah hingga kuahnya pekat dan menghitam.',
    longDescription:
      'Kami memulai rendang dari kelapa sangrai dan cabai keriting yang ditumbuk di pagi hari. Daging sapi has dalam kemudian dimasak perlahan dalam kuali besi selama 12 jam — tanpa jalan pintas — sampai bumbu meresap ke setiap serat dan kuahnya berubah menjadi lapisan gelap yang kaya.',
    ingredients: ['Daging sapi has dalam', 'Kelapa sangrai', 'Cabai keriting', 'Serai', 'Daun jeruk purut'],
    note: 'Paling nikmat disantap bersama nasi hangat dan kerupuk kulit.',
    spice: 'Pedas sedang',
  },
  {
    id: 'nasi-bakar-ayam',
    name: 'Nasi Bakar Ayam',
    category: 'Dari dapur · Bakar arang',
    price: 52000,
    badge: 'Favorit siang',
    image: 'menu-nasi-bakar',
    imagePosition: '50% 62%',
    alt: 'Nasi dan ayam bakar disajikan di atas daun pisang dengan sambal dan lalapan',
    description:
      'Nasi gurih dalam balutan daun pisang, ayam kampung suwir, sambal ijo, dan kemangi segar.',
    longDescription:
      'Nasi dimasak dengan kaldu ayam kampung dan santan encer, lalu dibungkus daun pisang bersama ayam suwir berbumbu, sambal ijo, dan kemangi. Dibakar sebentar di atas arang agar daunnya memberi aroma asap yang khas dan nasi tetap lembut di dalam.',
    ingredients: ['Beras pandan wangi', 'Ayam kampung', 'Sambal ijo', 'Kemangi', 'Daun pisang'],
    note: 'Buka bungkusnya selagi hangat, aroma daun pisang adalah bagian dari rasanya.',
    spice: 'Pedas ringan',
  },
  {
    id: 'sate-ayam-rempah',
    name: 'Sate Ayam Rempah',
    category: 'Dari arang · Asap kelapa',
    price: 48000,
    badge: null,
    image: 'menu-sate',
    alt: 'Sate ayam bakar berwarna keemasan di atas panggangan arang dengan asap tipis',
    description:
      'Lima tusuk sate ayam bakaran arang, bumbu kacang sangrai, dan acar bawang yang segar.',
    longDescription:
      'Potongan paha ayam dimarinasi semalaman dengan ketumbar, kunyit, dan gula aren. Setiap tusuk dibakar di atas arang kelapa sambil diolesi bumbu kacang sangrai. Disajikan dengan acar bawang, lontong, dan sambal kecap yang dibuat harian.',
    ingredients: ['Paha ayam', 'Bumbu kacang sangrai', 'Ketumbar', 'Kunyit', 'Gula aren'],
    note: 'Dibakar per porsi saat dipesan, tidak disimpan di penghangat.',
    spice: 'Pedas manis',
  },
  {
    id: 'es-kopi-gula-aren',
    name: 'Es Kopi Gula Aren',
    category: 'Minuman · Andalan',
    price: 32000,
    badge: 'Penutup terbaik',
    image: 'menu-kopi',
    alt: 'Es kopi susu dengan gula aren dalam gelas kaca di atas meja kayu',
    description:
      'Espresso single origin Gayo, susu segar, dan gula aren cair. Manis yang tidak menutupi kopi.',
    longDescription:
      'Kami memakai arabika Gayo yang diseduh sebagai espresso, lalu menambahkan susu segar dingin dan gula aren yang kami cairkan sendiri setiap pagi. Rasanya bulat: pahit kopi yang bersih, manis aren yang dalam, dan tekstur susu yang ringan.',
    ingredients: ['Espresso Gayo', 'Susu segar', 'Gula aren', 'Es batu'],
    note: 'Bisa dibuat tanpa es atau dengan susu oat, beri tahu barista kami.',
    spice: null,
  },
]

export const showcaseDishes = [
  {
    key: 'rendang',
    label: 'Rendang',
    name: 'Rendang Nusantara',
    price: 68000,
    description:
      'Daging sapi, kelapa sangrai, dan 17 rempah. Dimasak 12 jam sampai gelap dan dalam.',
    detail: 'Tiap kuali hanya untuk 24 porsi, supaya bumbu tidak pernah terburu-buru.',
    fact: 'Rendang pertama kami matang pukul 04.10 — sebelum dapur dibuka.',
    ingredients: ['Sapi has dalam', 'Kelapa sangrai', 'Cabai', 'Serai'],
  },
  {
    key: 'sate',
    label: 'Sate',
    name: 'Sate Ayam Rempah',
    price: 48000,
    description:
      'Paha ayam yang dimarinasi semalaman, dibakar di atas arang kelapa, disiram bumbu kacang sangrai.',
    detail: 'Marinasi 14 jam membuat bumbu masuk hingga ke serat terdalam.',
    fact: 'Arang kelapa kami beri sedikit serai kering untuk aroma asap yang lebih wangi.',
    ingredients: ['Paha ayam', 'Bumbu kacang', 'Ketumbar', 'Gula aren'],
  },
  {
    key: 'coffee',
    label: 'Es Kopi',
    name: 'Es Kopi Gula Aren',
    price: 32000,
    description:
      'Espresso arabika Gayo, susu segar, dan gula aren cair yang dibuat sendiri setiap pagi.',
    detail: 'Diseduh pada 92°C, lalu didinginkan cepat untuk menjaga kejernihan rasa.',
    fact: 'Gula aren kami datang dari petani di Banten dengan satu catatan rasa: karamele.',
    ingredients: ['Arabika Gayo', 'Susu segar', 'Gula aren', 'Es'],
  },
]

export function formatRupiah(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value)
}
