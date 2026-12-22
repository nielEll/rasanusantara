export const site = {
  name: 'Rasa Nusantara',
  tagline: 'Rasa Tradisi, Sensasi Masa Kini.',
  established: 2016,
  city: 'Jakarta',
  phoneDisplay: '+62 812 9000 2016',
  phoneHref: 'tel:+6281290002016',
  whatsapp: '6281290002016',
  email: 'halo@rasanusantara.id',
  address: 'Jl. Kemang Raya No. 27, Jakarta Selatan 12730',
  instagram: 'https://instagram.com/rasanusantara.id',
  instagramHandle: '@rasanusantara.id',
  hours: 'Selasa – Minggu, 11.00 – 22.00',
  closed: 'Senin tutup',
}

export function waLink(
  message = 'Halo Rasa Nusantara, saya ingin bertanya tentang menu dan reservasi.',
) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}

export const navLinks = [
  { label: 'Beranda', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: '3D', href: '#showcase' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'Kontak', href: '#kontak' },
]
