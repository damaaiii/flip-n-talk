import React, {useMemo, useState} from 'react';
import {
  ArrowLeft,
  CheckSquare,
  Coins,
  Compass,
  Heart,
  MoonStar,
  Shuffle,
  Search,
} from 'lucide-react';
import {CustomCategory, DepthFilter, QuestionItem} from '../types';
import {CATEGORY_MAP, DEPTH_LEVEL_INFO} from '../data/categories';
import {QuestionCard} from '../components/QuestionCard';
import {
  DoodleQuestionMark,
  StickerCloud,
  StickerFlower,
  StickerHeart,
  StickerStar,
} from '../components/Decorations';

interface CategoryDetailPageProps {
  categoryId: string;
  allQuestions: QuestionItem[];
  customCategories: CustomCategory[];
  favorites: string[];
  onBack: () => void;
  onPlayCategory: (categoryId: string) => void;
  onToggleFavorite: (id: string) => void;
  onPlaySound: () => void;
}

export const CategoryDetailPage: React.FC<CategoryDetailPageProps> = ({
  categoryId,
  allQuestions,
  customCategories,
  favorites,
  onBack,
  onPlayCategory,
  onToggleFavorite,
  onPlaySound,
}) => {
  const builtIn = CATEGORY_MAP[categoryId];
  const customCat = customCategories.find((c) => c.id === categoryId);

  const [depthFilter, setDepthFilter] = useState<DepthFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [spotlightQuestion, setSpotlightQuestion] =
    useState<QuestionItem | null>(null);
  const [drawTick, setDrawTick] = useState(0);

  const categoryQuestions = useMemo(
    () => allQuestions.filter((q) => q.categoryId === categoryId),
    [allQuestions, categoryId]
  );

  const filteredQuestions = useMemo(() => {
    return categoryQuestions.filter((q) => {
      const matchDepth = depthFilter === 'ALL' || q.depth === depthFilter;
      const matchSearch =
        !searchQuery.trim() ||
        q.text.toLowerCase().includes(searchQuery.trim().toLowerCase());
      return matchDepth && matchSearch;
    });
  }, [categoryQuestions, depthFilter, searchQuery]);

  const title = builtIn?.name || customCat?.name || 'Kategori';
  const subtitle =
    builtIn?.indonesianSubtitle || 'Koleksi Pertanyaan Custom';
  const description =
    builtIn?.description ||
    customCat?.description ||
    'Pertanyaan buatan kalian sendiri.';
  const primaryBg = builtIn?.primaryBg || customCat?.accentColor || '#FFE600';
  const secondaryBg =
    builtIn?.secondaryBg || customCat?.secondaryColor || '#FFFFFF';
  const textColor = builtIn?.textColor || '#171717';
  const motif = builtIn?.motif || 'editorial';

  const handleDrawRandomInCat = () => {
    if (categoryQuestions.length === 0) return;
    const pool = categoryQuestions.filter(
      (q) => q.id !== spotlightQuestion?.id
    );
    const source = pool.length > 0 ? pool : categoryQuestions;
    const picked = source[Math.floor(Math.random() * source.length)];
    setSpotlightQuestion(picked);
    setDrawTick((t) => t + 1);
    onPlaySound();
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
      <button
        type="button"
        onClick={onBack}
        className="game-btn inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-white text-ink font-display font-extrabold text-sm hover:bg-eyellow cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Semua Kategori</span>
      </button>

      {/* BOLD UNIQUE CATEGORY HERO */}
      <div
        className="game-card-lg relative overflow-hidden rounded-[34px] p-6 sm:p-10"
        style={{backgroundColor: primaryBg, color: textColor}}
      >
        {motif === 'polaroid' && (
          <>
            <div className="hidden md:flex flex-col items-center justify-center w-36 h-40 bg-white border-[3px] border-ink rounded-xl p-2.5 rotate-6 shadow-[5px_5px_0_#171717] absolute top-6 right-8">
              <div className="w-full h-24 rounded-lg bg-hpink border-2 border-ink flex items-center justify-center">
                <StickerHeart className="w-10 h-10" fill="#FFE600" />
              </div>
              <span className="font-hand text-ink text-base font-bold mt-2">
                Momen Kita
              </span>
            </div>
            <div className="washi-tape absolute -top-2 left-12 h-6 w-28 -rotate-3 bg-cred" />
          </>
        )}

        {motif === 'night' && (
          <>
            <MoonStar className="hidden sm:block w-16 h-16 text-eyellow absolute top-7 right-10 rotate-12" />
            <StickerCloud
              className="hidden md:block w-24 h-14 absolute bottom-6 right-28"
              fill="#713BFF"
            />
            <StickerStar
              className="w-9 h-9 absolute top-6 right-32"
              fill="#00DDAA"
            />
          </>
        )}

        {motif === 'loud' && (
          <>
            <DoodleQuestionMark
              className="hidden sm:block w-12 h-16 absolute top-6 right-10 rotate-12"
              fill="#FFE600"
            />
            <DoodleQuestionMark
              className="hidden md:block w-9 h-12 absolute bottom-6 right-28 -rotate-12"
              fill="#FFFFFF"
            />
          </>
        )}

        {motif === 'travel' && (
          <div className="hidden sm:flex items-center gap-2 rounded-2xl border-[2.5px] border-ink bg-eyellow px-3.5 py-2 rotate-3 absolute top-7 right-8 text-ink shadow-[4px_4px_0_#171717]">
            <Compass className="w-5 h-5 text-upurple" />
            <span className="font-hand text-lg font-bold">PASPOR KITA</span>
          </div>
        )}

        {motif === 'daily' && (
          <>
            <StickerFlower
              className="hidden sm:block w-14 h-14 absolute top-6 right-10 animate-float-slow"
              petalColor="#FFFFFF"
              centerColor="#FFE600"
            />
            <StickerFlower
              className="hidden md:block w-10 h-10 absolute bottom-6 right-28"
              petalColor="#FF4EB8"
              centerColor="#FFFFFF"
            />
          </>
        )}

        {motif === 'quiz' && (
          <div className="hidden sm:flex items-center gap-2 rounded-2xl border-[2.5px] border-ink bg-white px-4 py-2 -rotate-3 absolute top-7 right-8 text-ink shadow-[4px_4px_0_#171717]">
            <CheckSquare className="w-5 h-5 text-upurple" />
            <span className="font-display text-xs font-extrabold">
              KUIS PASANGAN
            </span>
          </div>
        )}

        {motif === 'whimsy' && (
          <>
            <StickerStar
              className="hidden sm:block w-12 h-12 absolute top-7 right-10 rotate-12"
              fill="#FFE600"
            />
            <StickerCloud
              className="hidden md:block w-20 h-12 absolute bottom-5 right-24"
              fill="#00DDAA"
            />
          </>
        )}

        {motif === 'editorial' && (
          <div
            className="hidden sm:block w-28 h-28 rounded-full border-[3.5px] border-ink absolute -bottom-8 right-12"
            style={{backgroundColor: secondaryBg}}
            aria-hidden="true"
          />
        )}

        <div className="relative z-10 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
            <span className="px-2.5 py-0.5 rounded-md border-2 border-ink bg-white text-ink">
              {builtIn?.stampLabel || 'KATEGORI CUSTOM'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {categoryQuestions.length} Kartu Pertanyaan
            </span>
          </div>

          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold leading-tight">
            {title}
          </h1>
          <p className="font-serif italic text-xl sm:text-2xl opacity-95 mt-1">
            {subtitle}
          </p>
          <p className="mt-3 text-sm sm:text-base font-semibold opacity-95 leading-relaxed">
            {description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onPlayCategory(categoryId)}
              className="game-btn min-h-[48px] px-6 py-3 rounded-2xl bg-eyellow text-ink font-display font-extrabold text-sm sm:text-base flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Coins className="w-5 h-5" />
              <span>Mainkan di Flip &amp; Talk</span>
            </button>

            <button
              type="button"
              onClick={handleDrawRandomInCat}
              className="game-btn min-h-[48px] px-5 py-3 rounded-2xl bg-white text-ink font-display font-extrabold text-sm flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Shuffle className="w-4 h-4" />
              <span>Tarik 1 Kartu Random</span>
            </button>
          </div>
        </div>
      </div>

      {spotlightQuestion && (
        <div className="space-y-3">
          <p className="font-hand text-2xl font-bold text-upurple">
            Kartu Pilihan Acak dari {title}:
          </p>
          <QuestionCard
            cardKey={`${spotlightQuestion.id}-${drawTick}`}
            question={spotlightQuestion}
            categoryLabel={title}
            categoryColors={{bg: primaryBg, secondary: secondaryBg, text: textColor}}
            isFavorite={favorites.includes(spotlightQuestion.id)}
            onToggleFavorite={onToggleFavorite}
            showGameActions={false}
          />
        </div>
      )}

      {/* Depth Level Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {(['ALL', 'LIGHT', 'THOUGHTFUL', 'DEEP'] as DepthFilter[]).map(
            (d) => {
              const active = depthFilter === d;
              const info = d === 'ALL' ? null : DEPTH_LEVEL_INFO[d];
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDepthFilter(d)}
                  className={`min-h-[42px] px-4 py-1.5 rounded-xl border-2 border-ink text-xs font-extrabold cursor-pointer transition-all ${
                    active ? 'shadow-[3px_3px_0_#171717]' : 'bg-white text-ink hover:bg-eyellow/40'
                  }`}
                  style={{
                    backgroundColor: active
                      ? info
                        ? info.bg
                        : '#171717'
                      : '#FFFFFF',
                    color: active ? (info ? info.text : '#FFFFFF') : '#171717',
                  }}
                >
                  {d === 'ALL' ? 'Semua Level' : info?.label}
                </button>
              );
            }
          )}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-ink/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari topik pertanyaan..."
            className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl border-[2.5px] border-ink bg-white text-sm font-bold text-ink placeholder:text-ink/45 focus:outline-none focus:ring-2 focus:ring-upurple"
          />
        </div>
      </div>

      {/* Questions Grid */}
      {filteredQuestions.length === 0 ? (
        <div className="game-card rounded-3xl bg-white p-8 text-center">
          <p className="font-display text-lg font-extrabold text-ink">
            Nggak ada pertanyaan yang cocok dengan filter ini.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredQuestions.map((q, index) => {
            const isFav = favorites.includes(q.id);
            const depthInfo = DEPTH_LEVEL_INFO[q.depth || 'THOUGHTFUL'];
            return (
              <div
                key={q.id}
                className="game-card rounded-3xl bg-white p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-ink/70">
                    <span className="tabular-nums">
                      Kartu #{String(index + 1).padStart(2, '0')}
                    </span>
                    <span
                      className="px-2 py-0.5 rounded-md border border-ink text-[10px] font-extrabold"
                      style={{
                        backgroundColor: depthInfo.bg,
                        color: depthInfo.text,
                      }}
                    >
                      {depthInfo.label}
                    </span>
                  </div>
                  <p className="mt-2.5 font-display text-lg font-extrabold text-ink leading-snug">
                    “{q.text}”
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t-2 border-ink/15">
                  <button
                    type="button"
                    onClick={() => setSpotlightQuestion(q)}
                    className="text-xs font-extrabold text-upurple hover:underline cursor-pointer min-h-[40px] flex items-center"
                  >
                    Buka detail kartu &amp; follow-up
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleFavorite(q.id)}
                    aria-label={
                      isFav ? 'Hapus dari favorit' : 'Simpan ke favorit'
                    }
                    className={`min-h-[44px] min-w-[44px] rounded-xl border-2 border-ink flex items-center justify-center cursor-pointer transition-colors ${
                      isFav ? 'bg-hpink' : 'bg-white hover:bg-eyellow/60'
                    }`}
                  >
                    <Heart
                      className="w-4 h-4 text-ink"
                      fill={isFav ? '#171717' : 'none'}
                    />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
