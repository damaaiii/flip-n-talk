import React, {useMemo, useState} from 'react';
import {Coins, Heart, Trash2, Compass} from 'lucide-react';
import {CustomCategory, QuestionItem} from '../types';
import {CATEGORY_MAP, DEPTH_LEVEL_INFO} from '../data/categories';
import {StickerHeart} from '../components/Decorations';

interface FavoritesPageProps {
  allQuestions: QuestionItem[];
  customCategories: CustomCategory[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onPlayFavorites: () => void;
  onExploreCategories: () => void;
}

export const FavoritesPage: React.FC<FavoritesPageProps> = ({
  allQuestions,
  customCategories,
  favorites,
  onToggleFavorite,
  onPlayFavorites,
  onExploreCategories,
}) => {
  const [filterCat, setFilterCat] = useState<string>('all');

  const favoriteQuestions = useMemo(() => {
    return allQuestions.filter((q) => favorites.includes(q.id));
  }, [allQuestions, favorites]);

  const categoriesPresent = useMemo(() => {
    const ids = Array.from(new Set(favoriteQuestions.map((q) => q.categoryId)));
    return ids.map((id) => ({
      id,
      name:
        CATEGORY_MAP[id]?.name ||
        customCategories.find((c) => c.id === id)?.name ||
        'Custom',
    }));
  }, [favoriteQuestions, customCategories]);

  const visibleQuestions = useMemo(() => {
    if (filterCat === 'all') return favoriteQuestions;
    return favoriteQuestions.filter((q) => q.categoryId === filterCat);
  }, [favoriteQuestions, filterCat]);

  const getCategoryName = (catId: string) =>
    CATEGORY_MAP[catId]?.name ||
    customCategories.find((c) => c.id === catId)?.name ||
    'Custom';

  const getCategoryBg = (catId: string) =>
    CATEGORY_MAP[catId]?.primaryBg ||
    customCategories.find((c) => c.id === catId)?.accentColor ||
    '#FFE600';

  const getCategoryText = (catId: string) =>
    CATEGORY_MAP[catId]?.textColor || '#171717';

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="game-card-lg rounded-[32px] bg-hpink p-6 sm:p-8 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-block rounded-lg border-2 border-ink bg-eyellow px-3 py-0.5 font-hand text-xl font-bold text-ink -rotate-2">
            Simpanan Berdua
          </span>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold text-ink">
            OUR FAVORITES
          </h1>
          <p className="mt-1 text-base font-bold text-ink/90">
            Kumpulan pertanyaan paling ngena atau paling lucu yang kalian tandai.
          </p>
        </div>

        {favoriteQuestions.length > 0 && (
          <button
            type="button"
            onClick={onPlayFavorites}
            className="game-btn self-start min-h-[50px] px-6 py-3 rounded-2xl bg-eyellow text-ink font-display font-extrabold text-sm sm:text-base flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <Coins className="w-5 h-5" />
            <span>MAINKAN FAVORIT SAJA</span>
          </button>
        )}
      </div>

      {favoriteQuestions.length === 0 ? (
        <div className="game-card-lg rounded-[32px] bg-white p-8 sm:p-12 text-center">
          <StickerHeart
            className="w-16 h-16 mx-auto mb-4 animate-float-slow"
            fill="#FF4EB8"
          />
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
            Belum ada pertanyaan favorit tersimpan!
          </h2>
          <p className="mt-2 text-sm sm:text-base font-medium text-ink/80 max-w-md mx-auto">
            Saat lagi main FLIP &amp; TALK atau baca-baca kategori, ketuk ikon
            hati di kartu pertanyaan mana pun untuk menyimpannya ke sini.
          </p>
          <button
            type="button"
            onClick={onExploreCategories}
            className="game-btn mt-6 min-h-[48px] px-6 py-3 rounded-2xl bg-nmint text-ink font-display font-extrabold text-sm inline-flex items-center gap-2 cursor-pointer"
          >
            <Compass className="w-4 h-4" />
            <span>Jelajahi Kategori Pertanyaan</span>
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {categoriesPresent.length > 1 && (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setFilterCat('all')}
                className={`min-h-[40px] px-4 py-1.5 rounded-xl border-2 border-ink text-xs font-extrabold cursor-pointer ${
                  filterCat === 'all'
                    ? 'bg-ink text-eyellow'
                    : 'bg-white text-ink hover:bg-eyellow/40'
                }`}
              >
                Semua ({favoriteQuestions.length})
              </button>
              {categoriesPresent.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setFilterCat(c.id)}
                  className={`min-h-[40px] px-4 py-1.5 rounded-xl border-2 border-ink text-xs font-extrabold cursor-pointer ${
                    filterCat === c.id
                      ? 'bg-ink text-eyellow'
                      : 'bg-white text-ink hover:bg-eyellow/40'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {visibleQuestions.map((q) => {
              const depthInfo = DEPTH_LEVEL_INFO[q.depth || 'THOUGHTFUL'];
              return (
                <article
                  key={q.id}
                  className="game-card rounded-[28px] bg-white p-5 sm:p-6 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className="px-2.5 py-0.5 rounded-lg border-2 border-ink text-xs font-extrabold"
                        style={{
                          backgroundColor: getCategoryBg(q.categoryId),
                          color: getCategoryText(q.categoryId),
                        }}
                      >
                        {getCategoryName(q.categoryId)}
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
                    <p className="mt-3 font-display text-xl font-extrabold text-ink leading-snug">
                      “{q.text}”
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t-2 border-ink/15">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-ink/70">
                      <Heart className="w-3.5 h-3.5" fill="#FF4EB8" />
                      <span>Tersimpan di perangkat</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(q.id)}
                      className="min-h-[42px] px-3.5 py-1.5 rounded-xl border-2 border-ink bg-eyellow/45 hover:bg-cred hover:text-white text-xs font-extrabold text-ink flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Hapus</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};
