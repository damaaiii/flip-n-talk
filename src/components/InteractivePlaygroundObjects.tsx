import React, {useState} from 'react';
import {
  Sparkles,
  MailOpen,
  Mail,
  Dices,
  Box,
  Coins,
  KeyRound,
  Heart,
  X,
  ArrowRight,
  Shuffle,
  Award,
} from 'lucide-react';
import {QuestionItem} from '../types';
import {CATEGORY_LIST, DEPTH_LEVEL_INFO} from '../data/categories';
import {StickerHeart, StickerSmiley, StickerStar} from './Decorations';

export interface CollectibleStickerMeta {
  id: string;
  label: string;
  bg: string;
  hint: string;
}

export const COLLECTIBLE_STICKERS: CollectibleStickerMeta[] = [
  {id: 'star-hero', label: 'Bintang Kejutan', bg: '#FFE600', hint: 'Klik Bintang Mengambang'},
  {id: 'envelope-secret', label: 'Segel Rahasia', bg: '#FF4EB8', hint: 'Buka Amplop Misteri'},
  {id: 'dice-lucky', label: 'Dadu Kategori', bg: '#2676FF', hint: 'Kocok Dadu Interaktif'},
  {id: 'box-dare', label: 'Kotak Tantangan', bg: '#FF7A00', hint: 'Buka Mystery Box'},
  {id: 'char-buddy', label: 'Duo Karakter', bg: '#00DDAA', hint: 'Sentuh Karakter Hero'},
  {id: 'secret-key', label: 'Kunci Rahasia', bg: '#713BFF', hint: 'Temukan Tombol Rahasia'},
  {id: 'coin-flip', label: 'Koin Utama', bg: '#FFE600', hint: 'Klik Koin Pintasan'},
  {id: 'heart-spark', label: 'Stiker Koleksi', bg: '#FF3B30', hint: 'Sentuh Stiker Hati'},
];

const STAR_SURPRISES = [
  {
    type: 'MINI TRIVIA',
    text: 'Tahukah kamu? Pasangan yang sering membahas topik imajinatif ("What If?") cenderung punya tingkat kepuasan obrolan 2× lebih tinggi!',
  },
  {
    type: 'MINI PROMPT',
    text: 'Spontan 15 detik: Sebutin satu hal kecil dari pasanganmu hari ini yang bikin kamu bersyukur!',
  },
  {
    type: 'PESAN KEJUTAN',
    text: 'Reminder buat kalian: nggak harus nunggu momen spesial buat ngobrol hangat. Malam ini cukup!',
  },
  {
    type: 'MINI PROMPT',
    text: 'Tebak cepat! Tanpa mikir lama, siapa di antara kalian yang paling gampang ketawa di situasi serius?',
  },
];

const BOX_CHALLENGES = [
  'Tantangan 30 Detik: Ceritain satu kejadian konyol minggu ini dengan ekspresi super serius tanpa boleh senyum!',
  'Tantangan Kompak: Hitung 1-2-3 lalu sebutin satu tempat makan yang paling pengin kalian datengin minggu ini. Sama nggak?',
  'Tantangan Tatap Mata: Saling pandang 10 detik sambil kasih 1 pujian spesifik yang belum pernah diucapin bulan ini!',
  'Tantangan Tebak Lagu: Satu orang bersenandung 5 detik lagu random, pasangannya tebak judulnya!',
  'Tantangan Pindah Tempat: Tuker posisi duduk kalian sekarang buat 3 pertanyaan berikutnya biar sudut pandangnya baru!',
];

// 1. FLOATING INTERACTIVE STAR
export const FloatingInteractiveStar: React.FC<{
  onCollect: (id: string) => void;
  onPlaySound?: () => void;
}> = ({onCollect, onPlaySound}) => {
  const [popupMsg, setPopupMsg] = useState<{type: string; text: string} | null>(
    null
  );
  const [spinCount, setSpinCount] = useState(0);

  const handleClick = () => {
    const pick =
      STAR_SURPRISES[Math.floor(Math.random() * STAR_SURPRISES.length)];
    setPopupMsg(pick);
    setSpinCount((s) => s + 1);
    onCollect('star-hero');
    onPlaySound?.();
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        title="Klik bintang untuk kejutan!"
        aria-label="Bintang kejutan interaktif"
        className="group relative cursor-pointer transition-transform hover:scale-115 active:scale-90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ink rounded-full"
        style={{
          transform: `rotate(${spinCount * 45}deg)`,
          transition: 'transform 340ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <StickerStar className="w-12 h-12 sm:w-14 sm:h-14 drop-shadow-[3px_3px_0_#171717]" />
        <span className="sr-only">Klik bintang kejutan</span>
      </button>

      {popupMsg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="game-card-lg animate-pop-in w-full max-w-md rounded-[28px] bg-eyellow p-6 text-ink">
            <div className="flex items-start justify-between gap-3">
              <span className="rounded-lg border-2 border-ink bg-white px-3 py-1 text-xs font-extrabold">
                ★ {popupMsg.type}
              </span>
              <button
                type="button"
                onClick={() => setPopupMsg(null)}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl border-2 border-ink bg-white cursor-pointer"
                aria-label="Tutup pesan bintang"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="mt-4 font-display text-xl font-extrabold leading-snug">
              {popupMsg.text}
            </p>
            <p className="mt-3 text-xs font-bold text-ink/75">
              Stiker “Bintang Kejutan” masuk koleksimu!
            </p>
          </div>
        </div>
      )}
    </>
  );
};

// 2. MYSTERY ENVELOPE
export const MysteryEnvelopeWidget: React.FC<{
  allQuestions: QuestionItem[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onCollect: (id: string) => void;
  onPlaySound?: () => void;
}> = ({
  allQuestions,
  favorites,
  onToggleFavorite,
  onCollect,
  onPlaySound,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [secretQ, setSecretQ] = useState<QuestionItem | null>(null);

  const openEnvelope = () => {
    const deepOrThoughtful = allQuestions.filter(
      (q) => q.depth !== 'LIGHT' && q.id !== secretQ?.id
    );
    const pool = deepOrThoughtful.length > 0 ? deepOrThoughtful : allQuestions;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    setSecretQ(picked);
    setIsOpen(true);
    onCollect('envelope-secret');
    onPlaySound?.();
  };

  return (
    <div className="game-card-lg rounded-[30px] bg-hpink p-6 sm:p-7 text-ink relative overflow-hidden">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="rounded-lg border-2 border-ink bg-eyellow px-3 py-1 text-xs font-extrabold">
          SECRET QUESTION
        </span>
        {isOpen ? (
          <MailOpen className="w-6 h-6 text-ink" />
        ) : (
          <Mail className="w-6 h-6 text-ink animate-wiggle" />
        )}
      </div>

      {!isOpen || !secretQ ? (
        <div className="space-y-4">
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
            Mystery Envelope
          </h3>
          <p className="text-sm font-bold text-ink/85">
            Di dalam amplop bersegel ini tersimpan satu pertanyaan rahasia yang
            belum terlihat sebelumnya. Berani buka?
          </p>
          <button
            type="button"
            onClick={openEnvelope}
            className="game-btn w-full min-h-[50px] px-5 py-3 rounded-2xl bg-eyellow text-ink font-display font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer"
          >
            <MailOpen className="w-5 h-5" />
            <span>BUKA AMPLOP RAHASIA</span>
          </button>
        </div>
      ) : (
        <div className="animate-pop-in space-y-4">
          <div className="rounded-2xl border-[2.5px] border-ink bg-white p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span
                className="px-2.5 py-0.5 rounded-md border border-ink text-[11px] font-extrabold"
                style={{
                  backgroundColor: DEPTH_LEVEL_INFO[secretQ.depth].bg,
                  color: DEPTH_LEVEL_INFO[secretQ.depth].text,
                }}
              >
                {secretQ.depth}
              </span>
              <button
                type="button"
                onClick={() => onToggleFavorite(secretQ.id)}
                aria-label="Simpan pertanyaan rahasia ke favorit"
                className={`min-h-[38px] min-w-[38px] rounded-xl border-2 border-ink flex items-center justify-center cursor-pointer ${
                  favorites.includes(secretQ.id) ? 'bg-hpink' : 'bg-white'
                }`}
              >
                <Heart
                  className="w-4 h-4 text-ink"
                  fill={favorites.includes(secretQ.id) ? '#171717' : 'none'}
                />
              </button>
            </div>
            <p className="font-display text-lg sm:text-xl font-extrabold text-ink leading-snug">
              “{secretQ.text}”
            </p>
          </div>
          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={openEnvelope}
              className="game-btn flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-eyellow text-ink font-display font-extrabold text-xs sm:text-sm cursor-pointer"
            >
              Buka Amplop Lain
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="game-btn min-h-[44px] px-4 py-2 rounded-xl bg-white text-ink font-display font-bold text-xs cursor-pointer"
            >
              Segel Lagi
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// 3. INTERACTIVE DICE (Spins and draws a random category!)
export const InteractiveDiceWidget: React.FC<{
  onOpenCategory: (categoryId: string) => void;
  onPlayCategory: (categoryId: string) => void;
  onCollect: (id: string) => void;
  onPlaySound?: () => void;
}> = ({onOpenCategory, onPlayCategory, onCollect, onPlaySound}) => {
  const [rolling, setRolling] = useState(false);
  const [rolledCat, setRolledCat] = useState<(typeof CATEGORY_LIST)[number] | null>(
    null
  );

  const handleRoll = () => {
    if (rolling) return;
    setRolling(true);
    onPlaySound?.();
    setTimeout(() => {
      const next =
        CATEGORY_LIST[Math.floor(Math.random() * CATEGORY_LIST.length)];
      setRolledCat(next);
      setRolling(false);
      onCollect('dice-lucky');
    }, 680);
  };

  return (
    <div className="game-card-lg rounded-[30px] bg-eblue p-6 sm:p-7 text-white relative">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="rounded-lg border-2 border-ink bg-nmint text-ink px-3 py-1 text-xs font-extrabold">
          UNDIAN KATEGORI
        </span>
        <span className="font-hand text-xl font-bold text-eyellow">
          Nggak usah bingung pilih!
        </span>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-5">
        <button
          type="button"
          onClick={handleRoll}
          disabled={rolling}
          aria-label="Kocok dadu kategori"
          className={`shrink-0 w-24 h-24 rounded-3xl border-[3.5px] border-ink bg-eyellow text-ink shadow-[5px_5px_0_#171717] flex flex-col items-center justify-center cursor-pointer hover:scale-105 transition-transform ${
            rolling ? 'animate-dice-roll' : ''
          }`}
        >
          <Dices className="w-10 h-10" />
          <span className="font-display text-[11px] font-extrabold mt-1">
            {rolling ? 'PUTAR...' : 'KOCOK!'}
          </span>
        </button>

        <div className="flex-1 text-center sm:text-left">
          {!rolledCat ? (
            <>
              <h3 className="font-display text-2xl font-extrabold">
                Interactive Dice
              </h3>
              <p className="text-sm font-medium text-white/90 mt-1">
                Klik dadu kuning di sebelah untuk mengundi kategori obrolan
                secara acak!
              </p>
            </>
          ) : (
            <div className="animate-pop-in">
              <p className="text-xs font-extrabold text-eyellow uppercase">
                Dadu memilihkan:
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold mt-0.5">
                {rolledCat.name}
              </h3>
              <p className="text-xs font-medium text-white/90 mt-1">
                {rolledCat.indonesianSubtitle}
              </p>
              <div className="mt-3 flex flex-wrap gap-2 justify-center sm:justify-start">
                <button
                  type="button"
                  onClick={() => onPlayCategory(rolledCat.id)}
                  className="game-btn min-h-[40px] px-3.5 py-1.5 rounded-xl bg-eyellow text-ink font-display font-extrabold text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Mainkan</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenCategory(rolledCat.id)}
                  className="game-btn min-h-[40px] px-3.5 py-1.5 rounded-xl bg-white text-ink font-display font-extrabold text-xs cursor-pointer"
                >
                  Intip Kartu
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// 4. MYSTERY BOX (Random light conversation dare/challenge)
export const MysteryBoxWidget: React.FC<{
  onCollect: (id: string) => void;
  onPlaySound?: () => void;
}> = ({onCollect, onPlaySound}) => {
  const [challenge, setChallenge] = useState<string | null>(null);
  const [shake, setShake] = useState(false);

  const openBox = () => {
    setShake(true);
    onPlaySound?.();
    setTimeout(() => {
      const pool = BOX_CHALLENGES.filter((c) => c !== challenge);
      const next = pool[Math.floor(Math.random() * pool.length)];
      setChallenge(next);
      setShake(false);
      onCollect('box-dare');
    }, 320);
  };

  return (
    <div className="game-card-lg rounded-[30px] bg-borange p-6 sm:p-7 text-ink">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="rounded-lg border-2 border-ink bg-white px-3 py-1 text-xs font-extrabold">
          MINI CHALLENGE
        </span>
        <Box
          className={`w-7 h-7 text-ink ${shake ? 'animate-dice-roll' : ''}`}
        />
      </div>

      <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
        Mystery Box
      </h3>

      {!challenge ? (
        <p className="mt-1.5 text-sm font-bold text-ink/85">
          Isinya tantangan percakapan ringan 30 detik biar suasana makin cair dan
          pecah!
        </p>
      ) : (
        <div className="animate-pop-in mt-3 rounded-2xl border-[2.5px] border-ink bg-white p-4 font-display text-base sm:text-lg font-extrabold text-ink">
          {challenge}
        </div>
      )}

      <button
        type="button"
        onClick={openBox}
        className="game-btn mt-4 w-full min-h-[48px] px-5 py-2.5 rounded-2xl bg-eyellow text-ink font-display font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
      >
        <Sparkles className="w-4 h-4" />
        <span>{challenge ? 'BUKA TANTANGAN LAIN' : 'BUKA MYSTERY BOX!'}</span>
      </button>
    </div>
  );
};

// 5. CLICKABLE COIN SHORTCUT OBJECT
export const CoinShortcutObject: React.FC<{
  onClick: () => void;
}> = ({onClick}) => (
  <button
    type="button"
    onClick={onClick}
    className="game-btn group flex items-center gap-3 rounded-full bg-eyellow px-5 py-3 text-ink cursor-pointer"
    aria-label="Pintasan cepat ke FLIP & TALK"
  >
    <div className="w-10 h-10 rounded-full border-[2.5px] border-ink bg-borange flex items-center justify-center transition-transform group-hover:rotate-180 duration-500">
      <Coins className="w-5 h-5 text-white" />
    </div>
    <div className="text-left pr-1">
      <span className="block text-[10px] font-extrabold uppercase tracking-wider text-ink/75">
        PINTASAN KOIN
      </span>
      <span className="block font-display text-sm font-extrabold">
        Gas FLIP &amp; TALK →
      </span>
    </div>
  </button>
);

// 6. SECRET DISCOVERY CORNER + STICKER COLLECTION TRACKER
export const SecretCornerAndCollection: React.FC<{
  collectedStickers: string[];
  onCollect: (id: string) => void;
  onOpenRandomModal: () => void;
  onPlaySound?: () => void;
}> = ({collectedStickers, onCollect, onOpenRandomModal, onPlaySound}) => {
  const [secretUnlocked, setSecretUnlocked] = useState(false);
  const [stickerColorIdx, setStickerColorIdx] = useState(0);
  const palette = ['#FF4EB8', '#FFE600', '#00DDAA', '#2676FF', '#FF7A00'];

  const handleHeartStickerTap = () => {
    setStickerColorIdx((i) => (i + 1) % palette.length);
    onCollect('heart-spark');
    onPlaySound?.();
  };

  const handleSecretButton = () => {
    setSecretUnlocked((prev) => !prev);
    onCollect('secret-key');
    onPlaySound?.();
  };

  return (
    <div className="game-card-lg rounded-[32px] bg-ink p-6 sm:p-8 text-white relative overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: Sticker Collection Tracker */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-lg border-2 border-white bg-upurple px-3 py-1 text-xs font-extrabold">
              STICKER HUNT · {collectedStickers.length}/{COLLECTIBLE_STICKERS.length}
            </span>
            {collectedStickers.length === COLLECTIBLE_STICKERS.length && (
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-eyellow">
                <Award className="w-4 h-4" />
                SEMUA STIKER TERKUMPUL!
              </span>
            )}
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
            Kumpulkan 8 Stiker Interaktif di Halaman Ini!
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {COLLECTIBLE_STICKERS.map((s) => {
              const found = collectedStickers.includes(s.id);
              return (
                <div
                  key={s.id}
                  className={`rounded-2xl border-2 px-3 py-2.5 transition-all ${
                    found
                      ? 'border-ink text-ink shadow-[3px_3px_0_#FFFFFF]'
                      : 'border-white/30 bg-white/10 text-white/75'
                  }`}
                  style={{backgroundColor: found ? s.bg : undefined}}
                >
                  <div className="font-display text-xs font-extrabold truncate">
                    {found ? `✓ ${s.label}` : `? ${s.label}`}
                  </div>
                  <div className="text-[10px] font-semibold opacity-85 mt-0.5 truncate">
                    {s.hint}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Interactive Sticker + Hidden Secret Corner */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center gap-4 rounded-3xl border-[2.5px] border-white/25 bg-white/10 p-5 text-center">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleHeartStickerTap}
              aria-label="Sentuh stiker hati untuk ganti warna dan koleksi"
              className="cursor-pointer transition-transform hover:scale-115 active:scale-90 active:rotate-12"
            >
              <StickerHeart
                className="w-14 h-14"
                fill={palette[stickerColorIdx]}
              />
            </button>

            <button
              type="button"
              onClick={onOpenRandomModal}
              aria-label="Sentuh stiker smiley untuk pertanyaan random"
              className="cursor-pointer transition-transform hover:scale-115 active:scale-90 active:-rotate-12"
            >
              <StickerSmiley className="w-14 h-14" fill="#FFE600" />
            </button>
          </div>

          <p className="text-xs font-bold text-white/85">
            Tap stiker hati buat ganti warna, tap smiley buat langsung buka pertanyaan random!
          </p>

          {/* Secret Corner Button */}
          <button
            type="button"
            onClick={handleSecretButton}
            className="min-h-[40px] px-3.5 py-1.5 rounded-xl border-2 border-eyellow bg-ink hover:bg-upurple text-eyellow text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <KeyRound className="w-3.5 h-3.5" />
            <span>{secretUnlocked ? 'Tutup Secret Corner' : 'Psst... Tombol Rahasia'}</span>
          </button>

          {secretUnlocked && (
            <div className="animate-pop-in rounded-2xl border-2 border-eyellow bg-eyellow p-3.5 text-ink text-xs font-extrabold text-left">
              <p>BONUS SECRET CORNER:</p>
              <p className="mt-1 font-medium">
                “Katakan satu hal tentang hari ini yang bikin kalian berdua bersyukur udah ketemu. Nggak boleh lebih dari 10 kata!”
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Reusable Quick Shuffle Pill for clickable chat triggers
export const QuickRandomBubbleButton: React.FC<{
  label: string;
  onClick: () => void;
  bg?: string;
}> = ({label, onClick, bg = '#00DDAA'}) => (
  <button
    type="button"
    onClick={onClick}
    className="game-btn inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-2xl font-display font-extrabold text-xs sm:text-sm text-ink cursor-pointer"
    style={{backgroundColor: bg}}
  >
    <Shuffle className="w-4 h-4" />
    <span>{label}</span>
  </button>
);
