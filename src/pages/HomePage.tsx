import React from 'react';
import {
  ArrowRight,
  CalendarDays,
  Coins,
  Heart,
  History,
  PenTool,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import {
  CustomCategory,
  CustomQuestion,
  GameSessionRecord,
  PageRoute,
  PlayersConfig,
  QuestionItem,
} from '../types';
import {CATEGORY_LIST, CATEGORY_MAP} from '../data/categories';
import {
  DoodleCurvedArrow,
  DoodleQuestionMark,
  RippedPaperDivider,
  StickerFlower,
  StickerHeart,
  StickerSmiley,
  TwoPlayersIllustration,
} from '../components/Decorations';
import {
  CoinShortcutObject,
  FloatingInteractiveStar,
  InteractiveDiceWidget,
  MysteryBoxWidget,
  MysteryEnvelopeWidget,
  QuickRandomBubbleButton,
  SecretCornerAndCollection,
} from '../components/InteractivePlaygroundObjects';
import {QuestionCard} from '../components/QuestionCard';
import {RandomQuestionPlayground} from '../components/RandomQuestionDrawer';
import {PWAInstallButton} from '../components/PWAInstallBanner';

interface HomePageProps {
  players: PlayersConfig;
  allQuestions: QuestionItem[];
  dailyQuestion: QuestionItem;
  favorites: string[];
  customQuestions: CustomQuestion[];
  customCategories: CustomCategory[];
  history: GameSessionRecord[];
  collectedStickers: string[];
  onCollectSticker: (id: string) => void;
  onNavigate: (route: PageRoute) => void;
  onStartFlipAndTalk: (opts?: {category?: string; favoritesOnly?: boolean}) => void;
  onOpenCategory: (categoryId: string) => void;
  onToggleFavorite: (id: string) => void;
  onOpenRandomModal: () => void;
  onPlaySound: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  players,
  allQuestions,
  dailyQuestion,
  favorites,
  customQuestions,
  customCategories,
  history,
  collectedStickers,
  onCollectSticker,
  onNavigate,
  onStartFlipAndTalk,
  onOpenCategory,
  onToggleFavorite,
  onOpenRandomModal,
  onPlaySound,
}) => {
  const hasPlayerNames = Boolean(
    players.player1.trim() && players.player2.trim()
  );

  const favoriteItems = allQuestions.filter((q) => favorites.includes(q.id));
  const dailyCat = CATEGORY_MAP[dailyQuestion.categoryId];

  return (
    <div className="space-y-12 sm:space-y-16 pb-10">
      {/* 1. HERO PLAYGROUND — ELECTRIC YELLOW + HIGH CONTRAST */}
      <section className="relative overflow-hidden pt-5 sm:pt-8 pb-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="game-card-lg relative rounded-[34px] bg-eyellow p-6 sm:p-10 lg:p-12 overflow-hidden">
            {/* Large Geometric Shapes */}
            <div
              className="w-56 h-56 rounded-full bg-hpink border-[3.5px] border-ink absolute -top-24 -right-16 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="w-28 h-28 rounded-3xl bg-nmint border-[3px] border-ink rotate-12 absolute -bottom-10 -left-8 pointer-events-none"
              aria-hidden="true"
            />

            {/* Clickable Floating Star */}
            <div className="absolute top-5 right-5 sm:top-7 sm:right-8 z-20 animate-float-slow">
              <FloatingInteractiveStar
                onCollect={onCollectSticker}
                onPlaySound={onPlaySound}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              {/* Left Bold Editorial Copy */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5 mb-4">
                  <span className="rounded-lg border-[2.5px] border-ink bg-ink px-3 py-1 text-xs font-extrabold text-eyellow -rotate-2 shadow-[3px_3px_0_#FF4EB8]">
                    KHUSUS BERDUA
                  </span>
                  <QuickRandomBubbleButton
                    label="OBROLAN RANDOM"
                    bg="#00DDAA"
                    onClick={onOpenRandomModal}
                  />
                  <span className="font-hand text-2xl font-bold text-upurple rotate-2">
                    LET&apos;S TALK!
                  </span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.03] tracking-tight text-ink text-balance">
                  BOSEN NGOBROLIN HAL YANG SAMA?{' '}
                  <span className="inline-block bg-upurple text-white px-3 py-0.5 rounded-2xl border-[3px] border-ink -rotate-1 shadow-[4px_4px_0_#171717]">
                    YUK, BUKA
                  </span>{' '}
                  <span className="font-serif italic text-cred underline decoration-ink decoration-4 underline-offset-4">
                    TOPIK BARU!
                  </span>
                </h1>

                <p className="mt-4 text-base sm:text-lg font-bold text-ink/90 max-w-xl leading-relaxed">
                  Taman bermain percakapan penuh kejutan buat kalian berdua!
                  Lempar koin, kocok dadu kategori, buka amplop rahasia, dan
                  temukan 320+ pertanyaan berbobot yang bikin obrolan ngalir
                  panjang.
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="mt-7 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => {
                      onCollectSticker('coin-flip');
                      onStartFlipAndTalk();
                    }}
                    className="game-btn min-h-[56px] px-7 py-3.5 rounded-2xl bg-cred text-white font-display font-extrabold text-base sm:text-lg flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap"
                  >
                    <Coins className="w-5 h-5" />
                    <span>AYO MAIN!</span>
                  </button>

                  <button
                    type="button"
                    onClick={onOpenRandomModal}
                    className="game-btn min-h-[56px] px-6 py-3.5 rounded-2xl bg-white text-ink font-display font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <Shuffle className="w-4 h-4" />
                    <span>AMBIL PERTANYAAN RANDOM</span>
                  </button>

                  <PWAInstallButton variant="prominent" />
                </div>

                {/* Clickable Coin Shortcut Object */}
                <div className="mt-5 inline-block">
                  <CoinShortcutObject
                    onClick={() => {
                      onCollectSticker('coin-flip');
                      onStartFlipAndTalk();
                    }}
                  />
                </div>
              </div>

              {/* Right Interactive Character & Tilted Card Stage */}
              <div className="lg:col-span-5 relative flex flex-col items-center">
                <TwoPlayersIllustration
                  className="w-full max-w-[400px]"
                  onChatBubbleClick={onOpenRandomModal}
                  onCoinClick={() => {
                    onCollectSticker('coin-flip');
                    onStartFlipAndTalk();
                  }}
                  onCharacterTap={() => {
                    onCollectSticker('char-buddy');
                    onPlaySound();
                  }}
                />

                {/* Tilted Mini Sample Question Card (clickable!) */}
                <button
                  type="button"
                  onClick={onOpenRandomModal}
                  className="game-card -mt-3 sm:-mt-4 ml-auto mr-2 sm:mr-0 max-w-[300px] rounded-2xl bg-white hover:bg-nmint/30 p-4 rotate-2 relative text-left cursor-pointer transition-colors"
                >
                  <div
                    className="washi-tape absolute -top-2.5 right-6 h-5 w-16 rotate-3 bg-hpink"
                    aria-hidden="true"
                  />
                  <p className="text-[10px] font-extrabold tracking-wider text-upurple">
                    KLIK BUAT TARIK KARTU · WHAT IF?
                  </p>
                  <p className="mt-1 font-display text-sm font-extrabold text-ink leading-snug">
                    “Kalau semua rencana hidupmu harus berubah total besok, hal apa yang paling ingin kamu pertahankan?”
                  </p>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FULL-WIDTH ULTRA PURPLE FLIP & TALK BANNER */}
      <section className="bg-upurple border-y-[3.5px] border-ink py-8 sm:py-10 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <button
              type="button"
              onClick={() => {
                onCollectSticker('coin-flip');
                onStartFlipAndTalk();
              }}
              aria-label="Buka FLIP & TALK"
              className="w-16 h-16 shrink-0 rounded-2xl border-[3px] border-ink bg-eyellow text-ink flex items-center justify-center shadow-[4px_4px_0_#171717] -rotate-3 cursor-pointer hover:rotate-6 transition-transform"
            >
              <Coins className="w-8 h-8" />
            </button>
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold text-nmint">
                <span>ARENA UTAMA</span>
                <span aria-hidden="true">·</span>
                <span>HEADS ATAU TAILS</span>
                <span aria-hidden="true">·</span>
                <span>3 LEVEL KEDALAMAN</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-0.5">
                FLIP &amp; TALK: Siapa yang kena giliran?
              </h2>
              <p className="text-sm sm:text-base font-medium text-white/90 mt-1">
                {hasPlayerNames
                  ? `Pemain aktif: ${players.player1} (Heads) vs ${players.player2} (Tails). Lempar koin dan buka pertanyaan!`
                  : 'Isi nama kalian berdua, pilih tingkat kedalaman, dan biarkan koin 3D yang menentukan giliran.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 w-full md:w-auto">
            <button
              type="button"
              onClick={() => {
                onCollectSticker('coin-flip');
                onStartFlipAndTalk();
              }}
              className="game-btn flex-1 md:flex-initial min-h-[50px] px-6 py-3 rounded-2xl bg-eyellow text-ink font-display font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span>MULAI FLIP &amp; TALK</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('player-setup')}
              className="game-btn min-h-[50px] px-4 py-3 rounded-2xl bg-white text-ink font-display font-extrabold text-xs sm:text-sm cursor-pointer whitespace-nowrap"
            >
              {hasPlayerNames ? 'Ganti Nama' : 'Isi Nama Pemain'}
            </button>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE SURPRISE PLAYGROUND (ENVELOPE + DICE + MYSTERY BOX) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
          <div>
            <span className="inline-block rounded-lg border-2 border-ink bg-nmint px-3 py-0.5 text-xs font-extrabold text-ink">
              EKSPLORASI KEJUTAN
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink mt-1">
              Klik &amp; Temukan Kejutannya!
            </h2>
          </div>
          <p className="font-hand text-2xl font-bold text-upurple">
            Semua objek ini bisa diklik beneran
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-4">
            <MysteryEnvelopeWidget
              allQuestions={allQuestions}
              favorites={favorites}
              onToggleFavorite={onToggleFavorite}
              onCollect={onCollectSticker}
              onPlaySound={onPlaySound}
            />
          </div>
          <div className="lg:col-span-4">
            <InteractiveDiceWidget
              onOpenCategory={onOpenCategory}
              onPlayCategory={(catId) => onStartFlipAndTalk({category: catId})}
              onCollect={onCollectSticker}
              onPlaySound={onPlaySound}
            />
          </div>
          <div className="lg:col-span-4">
            <MysteryBoxWidget
              onCollect={onCollectSticker}
              onPlaySound={onPlaySound}
            />
          </div>
        </div>
      </section>

      {/* 4. DAILY QUESTION ON NEON MINT BLOCK */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="game-card-lg rounded-[34px] bg-nmint p-6 sm:p-9">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-lg border-2 border-ink bg-white px-3 py-1 text-xs font-extrabold text-ink">
                <CalendarDays className="w-4 h-4 text-cred" />
                <span>TOPIK SPESIAL HARI INI</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink mt-2">
                Daily Question
              </h2>
            </div>
            <p className="font-hand text-2xl font-bold text-ink">
              Ganti otomatis setiap hari!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8">
              <QuestionCard
                question={dailyQuestion}
                categoryLabel={dailyCat?.name}
                categoryColors={
                  dailyCat
                    ? {
                        bg: dailyCat.primaryBg,
                        secondary: dailyCat.secondaryBg,
                        text: dailyCat.textColor,
                      }
                    : undefined
                }
                isFavorite={favorites.includes(dailyQuestion.id)}
                onToggleFavorite={onToggleFavorite}
                showGameActions={false}
              />
            </div>

            <div className="lg:col-span-4 game-card rounded-[28px] bg-eyellow p-6 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between">
                <StickerFlower
                  className="w-12 h-12"
                  petalColor="#FF4EB8"
                  centerColor="#FFFFFF"
                />
                <DoodleQuestionMark className="w-8 h-11" fill="#713BFF" />
              </div>
              <p className="font-serif italic text-lg font-bold text-ink leading-relaxed">
                Nggak butuh waktu sejam. Cukup jawab pertanyaan harian ini pas
                lagi makan siang atau sebelum tidur!
              </p>
              <button
                type="button"
                onClick={() => onOpenCategory(dailyQuestion.categoryId)}
                className="game-btn min-h-[48px] px-4 py-2.5 rounded-2xl bg-ink text-white font-display font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Jelajahi {dailyCat?.name || 'Kategori'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CATEGORY PLAYGROUND — BOLD BLACK CANVAS WITH VIVID TILES */}
      <section className="relative bg-ink py-14 sm:py-16 text-white border-y-[3.5px] border-ink">
        <RippedPaperDivider
          fill="#FFFFFF"
          className="w-full h-5 rotate-180 absolute top-0 left-0"
        />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-3">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-hand text-2xl font-bold text-eyellow">
                8 Dunia Percakapan · 320+ Kartu
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-0.5">
                Category Playground
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('categories')}
              className="game-btn self-start min-h-[46px] px-5 py-2 rounded-xl bg-eyellow text-ink font-display font-extrabold text-sm cursor-pointer whitespace-nowrap"
            >
              Lihat Semua Kategori
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CATEGORY_LIST.map((cat, idx) => {
              const count = allQuestions.filter(
                (q) => q.categoryId === cat.id
              ).length;
              const tilt =
                idx % 4 === 0
                  ? '-rotate-1'
                  : idx % 4 === 1
                    ? 'rotate-1'
                    : idx % 4 === 2
                      ? '-rotate-[0.8deg]'
                      : 'rotate-[0.9deg]';
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onOpenCategory(cat.id)}
                  className={`group text-left rounded-[26px] border-[3px] border-white p-5 transition-transform hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between min-h-[205px] ${tilt}`}
                  style={{
                    backgroundColor: cat.primaryBg,
                    color: cat.textColor,
                    boxShadow: '6px 6px 0px #FFE600',
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold">
                      <span
                        className="px-2 py-0.5 rounded border border-ink text-ink"
                        style={{backgroundColor: cat.badgeColor}}
                      >
                        {cat.stampLabel}
                      </span>
                      <span className="tabular-nums">{count} kartu</span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight">
                      {cat.name}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm font-semibold opacity-95 line-clamp-3">
                      {cat.description}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-1.5 text-xs font-extrabold">
                    <span>Masuk Playground</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </button>
              );
            })}
          </div>

          {customCategories.length > 0 && (
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="text-xs font-extrabold uppercase tracking-wider text-eyellow">
                Kategori Custom Kamu:
              </span>
              {customCategories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onOpenCategory(c.id)}
                  className="px-4 py-2 rounded-xl border-2 border-white text-xs font-extrabold text-ink cursor-pointer hover:scale-105 transition-transform"
                  style={{backgroundColor: c.accentColor}}
                >
                  {c.name}
                </button>
              ))}
            </div>
          )}
        </div>
        <RippedPaperDivider
          fill="#FFFFFF"
          className="w-full h-5 absolute bottom-0 left-0"
        />
      </section>

      {/* 6. PERTANYAAN RANDOM INLINE PLAYGROUND */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="game-card-lg rounded-[34px] bg-eblue/15 p-5 sm:p-8 relative">
          <DoodleCurvedArrow className="hidden md:block w-16 h-12 absolute -top-6 right-12" />
          <RandomQuestionPlayground
            allQuestions={allQuestions}
            customCategories={customCategories}
            favorites={favorites}
            onToggleFavorite={onToggleFavorite}
            onPlaySound={onPlaySound}
          />
        </div>
      </section>

      {/* 7. STICKER COLLECTION & SECRET CORNER */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <SecretCornerAndCollection
          collectedStickers={collectedStickers}
          onCollect={onCollectSticker}
          onOpenRandomModal={onOpenRandomModal}
          onPlaySound={onPlaySound}
        />
      </section>

      {/* 8. PERTANYAAN FAVORIT + CUSTOM QUESTIONS SPLIT */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 game-card-lg rounded-[30px] bg-hpink p-6 sm:p-8 flex flex-col justify-between relative">
            <div
              className="washi-tape absolute -top-3 left-10 h-6 w-24 -rotate-2 bg-eyellow"
              aria-hidden="true"
            />
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-hand text-2xl font-bold text-ink">
                  Koleksi Pilihan
                </span>
                <Heart className="w-6 h-6 text-ink" fill="#FFE600" />
              </div>
              <h2 className="font-display text-3xl font-extrabold text-ink mt-1">
                OUR FAVORITES
              </h2>
              <p className="mt-2 text-sm font-bold text-ink/90">
                {favoriteItems.length > 0
                  ? `Kalian punya ${favoriteItems.length} pertanyaan favorit tersimpan yang bisa langsung dimainkan ulang.`
                  : 'Belum ada pertanyaan favorit. Ketuk ikon hati pada kartu mana pun buat menyimpannya di sini!'}
              </p>

              {favoriteItems.length > 0 && (
                <div className="mt-4 space-y-2.5">
                  {favoriteItems.slice(0, 2).map((fav) => (
                    <div
                      key={fav.id}
                      className="rounded-2xl border-2 border-ink bg-white p-3.5 text-sm font-extrabold text-ink"
                    >
                      “{fav.text}”
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('favorites')}
                className="game-btn min-h-[46px] px-5 py-2.5 rounded-2xl bg-white text-ink font-display font-extrabold text-sm cursor-pointer whitespace-nowrap"
              >
                Buka Our Favorites
              </button>
              {favoriteItems.length > 0 && (
                <button
                  type="button"
                  onClick={() => onStartFlipAndTalk({favoritesOnly: true})}
                  className="game-btn min-h-[46px] px-5 py-2.5 rounded-2xl bg-eyellow text-ink font-display font-extrabold text-sm cursor-pointer whitespace-nowrap"
                >
                  Mainkan Favorit Saja
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 game-card-lg rounded-[30px] bg-eyellow p-6 sm:p-8 flex flex-col justify-between relative">
            <div
              className="washi-tape absolute -top-3 right-10 h-6 w-24 rotate-2 bg-nmint"
              aria-hidden="true"
            />
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-hand text-2xl font-bold text-ink">
                  Bikin Kartu Sendiri
                </span>
                <PenTool className="w-6 h-6 text-ink" />
              </div>
              <h2 className="font-display text-3xl font-extrabold text-ink mt-1">
                Custom Questions
              </h2>
              <p className="mt-2 text-sm font-bold text-ink/90">
                Punya pertanyaan jahil, rahasia berdua, atau inside joke yang
                pengin dimasukin ke Random Mix? Tulis dan simpan langsung di
                perangkatmu!
              </p>

              <div className="mt-4 rounded-2xl border-[2.5px] border-dashed border-ink bg-white p-4">
                <p className="text-xs font-extrabold text-ink/70 uppercase">
                  Status Deck Custom
                </p>
                <p className="mt-1 font-display text-lg font-extrabold text-ink tabular-nums">
                  {customQuestions.length} pertanyaan custom ·{' '}
                  {customCategories.length} kategori custom
                </p>
              </div>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => onNavigate('custom-questions')}
                className="game-btn min-h-[46px] px-5 py-2.5 rounded-2xl bg-upurple text-white font-display font-extrabold text-sm flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4" />
                <span>Kelola &amp; Buat Pertanyaan</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 9. RIWAYAT PERMAINAN */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="game-card rounded-[30px] bg-white p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl border-[2.5px] border-ink bg-eblue text-white flex items-center justify-center">
                <History className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
                  Riwayat Permainan
                </h2>
                <p className="text-xs sm:text-sm font-bold text-ink/75">
                  Tersimpan lokal di perangkat tanpa merekam jawaban pribadi
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('history')}
              className="game-btn self-start min-h-[44px] px-4 py-2 rounded-xl bg-eyellow text-ink font-display font-extrabold text-xs sm:text-sm cursor-pointer whitespace-nowrap"
            >
              Buka Our History
            </button>
          </div>

          {history.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-ink/40 bg-nmint/20 p-6 text-center">
              <p className="font-display font-extrabold text-base text-ink">
                Belum ada sesi yang tercatat.
              </p>
              <p className="text-sm font-medium text-ink/80 mt-1">
                Mainkan satu sesi FLIP &amp; TALK dulu, nanti ringkasan giliran
                dan topik kalian muncul otomatis di sini!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {history.slice(0, 3).map((rec) => (
                <button
                  key={rec.id}
                  type="button"
                  onClick={() => onNavigate('history')}
                  className="text-left rounded-2xl border-[2.5px] border-ink bg-eyellow/25 hover:bg-eyellow/50 p-4 transition-colors cursor-pointer"
                >
                  <div className="text-xs font-extrabold text-ink/70 tabular-nums">
                    {new Date(rec.dateISO).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </div>
                  <div className="mt-1 font-display text-base font-extrabold text-ink truncate">
                    {rec.player1Name} &amp; {rec.player2Name}
                  </div>
                  <div className="mt-2 text-xs font-extrabold text-upurple tabular-nums">
                    {rec.totalAnswered} dijawab · {rec.categories[0]}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 10. FINAL PLAYFUL CTA — CORAL RED + ELECTRIC YELLOW */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="game-card-lg relative rounded-[34px] bg-cred p-7 sm:p-10 text-center text-white">
          <StickerSmiley
            className="w-14 h-14 mx-auto mb-3 animate-wiggle"
            fill="#FFE600"
          />
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white text-balance">
            Udah siap nemuin sisi baru dari satu sama lain malam ini?
          </h2>
          <p className="mt-2.5 text-sm sm:text-base font-bold text-white/95 max-w-xl mx-auto">
            Taruh HP di tengah meja, lempar koinnya, dan lihat ke mana obrolan
            kalian bakal ngalir!
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                onCollectSticker('coin-flip');
                onStartFlipAndTalk();
              }}
              className="game-btn min-h-[52px] px-8 py-3 rounded-2xl bg-eyellow text-ink font-display font-extrabold text-base cursor-pointer whitespace-nowrap"
            >
              MAIN SEKARANG!
            </button>
            <PWAInstallButton variant="prominent" />
          </div>
        </div>
      </section>
    </div>
  );
};
