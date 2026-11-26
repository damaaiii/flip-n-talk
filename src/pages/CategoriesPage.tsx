import React from 'react';
import {ArrowRight, Layers, Plus} from 'lucide-react';
import {CustomCategory, QuestionItem} from '../types';
import {CATEGORY_LIST} from '../data/categories';
import {StickerFlower, StickerStar} from '../components/Decorations';

interface CategoriesPageProps {
  allQuestions: QuestionItem[];
  customCategories: CustomCategory[];
  onOpenCategory: (categoryId: string) => void;
  onGoCustomQuestions: () => void;
}

export const CategoriesPage: React.FC<CategoriesPageProps> = ({
  allQuestions,
  customCategories,
  onOpenCategory,
  onGoCustomQuestions,
}) => {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-lg border-2 border-ink bg-eyellow px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-ink">
            <Layers className="w-4 h-4" />
            <span>JELAJAHI TOPIK · 320+ KARTU</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-ink mt-2">
            Kategori Pertanyaan
          </h1>
          <p className="mt-2 text-base font-bold text-ink/80 max-w-2xl">
            Setiap kategori punya karakter, warna berani, dan tiga tingkat
            kedalaman (LIGHT, THOUGHTFUL, DEEP).
          </p>
          <StickerStar
            className="hidden md:block w-12 h-12 absolute -top-2 -right-14 rotate-12"
            fill="#FFE600"
          />
        </div>

        <button
          type="button"
          onClick={onGoCustomQuestions}
          className="game-btn self-start min-h-[48px] px-5 py-2.5 rounded-2xl bg-nmint text-ink font-display font-extrabold text-sm flex items-center gap-2 cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          <span>Buat Kategori / Pertanyaan</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CATEGORY_LIST.map((cat, idx) => {
          const count = allQuestions.filter(
            (q) => q.categoryId === cat.id
          ).length;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onOpenCategory(cat.id)}
              className={`game-card-lg group text-left rounded-[30px] p-6 sm:p-7 transition-transform hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between min-h-[216px] ${
                idx % 2 === 0 ? 'md:-rotate-[0.6deg]' : 'md:rotate-[0.6deg]'
              }`}
              style={{
                backgroundColor: cat.primaryBg,
                color: cat.textColor,
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className="rounded-lg border-2 border-ink px-2.5 py-0.5 text-[11px] font-extrabold text-ink"
                    style={{backgroundColor: cat.badgeColor}}
                  >
                    {cat.stampLabel}
                  </span>
                  <span className="text-xs font-extrabold tabular-nums">
                    {count} Pertanyaan
                  </span>
                </div>

                <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight">
                  {cat.name}
                </h2>
                <p className="font-hand text-2xl font-bold opacity-95">
                  {cat.indonesianSubtitle}
                </p>
                <p className="mt-2 text-sm font-semibold opacity-95 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between pt-3 border-t-2 border-current/25">
                <span className="text-xs font-extrabold uppercase tracking-wider">
                  Buka Halaman {cat.name}
                </span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1.5" />
              </div>
            </button>
          );
        })}
      </div>

      {customCategories.length > 0 && (
        <div className="mt-12">
          <div className="flex items-center gap-2 mb-5">
            <StickerFlower className="w-9 h-9" />
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
              Kategori Buatan Kalian
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {customCategories.map((cat) => {
              const count = allQuestions.filter(
                (q) => q.categoryId === cat.id
              ).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onOpenCategory(cat.id)}
                  className="game-card group text-left rounded-[28px] p-6 transition-transform hover:-translate-y-1 cursor-pointer flex flex-col justify-between"
                  style={{backgroundColor: cat.accentColor}}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-extrabold text-ink/80">
                      <span>KATEGORI CUSTOM</span>
                      <span className="tabular-nums">{count} Pertanyaan</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-extrabold text-ink">
                      {cat.name}
                    </h3>
                    <p className="mt-1.5 text-sm font-bold text-ink/85">
                      {cat.description ||
                        'Koleksi pertanyaan spesial buatan kalian berdua.'}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-xs font-extrabold text-ink">
                    <span>Lihat Kartu</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};
