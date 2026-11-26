import {
  CategoryMeta,
  GameModeMeta,
  QuestionDepth,
  SpecialQuestionType,
} from '../types';

export const CATEGORY_LIST: CategoryMeta[] = [
  {
    id: 'beyond-us',
    name: 'Beyond Us',
    indonesianSubtitle: 'Dinamika Kita & Bertumbuh',
    description:
      'Ngobrolin perubahan diri, hal yang kadang susah diomongin, ekspektasi vs realita, dan gimana kalian saling memahami.',
    primaryBg: '#713BFF',
    secondaryBg: '#FF4EB8',
    textColor: '#FFFFFF',
    badgeColor: '#FFE600',
    motif: 'editorial',
    stampLabel: 'REFLEKSI BERDUA',
  },
  {
    id: 'remember-when',
    name: 'Remember When',
    indonesianSubtitle: 'Memori & Cerita Bermakna',
    description:
      'Momen sederhana yang ternyata bermakna besar, kejadian nggak terduga, dan detail lama yang masih nempel.',
    primaryBg: '#FFE600',
    secondaryBg: '#FF7A00',
    textColor: '#171717',
    badgeColor: '#FF4EB8',
    motif: 'polaroid',
    stampLabel: 'KILAS BALIK',
  },
  {
    id: 'what-if',
    name: 'What If?',
    indonesianSubtitle: 'Dilema & Eksperimen Pikiran',
    description:
      'Pilihan sulit, skenario hipotetis, dan pertanyaan "bagaimana jika" yang mancing alasan serta sudut pandang baru.',
    primaryBg: '#2676FF',
    secondaryBg: '#00DDAA',
    textColor: '#FFFFFF',
    badgeColor: '#FFE600',
    motif: 'whimsy',
    stampLabel: 'DILEMA SERU',
  },
  {
    id: 'late-night-talks',
    name: 'Late Night Talks',
    indonesianSubtitle: 'Pikiran & Makna Hidup',
    description:
      'Identitas diri, ketakutan sehari-hari, tekanan sosial, arti cukup, dan hal-hal yang sering muncul di kepala malam hari.',
    primaryBg: '#171717',
    secondaryBg: '#713BFF',
    textColor: '#FFFFFF',
    badgeColor: '#00DDAA',
    motif: 'night',
    stampLabel: 'JAM 12 MALAM',
  },
  {
    id: 'no-context',
    name: 'No Context',
    indonesianSubtitle: 'Humor Absurd & Debat Receh',
    description:
      'Situasi paling random, pilihan konyol dengan argumen serius, dan imajinasi absurd yang langsung bikin ketawa.',
    primaryBg: '#FF3B30',
    secondaryBg: '#FFE600',
    textColor: '#FFFFFF',
    badgeColor: '#FFE600',
    motif: 'loud',
    stampLabel: 'ABSURD TOTAL',
  },
  {
    id: 'someday',
    name: 'Someday',
    indonesianSubtitle: 'Masa Depan & Gaya Hidup',
    description:
      'Tujuan pribadi, pengalaman yang pengin dicoba sekali seumur hidup, tempat pulang impian, dan versi 5 tahun lagi.',
    primaryBg: '#00DDAA',
    secondaryBg: '#2676FF',
    textColor: '#171717',
    badgeColor: '#FFFFFF',
    motif: 'travel',
    stampLabel: 'BUCKET LIST',
  },
  {
    id: 'little-things',
    name: 'Little Things',
    indonesianSubtitle: 'Detail Rutinitas & Perhatian',
    description:
      'Kebiasaan mikro tanpa sadar, perhatian kecil yang sering disepelekan, dan hal sederhana yang ngubah mood.',
    primaryBg: '#FF7A00',
    secondaryBg: '#FFE600',
    textColor: '#171717',
    badgeColor: '#FFFFFF',
    motif: 'daily',
    stampLabel: 'DETAIL HARIAN',
  },
  {
    id: 'how-well',
    name: 'How Well Do You Know Me?',
    indonesianSubtitle: 'Prediksi Pikiran Pasangan',
    description:
      'Tebak cara berpikir, reaksi dalam situasi sulit, kebiasaan tersembunyi, dan keputusan pasanganmu.',
    primaryBg: '#FF4EB8',
    secondaryBg: '#FFE600',
    textColor: '#171717',
    badgeColor: '#FFFFFF',
    motif: 'quiz',
    stampLabel: 'TEBAK PERSPEKTIF',
  },
];

export const CATEGORY_MAP: Record<string, CategoryMeta> = Object.fromEntries(
  CATEGORY_LIST.map((cat) => [cat.id, cat])
);

export const GAME_MODES: GameModeMeta[] = [
  {
    id: 'take-turns',
    name: 'Take Turns',
    tagline: 'Giliran sesuai lemparan koin',
    description:
      'Setiap ronde lempar koin: HEADS untuk pemain pertama, TAILS untuk pemain kedua. Yang kena giliran jawab duluan!',
    bgColor: '#FF4EB8',
    textColor: '#171717',
    accentColor: '#FFE600',
  },
  {
    id: 'both-answer',
    name: 'Both Answer',
    tagline: 'Penjawab utama + diskusi bebas',
    description:
      'Koin memilih satu penjawab utama ronde ini, sementara pasangan boleh ikut menanggapi secara sukarela.',
    bgColor: '#2676FF',
    textColor: '#FFFFFF',
    accentColor: '#00DDAA',
  },
  {
    id: 'random-mix',
    name: 'Random Mix',
    tagline: 'Campur aduk penuh kejutan',
    description:
      'Kombinasi liar pertanyaan ringan, dilema, refleksi, dan pertanyaan custom yang kamu aktifkan.',
    bgColor: '#FFE600',
    textColor: '#171717',
    accentColor: '#FF3B30',
  },
  {
    id: 'deep-talk',
    name: 'Deep Talk',
    tagline: 'Obrolan reflektif & bermakna',
    description:
      'Fokus pada pertanyaan THOUGHTFUL & DEEP yang memancing cerita, sudut pandang, dan pemikiran mendalam.',
    bgColor: '#713BFF',
    textColor: '#FFFFFF',
    accentColor: '#00DDAA',
  },
  {
    id: 'quick-talk',
    name: 'Quick Talk',
    tagline: 'Ringan, spontan, langsung ngalir',
    description:
      'Pertanyaan LIGHT dan cepat yang seru buat pemanasan, sambil makan, atau di tengah perjalanan.',
    bgColor: '#00DDAA',
    textColor: '#171717',
    accentColor: '#FFE600',
  },
];

export const SPECIAL_TYPE_INFO: Record<
  SpecialQuestionType,
  {label: string; instruction: string; color: string; textColor: string}
> = {
  SOLO_TURN: {
    label: 'SOLO TURN',
    instruction:
      'Giliran pemain yang terpilih di koin untuk menjawab duluan.',
    color: '#FFE600',
    textColor: '#171717',
  },
  BOTH_ANSWER: {
    label: 'BOTH ANSWER',
    instruction:
      'Kalian berdua jawab bergantian! Mulai dari pemain yang kena giliran koin.',
    color: '#2676FF',
    textColor: '#FFFFFF',
  },
  GUESS_PARTNER: {
    label: 'GUESS YOUR PARTNER',
    instruction:
      'Pemain yang terpilih menebak dulu jawaban pasangannya, lalu cocokkan dengan jawaban asli!',
    color: '#FF4EB8',
    textColor: '#171717',
  },
  DOUBLE_TROUBLE: {
    label: 'DOUBLE TROUBLE',
    instruction:
      'Diskusi singkat berdua dan cari satu kesepakatan jawaban bersama!',
    color: '#FF7A00',
    textColor: '#171717',
  },
  FOLLOW_UP: {
    label: 'BONUS FOLLOW-UP',
    instruction:
      'Setelah jawab pertanyaan utama, wajib buka pertanyaan lanjutan biar makin dalam!',
    color: '#00DDAA',
    textColor: '#171717',
  },
};

export const DEPTH_LEVEL_INFO: Record<
  QuestionDepth,
  {label: string; desc: string; bg: string; text: string}
> = {
  LIGHT: {
    label: 'LIGHT',
    desc: 'Ringan & seru buat pemanasan',
    bg: '#00DDAA',
    text: '#171717',
  },
  THOUGHTFUL: {
    label: 'THOUGHTFUL',
    desc: 'Mancing cerita & alasan lebih panjang',
    bg: '#FFE600',
    text: '#171717',
  },
  DEEP: {
    label: 'DEEP',
    desc: 'Reflektif & buka perspektif baru (boleh dilewati)',
    bg: '#713BFF',
    text: '#FFFFFF',
  },
};

export const CUSTOM_PALETTE_OPTIONS = [
  {name: 'Electric Yellow', bg: '#FFE600', secondary: '#FFFFFF'},
  {name: 'Hot Pink', bg: '#FF4EB8', secondary: '#FFFFFF'},
  {name: 'Neon Mint', bg: '#00DDAA', secondary: '#FFFFFF'},
  {name: 'Bright Orange', bg: '#FF7A00', secondary: '#FFE600'},
  {name: 'Electric Blue', bg: '#2676FF', secondary: '#00DDAA'},
  {name: 'Ultra Purple', bg: '#713BFF', secondary: '#FFE600'},
];
