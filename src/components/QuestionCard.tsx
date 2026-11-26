import React, {useState} from 'react';
import {
  Heart,
  Share2,
  Sparkles,
  MessageCirclePlus,
  Check,
  SkipForward,
} from 'lucide-react';
import {QuestionItem} from '../types';
import {
  CATEGORY_MAP,
  DEPTH_LEVEL_INFO,
  SPECIAL_TYPE_INFO,
} from '../data/categories';

interface QuestionCardProps {
  question: QuestionItem;
  categoryLabel?: string;
  categoryColors?: {bg: string; secondary: string; text: string};
  playerName?: string;
  roundLabel?: string;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onAnswered?: () => void;
  onSkip?: () => void;
  onShare?: (q: QuestionItem) => void;
  showGameActions?: boolean;
  cardKey?: string | number;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  categoryLabel,
  categoryColors,
  playerName,
  roundLabel,
  isFavorite,
  onToggleFavorite,
  onAnswered,
  onSkip,
  onShare,
  showGameActions = true,
  cardKey,
}) => {
  const [showFollowUp, setShowFollowUp] = useState(false);
  const [followUpIndex, setFollowUpIndex] = useState(0);
  const [heartPop, setHeartPop] = useState(false);
  const [copiedNotice, setCopiedNotice] = useState(false);

  const builtInCat = CATEGORY_MAP[question.categoryId];
  const resolvedName =
    categoryLabel || builtInCat?.name || 'Pertanyaan Custom';
  const primaryBg = categoryColors?.bg || builtInCat?.primaryBg || '#FFE600';
  const textColor = categoryColors?.text || builtInCat?.textColor || '#171717';
  const specialInfo = SPECIAL_TYPE_INFO[question.specialType];
  const depthInfo = DEPTH_LEVEL_INFO[question.depth || 'THOUGHTFUL'];

  const handleFav = () => {
    setHeartPop(true);
    onToggleFavorite(question.id);
    setTimeout(() => setHeartPop(false), 360);
  };

  const handleShareClick = async () => {
    if (onShare) {
      onShare(question);
      return;
    }
    const shareText = `"${question.text}" — dari BETWEEN US (${resolvedName})`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'BETWEEN US — Pertanyaan Untuk Berdua',
          text: shareText,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareText);
      setCopiedNotice(true);
      setTimeout(() => setCopiedNotice(false), 2000);
    } catch {
      // Ignore clipboard restriction
    }
  };

  const currentFollowUp =
    question.followUps[followUpIndex % question.followUps.length] ||
    'Apa yang membuatmu sampai pada kesimpulan itu?';

  return (
    <article
      key={cardKey}
      className="animate-card-flip game-card-lg relative rounded-[30px] bg-white p-5 sm:p-8 text-ink"
    >
      {/* Bold Decorative Tape */}
      <div
        className="washi-tape absolute -top-3.5 left-8 h-6 w-24 -rotate-2 rounded-sm"
        style={{backgroundColor: specialInfo.color}}
        aria-hidden="true"
      />

      {/* Top Metadata Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs font-extrabold text-ink/80">
        <div className="flex flex-wrap items-center gap-2">
          {roundLabel && (
            <>
              <span className="tabular-nums text-ink">{roundLabel}</span>
              <span aria-hidden="true">·</span>
            </>
          )}
          <span
            className="px-2.5 py-0.5 rounded-lg border-2 border-ink font-extrabold"
            style={{backgroundColor: primaryBg, color: textColor}}
          >
            {resolvedName}
          </span>
          <span
            className="px-2.5 py-0.5 rounded-lg border-2 border-ink font-extrabold"
            style={{backgroundColor: depthInfo.bg, color: depthInfo.text}}
            title={depthInfo.desc}
          >
            {depthInfo.label}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleFav}
            aria-label={
              isFavorite ? 'Hapus dari favorit' : 'Simpan ke favorit'
            }
            className={`min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border-[2.5px] border-ink transition-colors cursor-pointer ${
              isFavorite
                ? 'bg-hpink text-ink'
                : 'bg-white text-ink hover:bg-eyellow'
            } ${heartPop ? 'animate-heart-bounce' : ''}`}
          >
            <Heart
              className="w-5 h-5"
              fill={isFavorite ? '#171717' : 'none'}
            />
          </button>

          <button
            type="button"
            onClick={handleShareClick}
            aria-label="Bagikan pertanyaan"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border-[2.5px] border-ink bg-white text-ink hover:bg-nmint transition-colors cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {copiedNotice && (
        <p className="mt-2 text-xs font-extrabold text-upurple">
          Pertanyaan tersalin ke clipboard!
        </p>
      )}

      {/* Turn Owner & Special Type Instruction */}
      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        {playerName && (
          <div className="inline-flex items-center gap-1.5 rounded-xl border-[2.5px] border-ink bg-eyellow px-3 py-1 text-xs font-extrabold text-ink shadow-[3px_3px_0_#171717]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>PENJAWAB UTAMA: {playerName.toUpperCase()}</span>
          </div>
        )}
        <span
          className="inline-flex items-center rounded-xl border-[2.5px] border-ink px-3 py-1 text-xs font-extrabold"
          style={{
            backgroundColor: specialInfo.color,
            color: specialInfo.textColor,
          }}
        >
          {specialInfo.label}
        </span>
      </div>

      <p className="mt-2 text-xs font-bold text-ink/75 leading-relaxed">
        {playerName
          ? `Pertanyaan unik ini khusus buat ${playerName}. Pasangan boleh ikut menanggapi secara sukarela, tanpa wajib menjawab pertanyaan yang sama.`
          : specialInfo.instruction}
      </p>

      {/* Main Question Typography */}
      <h3 className="mt-5 font-display text-2xl sm:text-[30px] font-extrabold leading-snug text-ink text-balance">
        “{question.text}”
      </h3>

      {/* Follow-Up Interactive Drawer */}
      <div className="mt-5 border-t-2 border-dashed border-ink/25 pt-4">
        {!showFollowUp ? (
          <button
            type="button"
            onClick={() => setShowFollowUp(true)}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border-[2.5px] border-ink bg-nmint/40 hover:bg-nmint text-xs font-extrabold text-ink transition-colors cursor-pointer whitespace-nowrap"
          >
            <MessageCirclePlus className="w-4 h-4" />
            <span>BUKA PERTANYAAN LANJUTAN</span>
          </button>
        ) : (
          <div className="animate-pop-in rounded-2xl border-[2.5px] border-ink bg-eyellow/40 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-hand text-xl font-bold text-upurple">
                Pertanyaan Lanjutan:
              </span>
              {question.followUps.length > 1 && (
                <button
                  type="button"
                  onClick={() => setFollowUpIndex((i) => i + 1)}
                  className="text-xs font-extrabold underline text-ink cursor-pointer"
                >
                  Ganti pertanyaan lanjutan
                </button>
              )}
            </div>
            <p className="mt-1 font-serif italic text-base sm:text-lg font-bold text-ink">
              “{currentFollowUp}”
            </p>
          </div>
        )}
      </div>

      {/* Primary Gameplay Action Buttons */}
      {showGameActions && (onAnswered || onSkip) && (
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          {onAnswered && (
            <button
              type="button"
              onClick={() => {
                setShowFollowUp(false);
                onAnswered();
              }}
              className="game-btn flex-1 min-h-[50px] px-5 py-3 rounded-2xl bg-cred text-white font-display font-extrabold text-base flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Check className="w-5 h-5" />
              <span>UDAH JAWAB!</span>
            </button>
          )}
          {onSkip && (
            <button
              type="button"
              onClick={() => {
                setShowFollowUp(false);
                onSkip();
              }}
              className="game-btn min-h-[50px] px-5 py-3 rounded-2xl bg-eyellow text-ink font-display font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <SkipForward className="w-4 h-4" />
              <span>SKIP PERTANYAAN</span>
            </button>
          )}
        </div>
      )}
    </article>
  );
};
