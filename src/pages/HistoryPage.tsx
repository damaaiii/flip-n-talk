import React, {useMemo, useState} from 'react';
import {
  BookOpenCheck,
  Coins,
  History,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {GameSessionRecord, UsedQuestionRecord} from '../types';
import {GAME_MODES} from '../data/categories';
import {StickerSmiley, StickerStar} from '../components/Decorations';

interface HistoryPageProps {
  history: GameSessionRecord[];
  usedQuestions: UsedQuestionRecord[];
  totalActiveQuestions: number;
  onStartGame: () => void;
}

export const HistoryPage: React.FC<HistoryPageProps> = ({
  history,
  usedQuestions,
  totalActiveQuestions,
  onStartGame,
}) => {
  const [activeTab, setActiveTab] = useState<'sessions' | 'questions'>(
    'sessions'
  );
  const [selectedSession, setSelectedSession] =
    useState<GameSessionRecord | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const usedIdsSet = useMemo(
    () => new Set(usedQuestions.map((u) => u.questionId)),
    [usedQuestions]
  );

  const filteredUsedQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return usedQuestions;
    return usedQuestions.filter(
      (item) =>
        item.questionText.toLowerCase().includes(q) ||
        item.categoryName.toLowerCase().includes(q) ||
        item.playerName.toLowerCase().includes(q)
    );
  }, [usedQuestions, searchQuery]);

  const formatMode = (modeId: string) =>
    GAME_MODES.find((m) => m.id === modeId)?.name || modeId;

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

  const formatShortDate = (iso: string) =>
    new Date(iso).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="game-card-lg rounded-[32px] bg-eblue p-6 sm:p-8 text-white mb-6 relative overflow-hidden">
        <div
          className="w-36 h-36 rounded-full bg-eyellow border-[3px] border-ink absolute -top-14 -right-10 pointer-events-none"
          aria-hidden="true"
        />
        <StickerStar
          className="w-11 h-11 absolute top-4 right-5 pointer-events-none animate-float-slow"
          fill="#FFE600"
        />
        <div className="relative z-10">
          <span className="inline-block rounded-lg border-2 border-ink bg-eyellow px-3 py-0.5 font-hand text-xl font-bold text-ink -rotate-2 shadow-[3px_3px_0_#171717]">
            Jejak Sesi &amp; Pertanyaan
          </span>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold text-white">
            OUR HISTORY
          </h1>
          <p className="mt-2 text-sm sm:text-base font-bold text-white/95 flex items-center gap-2 max-w-2xl">
            <ShieldCheck className="w-5 h-5 text-eyellow shrink-0" />
            <span>
              Menyimpan statistik sesi dan daftar pertanyaan yang sudah pernah
              muncul secara lokal (IndexedDB)—jawaban pribadi kalian nggak
              pernah direkam.
            </span>
          </p>
        </div>
      </div>

      {/* Switcher Tabs: Sessions vs Permanently Used Questions */}
      <div className="flex flex-wrap gap-3 mb-7">
        <button
          type="button"
          onClick={() => setActiveTab('sessions')}
          className={`min-h-[48px] px-5 py-2.5 rounded-2xl border-[2.5px] border-ink font-display font-extrabold text-sm flex items-center gap-2 cursor-pointer transition-all ${
            activeTab === 'sessions'
              ? 'bg-eyellow text-ink shadow-[4px_4px_0_#171717] -translate-y-0.5'
              : 'bg-white text-ink hover:bg-eyellow/30'
          }`}
        >
          <History className="w-4 h-4" />
          <span>Riwayat Sesi ({history.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('questions')}
          className={`min-h-[48px] px-5 py-2.5 rounded-2xl border-[2.5px] border-ink font-display font-extrabold text-sm flex items-center gap-2 cursor-pointer transition-all ${
            activeTab === 'questions'
              ? 'bg-nmint text-ink shadow-[4px_4px_0_#171717] -translate-y-0.5'
              : 'bg-white text-ink hover:bg-nmint/30'
          }`}
        >
          <BookOpenCheck className="w-4 h-4" />
          <span>Pertanyaan Pernah Muncul ({usedQuestions.length})</span>
        </button>
      </div>

      {activeTab === 'sessions' ? (
        history.length === 0 ? (
          <div className="game-card-lg rounded-[32px] bg-eyellow p-8 sm:p-12 text-center">
            <StickerSmiley
              className="w-16 h-16 mx-auto mb-4 animate-wiggle"
              fill="#00DDAA"
            />
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
              Belum ada riwayat sesi permainan
            </h2>
            <p className="mt-2 text-sm sm:text-base font-bold text-ink/85 max-w-md mx-auto">
              Yuk selesaikan satu sesi FLIP &amp; TALK dulu! Catatan tanggal,
              ronde, giliran, dan daftar pertanyaan kalian bakal muncul rapi di
              halaman ini.
            </p>
            <button
              type="button"
              onClick={onStartGame}
              className="game-btn mt-6 min-h-[50px] px-7 py-3 rounded-2xl bg-cred text-white font-display font-extrabold text-base inline-flex items-center gap-2 cursor-pointer"
            >
              <Coins className="w-5 h-5" />
              <span>MULAI SESI PERTAMA</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {history.map((rec, idx) => {
              const tileColors = [
                'bg-white',
                'bg-nmint/35',
                'bg-eyellow/40',
                'bg-hpink/25',
              ];
              const cardBg = tileColors[idx % tileColors.length];
              const tilt =
                idx % 2 === 0 ? '-rotate-[0.5deg]' : 'rotate-[0.5deg]';
              return (
                <button
                  key={rec.id}
                  type="button"
                  onClick={() => setSelectedSession(rec)}
                  className={`game-card text-left rounded-[28px] ${cardBg} hover:bg-eyellow/60 p-5 sm:p-6 transition-all hover:-translate-y-1 cursor-pointer flex flex-col justify-between gap-4 ${tilt}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-ink/75">
                      <span className="tabular-nums">
                        {formatDate(rec.dateISO)}
                      </span>
                      <span className="rounded-lg border-2 border-ink bg-eyellow px-2.5 py-0.5 text-[11px] font-extrabold text-ink">
                        {formatMode(rec.mode)}
                      </span>
                    </div>

                    <h2 className="mt-3 font-display text-2xl font-extrabold text-ink">
                      {rec.player1Name} &amp; {rec.player2Name}
                    </h2>
                    <p className="mt-1.5 text-xs sm:text-sm font-bold text-ink/80">
                      Kategori: {rec.categories.join(', ')}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t-2 border-ink/20 text-xs font-extrabold text-ink">
                    <span className="tabular-nums inline-flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-upurple" />
                      {rec.totalAnswered} dijawab · {rec.totalSkipped ?? 0}{' '}
                      skip ({rec.totalPlayed} muncul)
                    </span>
                    <span className="rounded-lg border-2 border-ink bg-white px-2.5 py-1 text-upurple">
                      Lihat Detail
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )
      ) : (
        <div className="space-y-5">
          {/* Status bar comparing used vs remaining unplayed */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="game-card rounded-2xl bg-upurple text-white p-4">
              <p className="text-[11px] font-extrabold uppercase text-white/80">
                Sudah Pernah Muncul
              </p>
              <p className="font-display text-3xl font-extrabold tabular-nums mt-0.5">
                {usedQuestions.length}
              </p>
            </div>
            <div className="game-card rounded-2xl bg-nmint text-ink p-4">
              <p className="text-[11px] font-extrabold uppercase text-ink/75">
                Belum Pernah Muncul (Tersedia)
              </p>
              <p className="font-display text-3xl font-extrabold tabular-nums mt-0.5">
                {Math.max(0, totalActiveQuestions - usedIdsSet.size)}
              </p>
            </div>
            <div className="game-card rounded-2xl bg-eyellow text-ink p-4">
              <p className="text-[11px] font-extrabold uppercase text-ink/75">
                Status Anti-Ulang
              </p>
              <p className="font-display text-lg font-extrabold mt-1">
                Terkunci Permanen
              </p>
            </div>
          </div>

          {usedQuestions.length === 0 ? (
            <div className="game-card rounded-[28px] bg-white p-8 text-center">
              <p className="font-display text-2xl font-extrabold text-ink">
                Belum ada pertanyaan yang tercatat pernah muncul.
              </p>
              <p className="mt-2 text-sm font-bold text-ink/75">
                Setiap pertanyaan yang muncul atau di-skip saat main FLIP &amp;
                TALK akan langsung tersimpan di arsip ini supaya tidak terulang.
              </p>
            </div>
          ) : (
            <div className="game-card rounded-[28px] bg-white p-5 sm:p-6 space-y-4">
              <div className="relative">
                <Search className="w-4 h-4 text-ink/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari isi pertanyaan, kategori, atau nama pemain..."
                  className="w-full min-h-[46px] rounded-xl border-[2.5px] border-ink bg-eyellow/20 pl-10 pr-4 py-2 text-sm font-bold text-ink focus:outline-none focus:bg-eyellow/35"
                />
              </div>

              <div className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
                {filteredUsedQuestions.map((uq) => (
                  <div
                    key={uq.questionId}
                    className="rounded-2xl border-2 border-ink bg-white hover:bg-eyellow/20 p-4 transition-colors"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-extrabold mb-1.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-md border border-ink bg-eyellow px-2 py-0.5 text-ink">
                          {uq.categoryName}
                        </span>
                        <span className="rounded-md border border-ink bg-nmint/60 px-2 py-0.5 text-ink">
                          {uq.depth}
                        </span>
                        <span className="rounded-md border border-ink bg-hpink/50 px-2 py-0.5 text-ink">
                          Pemain: {uq.playerName}
                        </span>
                        {uq.wasSkipped && (
                          <span className="rounded-md border border-ink bg-borange px-2 py-0.5 text-ink">
                            Di-skip
                          </span>
                        )}
                      </div>
                      <span className="text-ink/65 tabular-nums">
                        Pertama muncul: {formatShortDate(uq.firstShownAt)}
                      </span>
                    </div>
                    <p className="font-display text-sm sm:text-base font-extrabold text-ink leading-snug">
                      “{uq.questionText}”
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Session Detail Modal */}
      {selectedSession && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/75 backdrop-blur-xs p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="history-detail-title"
        >
          <div className="game-card-lg animate-pop-in w-full max-w-xl rounded-[32px] bg-white p-6 sm:p-8 text-ink my-8">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-lg border-2 border-ink bg-eblue px-2.5 py-0.5 text-xs font-extrabold text-white uppercase">
                  <History className="w-3.5 h-3.5" />
                  <span>DETAIL SESI</span>
                </div>
                <h3
                  id="history-detail-title"
                  className="font-display text-2xl sm:text-3xl font-extrabold text-ink mt-2"
                >
                  {selectedSession.player1Name} &amp;{' '}
                  {selectedSession.player2Name}
                </h3>
                <p className="text-xs font-extrabold text-ink/70 mt-0.5">
                  {formatDate(selectedSession.dateISO)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSession(null)}
                aria-label="Tutup detail sesi"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border-2 border-ink bg-eyellow hover:bg-cred hover:text-white cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="rounded-2xl border-[2.5px] border-ink bg-white p-3.5 shadow-[3px_3px_0_#171717]">
                <span className="text-[11px] font-extrabold text-ink/70 uppercase">
                  Total Ronde
                </span>
                <p className="font-display text-2xl font-extrabold tabular-nums mt-0.5 text-ink">
                  {selectedSession.totalRounds ?? selectedSession.totalAnswered}
                </p>
              </div>
              <div className="rounded-2xl border-[2.5px] border-ink bg-nmint p-3.5 shadow-[3px_3px_0_#171717]">
                <span className="text-[11px] font-extrabold text-ink/80 uppercase">
                  Dijawab / Muncul
                </span>
                <p className="font-display text-2xl font-extrabold tabular-nums mt-0.5 text-ink">
                  {selectedSession.totalAnswered} /{' '}
                  {selectedSession.totalPlayed}
                </p>
              </div>
              <div className="rounded-2xl border-[2.5px] border-ink bg-borange p-3.5 shadow-[3px_3px_0_#171717]">
                <span className="text-[11px] font-extrabold text-ink/80 uppercase">
                  Di-skip
                </span>
                <p className="font-display text-2xl font-extrabold tabular-nums mt-0.5 text-ink">
                  {selectedSession.totalSkipped ?? 0}
                </p>
              </div>
              <div className="rounded-2xl border-[2.5px] border-ink bg-eyellow p-3.5 shadow-[3px_3px_0_#171717]">
                <span className="text-[11px] font-extrabold text-ink/80 uppercase">
                  Mode Permainan
                </span>
                <p className="font-display text-base font-extrabold mt-1 text-ink">
                  {formatMode(selectedSession.mode)}
                </p>
              </div>
              <div className="rounded-2xl border-[2.5px] border-ink bg-hpink p-3.5 shadow-[3px_3px_0_#171717] text-ink">
                <span className="text-[11px] font-extrabold uppercase truncate block">
                  Giliran {selectedSession.player1Name}
                </span>
                <p className="font-display text-2xl font-extrabold tabular-nums mt-0.5">
                  {selectedSession.player1Turns}×
                </p>
              </div>
              <div className="rounded-2xl border-[2.5px] border-ink bg-upurple p-3.5 shadow-[3px_3px_0_#171717] text-white">
                <span className="text-[11px] font-extrabold uppercase truncate block">
                  Giliran {selectedSession.player2Name}
                </span>
                <p className="font-display text-2xl font-extrabold tabular-nums mt-0.5">
                  {selectedSession.player2Turns}×
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border-[2.5px] border-ink bg-eyellow/25 p-4 text-sm font-bold text-ink">
              <p className="text-xs font-extrabold uppercase text-ink/70">
                Kategori yang dimainkan
              </p>
              <p className="mt-1 font-extrabold">
                {selectedSession.categories.join(', ')}
              </p>
            </div>

            {selectedSession.questionsLog &&
              selectedSession.questionsLog.length > 0 && (
                <div className="mt-4 rounded-2xl border-[2.5px] border-ink bg-white p-4">
                  <p className="text-xs font-extrabold uppercase text-ink/75 mb-2.5">
                    Daftar Pertanyaan yang Muncul (
                    {selectedSession.questionsLog.length})
                  </p>
                  <ul className="space-y-2 max-h-52 overflow-y-auto pr-1">
                    {selectedSession.questionsLog.map((qEntry, idx) => (
                      <li
                        key={`${qEntry.questionId}-${idx}`}
                        className="rounded-xl border-2 border-ink bg-eyellow/15 p-2.5 text-xs"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-1.5 mb-1 font-extrabold">
                          <span>
                            #{idx + 1} · {qEntry.playerName} ·{' '}
                            {qEntry.categoryName} ({qEntry.depth})
                          </span>
                          <span
                            className={`px-1.5 py-0.5 rounded border border-ink text-[10px] ${
                              qEntry.status === 'skipped'
                                ? 'bg-borange'
                                : 'bg-nmint'
                            }`}
                          >
                            {qEntry.status === 'skipped'
                              ? 'Di-skip'
                              : 'Dijawab'}
                          </span>
                        </div>
                        <p className="font-bold text-ink">“{qEntry.text}”</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            <button
              type="button"
              onClick={() => setSelectedSession(null)}
              className="game-btn mt-5 w-full min-h-[48px] rounded-2xl bg-ink text-white font-display font-extrabold text-sm cursor-pointer"
            >
              Tutup Detail
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
