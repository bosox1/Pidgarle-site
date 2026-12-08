export const MEMBERS = [
  {
    num: '01',
    name: 'Михайло',
    lastName: 'Іванович',
    role: 'Вокал · Гітара',
    ig: 'https://www.instagram.com/_mike_lu_/',
    handle: '@_mike_lu_',
  },
  {
    num: '02',
    name: 'Богдан',
    lastName: 'Любомирович',
    role: 'Бас гітара',
    ig: 'https://www.instagram.com/jackie__jonson/',
    handle: '@jackie__jonson',
  },
  {
    num: '03',
    name: 'Юрій',
    lastName: 'Іванович',
    role: 'Синти · Клавіші · Муз. директор',
    ig: 'https://www.instagram.com/dj_potichok/',
    handle: '@dj_potichok',
  },
  {
    num: '04',
    name: 'Роман',
    lastName: 'Сергійович',
    role: 'Барабани · Перкусія',
    ig: 'https://www.instagram.com/bereznevym/',
    handle: '@bereznevym',
  },
]

export const RELEASES = [
  {
    id: 1,
    title: 'Механізатори',
    year: '2026',
    type: 'EP',
    status: 'coming_soon', // змінити на 'released' коли вийде
    url: null,             // додати посилання на Spotify/Bandcamp
  },
]

// Додавати концерти сюди коли з'являться
export const SHOWS = []

export const SOCIALS = {
  instagram: 'https://www.instagram.com/pidgarle/',
  bandcamp:  null,
  spotify:   null,
  youtube:   null,
  email:     'pidgarle@gmail.com',
}

// Фотогалерея (блок між Marquee і About)
// Файли лежать у public/photos/: <file>-800.webp (сітка) і <file>-1600.webp (на весь екран)
// layout: 'big' (3×2) | 'feature' (2×2) | 'wide' (2×1) | 'tall' (1×2) | 'cell' (1×1) — на десктопі, колонок 4
// pos: куди «дивиться» кадр, якщо його обрізає сітка (CSS object-position)
export const PHOTO_CREDIT = {
  handle: '@d_petryna_ph',
  url:    'https://www.instagram.com/d_petryna_ph/',
}

export const PHOTOS = [
  { file: 'band-live',       layout: 'big',     pos: 'center 60%', alt: 'Підґарлє на сцені в повному складі, червоне світло' },
  { file: 'drums-red',       layout: 'tall',    pos: 'center',     alt: 'Барабанщик за установкою' },
  { file: 'vocal-closeup',   layout: 'wide',    pos: 'center 15%', alt: 'Вокаліст із гітарою біля мікрофона, позаду гурт' },
  { file: 'bass-and-guitar', layout: 'wide',    pos: 'center 45%', alt: 'Бас і гітара грають пліч-о-пліч' },
  { file: 'vocal-horns',     layout: 'feature', pos: 'center',     alt: 'Вокаліст показує «козу» перед мікрофоном' },
  { file: 'dancer-robe',     layout: 'tall',    pos: 'center',     alt: 'Чоловік у шовковому халаті танцює біля сцени' },
  { file: 'synth-vocal',     layout: 'cell',    pos: '55% center', alt: 'Клавішник співає за синтезаторами' },
  { file: 'drums-motion',    layout: 'cell',    pos: 'center 30%', alt: 'Барабанщик, палички в русі' },
  { file: 'bass-closeup',    layout: 'wide',    pos: 'center 35%', alt: 'Басист біля мікрофона' },
  { file: 'toast',           layout: 'wide',    pos: 'center 35%', alt: 'Тост із пляшкою під час виступу' },
  { file: 'synths-wide',     layout: 'wide',    pos: 'center 45%', alt: 'Клавішник за синтезаторами Korg' },
  { file: 'synths-bokeh',    layout: 'wide',    pos: 'center 35%', alt: 'Клавішник за інструментами, розмитий мікрофон на передньому плані' },
]
