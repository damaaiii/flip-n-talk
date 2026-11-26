import React, {useState, useMemo} from 'react';
import {Shuffle, X, SkipForward} from 'lucide-react';
import {CustomCategory, DepthFilter, QuestionItem} from '../types';
import {
  CATEGORY_LIST,
  CATEGORY_MAP,
  DEPTH_LEVEL_INFO,
} from '../data/categories';
import {QuestionCard} from './QuestionCard';

interface RandomQuestionPlaygroundProps {
  allQuestions: QuestionItem[];
  customCategories: CustomCategory[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  initialCategory?: string;
  onClose?: () => void;
  isModal?: boolean;
  onPlaySound?: () => void;
}

export const RandomQuestionPlayground: React.FC<
  RandomQuestionPlaygroundProps
> = ({
  allQuestions,
  customCategories,
  favorites,
  onToggleFavorite,
  initialCategory = 'all',
  onClose,
  isModal = false,
  onPlaySound,
}) => {
  const [selectedCategory, setSelectedCategory] =
    useState<string>(initialCategory);
  const [selectedDepth, setSelectedDepth] = useState<DepthFilter>('ALL');
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [drawTick, setDrawTick] = useState(0);

  const filterPool = (catId: string, depth: DepthFilter) => {
    return allQuestions.filter((q) => {
      const catOk = catId === 'all' || q.categoryId === catId;
      const depthOk = depth === 'ALL' || q.depth === depth;
      return catOk && depthOk;
    });
  };

  const pool = useMemo(
    () => filterPool(selectedCategory, selectedDepth),
    [allQuestions, selectedCategory, selectedDepth]
  );

  const [currentQuestion, setCurrentQuestion] = useState<QuestionItem | null>(
    () => {
      if (pool.length === 0) return null;
      return pool[Math.floor(Math.random() * pool.length)];
    }
  );

  const pickRandom = (catOverride?: string, depthOverride?: DepthFilter) => {
    const targetCat = catOverride ?? selectedCategory;
    const targetDepth = depthOverride ?? selectedDepth;
    const filtered = filterPool(targetCat, targetDepth);
    if (filtered.length === 0) {
      setCurrentQuestion(null);
      return;
    }
    const candidates = filtered.filter((q) => !recentIds.includes(q.id));
    const source = candidates.length > 0 ? candidates : filtered;
    const next = source[Math.floor(Math.random() * source.length)];
    setCurrentQuestion(next);
    setRecentIds((prev) => [next.id, ...prev].slice(0, 16));
    setDrawTick((t) => t + 1);
    onPlaySound?.();
  };

  const handleCategoryChange = (catId: string) => {
    setSelectedCategory(catId);
    pickRandom(catId, selectedDepth);
  };

  const handleDepthChange = (depth: DepthFilter) => {
    setSelectedDepth(depth);
    pickRandom(selectedCategory, depth);
  };

  const resolveCategoryMeta = (catId: string) => {
    if (CATEGORY_MAP[catId]) {
      const m = CATEGORY_MAP[catId];
      return {
        label: m.name,
        colors: {bg: m.primaryBg, secondary: m.secondaryBg, text: m.textColor},
      };
    }
    const custom = customCategories.find((c) => c.id === catId);
    if (custom) {
      return {
        label: custom.name,
        colors: {
          bg: custom.accentColor,
          secondary: custom.secondaryColor,
          text: '#171717',
        },
      };
    }
    return undefined;
  };

  const inner = (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-block rounded-lg border-2 border-ink bg-eyellow px-2.5 py-0.5 text-xs font-extrabold text-ink">
            TARIK KARTU SPONTAN
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink mt-1.5">
            Pertanyaan Random
          </h2>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pertanyaan random"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border-[2.5px] border-ink bg-eyellow hover:bg-hpink cursor-pointer"
          >
            <X className="w-5 h-5 text-ink" />
          </button>
        )}
      </div>

      {/* Depth Level Filter */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-extrabold text-ink/75 mr-1">
          Kedalaman:
        </span>
        {(['ALL', 'LIGHT', 'THOUGHTFUL', 'DEEP'] as DepthFilter[]).map((d) => {
          const active = selectedDepth === d;
          const info = d === 'ALL' ? null : DEPTH_LEVEL_INFO[d];
          return (
            <button
              key={d}
              type="button"
              onClick={() => handleDepthChange(d)}
              className={`min-h-[38px] px-3 py-1 rounded-xl border-2 border-ink text-xs font-extrabold cursor-pointer transition-transform ${
                active ? 'shadow-[3px_3px_0_#171717] -translate-y-0.5' : 'bg-white text-ink hover:bg-eyellow/40'
              }`}
              style={{
                backgroundColor: active ? (info ? info.bg : '#171717') : undefined,
                color: active ? (info ? info.text : '#FFFFFF') : undefined,
              }}
            >
              {d === 'ALL' ? 'Semua Level' : info?.label}
            </button>
          );
        })}
      </div>

      {/* Category Filter Buttons */}
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Pilih kategori pertanyaan random"
      >
        <button
          type="button"
          onClick={() => handleCategoryChange('all')}
          className={`min-h-[40px] px-3.5 py-1.5 rounded-xl border-2 border-ink text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
            selectedCategory === 'all'
              ? 'bg-ink text-white'
              : 'bg-white text-ink hover:bg-eyellow'
          }`}
        >
          Semua Kategori
        </button>
        {CATEGORY_LIST.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.id)}
              className="min-h-[40px] px-3.5 py-1.5 rounded-xl border-2 border-ink text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap"
              style={{
                backgroundColor: active ? cat.primaryBg : '#FFFFFF',
                color: active ? cat.textColor : '#171717',
                boxShadow: active ? '3px 3px 0 #171717' : undefined,
              }}
            >
              {cat.name}
            </button>
          );
        })}
        {customCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => handleCategoryChange(cat.id)}
            className="min-h-[40px] px-3.5 py-1.5 rounded-xl border-2 border-ink text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap"
            style={{
              backgroundColor:
                selectedCategory === cat.id ? cat.accentColor : '#FFFFFF',
              color: '#171717',
            }}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Card Preview */}
      {currentQuestion ? (
        <QuestionCard
          cardKey={`${currentQuestion.id}-${drawTick}`}
          question={currentQuestion}
          categoryLabel={resolveCategoryMeta(currentQuestion.categoryId)?.label}
          categoryColors={resolveCategoryMeta(currentQuestion.categoryId)?.colors}
          isFavorite={favorites.includes(currentQuestion.id)}
          onToggleFavorite={onToggleFavorite}
          showGameActions={false}
        />
      ) : (
        <div className="game-card rounded-3xl bg-white p-8 text-center">
          <p className="font-display text-lg font-extrabold text-ink">
            Belum ada pertanyaan untuk kombinasi kategori &amp; level ini.
          </p>
          <p className="text-sm font-medium text-ink/75 mt-1">
            Coba pilih &ldquo;Semua Level&rdquo; atau kategori lain!
          </p>
        </div>
      )}

      {/* Draw / Skip Controls */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={() => pickRandom()}
          className="game-btn flex-1 min-h-[50px] px-5 py-3 rounded-2xl bg-eyellow text-ink font-display font-extrabold text-base flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
        >
          <Shuffle className="w-5 h-5" />
          <span>AMBIL PERTANYAAN RANDOM</span>
        </button>

        {currentQuestion && (
          <button
            type="button"
            onClick={() => pickRandom()}
            className="game-btn min-h-[50px] px-5 py-3 rounded-2xl bg-white text-ink font-display font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <SkipForward className="w-4 h-4" />
            <span>LEWATI</span>
          </button>
        )}
      </div>
    </div>
  );

  if (!isModal) return inner;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/65 backdrop-blur-xs p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Pertanyaan Random"
    >
      <div className="my-auto w-full max-w-2xl rounded-[32px] border-[3.5px] border-ink bg-nmint p-5 sm:p-8 shadow-[9px_9px_0_#171717]">
        {inner}
      </div>
    </div>
  );
};
