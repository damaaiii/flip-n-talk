import React, {useMemo, useState} from 'react';
import {
  AlertTriangle,
  BookOpenCheck,
  Check,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Trash2,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {AppSettings, PlayersConfig, UsedQuestionRecord} from '../types';
import {PWAInstallButton} from '../components/PWAInstallBanner';

interface SettingsPageProps {
  players: PlayersConfig;
  settings: AppSettings;
  usedQuestions: UsedQuestionRecord[];
  totalActiveQuestions: number;
  onSavePlayers: (players: PlayersConfig) => void;
  onUpdateSettings: (settings: AppSettings) => void;
  onResetUsedQuestions: () => Promise<void> | void;
  onClearHistory: () => void;
  onClearAllData: () => Promise<void> | void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  players,
  settings,
  usedQuestions,
  totalActiveQuestions,
  onSavePlayers,
  onUpdateSettings,
  onResetUsedQuestions,
  onClearHistory,
  onClearAllData,
}) => {
  const [p1, setP1] = useState(players.player1);
  const [p2, setP2] = useState(players.player2);
  const [savedToast, setSavedToast] = useState(false);
  const [resetToast, setResetToast] = useState(false);
  const [showUsedList, setShowUsedList] = useState(false);
  const [confirmAction, setConfirmAction] = useState<
    'questions' | 'history' | 'all' | null
  >(null);

  const remainingUnplayedCount = useMemo(() => {
    const usedIds = new Set(usedQuestions.map((u) => u.questionId));
    return Math.max(0, totalActiveQuestions - usedIds.size);
  }, [usedQuestions, totalActiveQuestions]);

  const handleSaveNames = (e: React.FormEvent) => {
    e.preventDefault();
    onSavePlayers({player1: p1.trim(), player2: p2.trim()});
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2200);
  };

  const handleConfirmAction = async () => {
    if (confirmAction === 'questions') {
      await onResetUsedQuestions();
      setResetToast(true);
      setTimeout(() => setResetToast(false), 2800);
    } else if (confirmAction === 'history') {
      onClearHistory();
    } else if (confirmAction === 'all') {
      await onClearAllData();
      setP1('');
      setP2('');
    }
    setConfirmAction(null);
  };

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-7">
      <div className="game-card-lg rounded-[32px] bg-nmint p-6 sm:p-8 relative overflow-hidden">
        <div
          className="w-32 h-32 rounded-full bg-eyellow border-[3px] border-ink absolute -top-12 -right-8 pointer-events-none"
          aria-hidden="true"
        />
        <span className="inline-block rounded-lg border-2 border-ink bg-eyellow px-3 py-0.5 font-hand text-xl font-bold text-ink -rotate-2 shadow-[3px_3px_0_#171717]">
          Preferensi &amp; Privasi
        </span>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold text-ink">
          Pengaturan
        </h1>
      </div>

      {/* 1. Edit Player Names */}
      <form
        onSubmit={handleSaveNames}
        className="game-card rounded-[28px] bg-white p-5 sm:p-7 space-y-4"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl border-2 border-ink bg-eyellow flex items-center justify-center">
            <Users className="w-5 h-5 text-ink" />
          </div>
          <h2 className="font-display text-xl font-extrabold text-ink">
            Nama Kedua Pemain
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="settings-p1"
              className="block text-xs font-extrabold uppercase text-ink/80 mb-1.5"
            >
              Pemain 1 (Heads)
            </label>
            <input
              id="settings-p1"
              type="text"
              maxLength={24}
              value={p1}
              onChange={(e) => setP1(e.target.value)}
              placeholder="Belum diisi"
              className="w-full min-h-[48px] rounded-xl border-[2.5px] border-ink bg-eyellow/35 px-3.5 py-2 font-display font-bold text-ink focus:outline-none focus:bg-eyellow/60"
            />
          </div>
          <div>
            <label
              htmlFor="settings-p2"
              className="block text-xs font-extrabold uppercase text-ink/80 mb-1.5"
            >
              Pemain 2 (Tails)
            </label>
            <input
              id="settings-p2"
              type="text"
              maxLength={24}
              value={p2}
              onChange={(e) => setP2(e.target.value)}
              placeholder="Belum diisi"
              className="w-full min-h-[48px] rounded-xl border-[2.5px] border-ink bg-nmint/35 px-3.5 py-2 font-display font-bold text-ink focus:outline-none focus:bg-nmint/60"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="game-btn min-h-[46px] px-5 py-2 rounded-xl bg-eyellow text-ink font-display font-extrabold text-sm cursor-pointer"
          >
            Simpan Nama Pemain
          </button>
          {savedToast && (
            <span className="inline-flex items-center gap-1 rounded-lg border-2 border-ink bg-nmint px-2.5 py-1 text-xs font-extrabold text-ink">
              <Check className="w-4 h-4" />
              Tersimpan!
            </span>
          )}
        </div>
      </form>

      {/* 2. RIWAYAT PERTANYAAN & RESET CONTROL (IndexedDB Anti-Repeat) */}
      <div className="game-card rounded-[28px] bg-eyellow/25 p-5 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl border-2 border-ink bg-hpink flex items-center justify-center">
              <BookOpenCheck className="w-5 h-5 text-ink" />
            </div>
            <div>
              <h2 className="font-display text-xl font-extrabold text-ink">
                RIWAYAT PERTANYAAN
              </h2>
              <p className="text-xs font-bold text-ink/75">
                Pelacakan anti-ulang permanen di IndexedDB untuk FLIP &amp; TALK
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-2xl border-[2.5px] border-ink bg-white p-4">
            <p className="text-[11px] font-extrabold uppercase text-ink/70">
              Pertanyaan Sudah Pernah Muncul
            </p>
            <p className="font-display text-3xl font-extrabold tabular-nums text-upurple mt-0.5">
              {usedQuestions.length}
            </p>
          </div>
          <div className="rounded-2xl border-[2.5px] border-ink bg-nmint p-4">
            <p className="text-[11px] font-extrabold uppercase text-ink/75">
              Pertanyaan Belum Pernah Muncul
            </p>
            <p className="font-display text-3xl font-extrabold tabular-nums text-ink mt-0.5">
              {remainingUnplayedCount}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setShowUsedList((v) => !v)}
            className="game-btn min-h-[44px] px-4 py-2 rounded-xl bg-white text-ink font-display font-extrabold text-xs sm:text-sm flex items-center gap-2 cursor-pointer"
          >
            {showUsedList ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
            <span>
              {showUsedList
                ? 'Sembunyikan Daftar Pertanyaan'
                : `Lihat Riwayat Pertanyaan Digunakan (${usedQuestions.length})`}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setConfirmAction('questions')}
            disabled={usedQuestions.length === 0}
            className="game-btn min-h-[44px] px-4 py-2 rounded-xl bg-borange text-ink font-display font-extrabold text-xs sm:text-sm flex items-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RefreshCw className="w-4 h-4" />
            <span>RESET RIWAYAT PERTANYAAN</span>
          </button>

          {resetToast && (
            <span className="inline-flex items-center gap-1 rounded-lg border-2 border-ink bg-nmint px-2.5 py-1 text-xs font-extrabold text-ink">
              <Check className="w-4 h-4" />
              Semua pertanyaan siap dimainkan lagi!
            </span>
          )}
        </div>

        {showUsedList && (
          <div className="rounded-2xl border-[2.5px] border-ink bg-white p-4 space-y-2.5 max-h-72 overflow-y-auto">
            {usedQuestions.length === 0 ? (
              <p className="text-sm font-bold text-ink/70 text-center py-4">
                Belum ada pertanyaan yang tercatat sudah muncul.
              </p>
            ) : (
              usedQuestions.map((uq) => (
                <div
                  key={uq.questionId}
                  className="rounded-xl border-2 border-ink bg-eyellow/15 p-3 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-extrabold mb-1">
                    <span className="text-upurple">
                      {uq.categoryName} · {uq.depth} · {uq.playerName}
                      {uq.wasSkipped ? ' (Di-skip)' : ''}
                    </span>
                    <span className="text-ink/65 tabular-nums">
                      {new Date(uq.firstShownAt).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <p className="font-bold text-ink">“{uq.questionText}”</p>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* 3. Motion & Sound Preferences */}
      <div className="game-card rounded-[28px] bg-white p-5 sm:p-7 space-y-4">
        <h2 className="font-display text-xl font-extrabold text-ink flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-xl border-2 border-ink bg-hpink flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-ink" />
          </span>
          <span>Pengalaman Bermain</span>
        </h2>

        <label className="flex items-center justify-between gap-4 rounded-2xl border-[2.5px] border-ink bg-eyellow/25 hover:bg-eyellow/40 p-4 cursor-pointer transition-colors">
          <div className="flex items-center gap-3">
            {settings.soundEnabled ? (
              <Volume2 className="w-5 h-5 text-upurple shrink-0" />
            ) : (
              <VolumeX className="w-5 h-5 text-ink/60 shrink-0" />
            )}
            <div>
              <p className="font-display font-extrabold text-sm sm:text-base text-ink">
                Efek Suara Permainan
              </p>
              <p className="text-xs font-bold text-ink/75">
                Bunyi ceria saat melempar koin, klik objek playground, membuka
                kartu, dan perayaan selesai.
              </p>
            </div>
          </div>
          <input
            type="checkbox"
            checked={settings.soundEnabled}
            onChange={(e) =>
              onUpdateSettings({...settings, soundEnabled: e.target.checked})
            }
            className="h-5 w-5 accent-upurple cursor-pointer shrink-0"
          />
        </label>

        <label className="flex items-center justify-between gap-4 rounded-2xl border-[2.5px] border-ink bg-nmint/25 hover:bg-nmint/40 p-4 cursor-pointer transition-colors">
          <div>
            <p className="font-display font-extrabold text-sm sm:text-base text-ink">
              Kurangi Animasi (Reduce Motion)
            </p>
            <p className="text-xs font-bold text-ink/75">
              Mengurangi gerakan stiker melayang, transisi kartu, dan efek
              confetti.
            </p>
          </div>
          <input
            type="checkbox"
            checked={settings.reduceMotion}
            onChange={(e) =>
              onUpdateSettings({...settings, reduceMotion: e.target.checked})
            }
            className="h-5 w-5 accent-upurple cursor-pointer shrink-0"
          />
        </label>
      </div>

      {/* 4. Install PWA Section */}
      <div className="game-card rounded-[28px] bg-upurple p-5 sm:p-7 space-y-3 text-white">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl border-2 border-ink bg-eyellow flex items-center justify-center text-ink">
            <Smartphone className="w-5 h-5" />
          </div>
          <h2 className="font-display text-xl font-extrabold text-white">
            Pasang di Layar Utama (PWA)
          </h2>
        </div>
        <p className="text-sm font-bold text-white/95">
          Pasang BETWEEN US sebagai aplikasi di HP atau komputer supaya bisa
          dibuka layar penuh layaknya aplikasi asli dan dimainkan offline.
        </p>
        <div className="pt-1">
          <PWAInstallButton variant="settings" />
        </div>
      </div>

      {/* 5. Privacy & Data Management */}
      <div className="game-card rounded-[28px] bg-white p-5 sm:p-7 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl border-2 border-ink bg-eblue flex items-center justify-center text-white">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h2 className="font-display text-xl font-extrabold text-ink">
            Privasi &amp; Data Lokal
          </h2>
        </div>
        <ul className="text-sm font-bold text-ink/85 space-y-1.5 list-disc pl-5">
          <li>Tanpa login, tanpa akun, dan tanpa pelacakan server.</li>
          <li>
            Jawaban obrolan kalian tidak pernah direkam atau dikirim ke mana
            pun.
          </li>
          <li>
            Riwayat pertanyaan yang sudah muncul disimpan di IndexedDB lokal
            supaya tidak pernah berulang meskipun aplikasi ditutup atau offline.
          </li>
        </ul>

        <div className="pt-2 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setConfirmAction('history')}
            className="game-btn min-h-[46px] px-4 py-2 rounded-xl bg-eyellow text-ink font-display font-extrabold text-xs sm:text-sm flex items-center gap-2 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>Hapus Riwayat Sesi</span>
          </button>

          <button
            type="button"
            onClick={() => setConfirmAction('all')}
            className="game-btn min-h-[46px] px-4 py-2 rounded-xl bg-cred text-white font-display font-extrabold text-xs sm:text-sm flex items-center gap-2 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>Hapus Seluruh Data Lokal</span>
          </button>
        </div>
      </div>

      <p className="text-center text-xs font-extrabold text-ink/60">
        BETWEEN US · A little game for two people · Versi 2.1.0
      </p>

      {/* Confirmation Modal */}
      {confirmAction && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/75 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-delete-title"
        >
          <div className="game-card-lg animate-pop-in w-full max-w-md rounded-[30px] bg-white p-6 text-ink">
            <div className="flex items-center gap-2.5 text-cred">
              <AlertTriangle className="w-6 h-6 shrink-0" />
              <h3
                id="confirm-delete-title"
                className="font-display text-xl font-extrabold text-ink"
              >
                {confirmAction === 'questions'
                  ? 'Reset riwayat pertanyaan?'
                  : confirmAction === 'history'
                    ? 'Hapus semua riwayat sesi?'
                    : 'Hapus seluruh data lokal?'}
              </h3>
            </div>
            <p className="mt-2.5 text-sm font-bold text-ink/85 leading-relaxed">
              {confirmAction === 'questions'
                ? 'Semua pertanyaan yang sudah pernah muncul akan tersedia kembali untuk sesi FLIP & TALK berikutnya. Nama pemain, pertanyaan favorit, pertanyaan & kategori custom, serta riwayat sesi TIDAK akan ikut terhapus.'
                : confirmAction === 'history'
                  ? 'Catatan riwayat sesi permainan akan dihapus permanen dari perangkat ini. Favorit, stiker, riwayat anti-ulang pertanyaan, dan pertanyaan custom tetap aman.'
                  : 'Nama pemain, pertanyaan favorit, koleksi stiker, pertanyaan & kategori custom, riwayat pertanyaan anti-ulang, serta riwayat sesi akan dihapus permanen dari perangkat ini.'}
            </p>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={handleConfirmAction}
                className="game-btn flex-1 min-h-[46px] rounded-xl bg-cred text-white font-display font-extrabold text-sm cursor-pointer"
              >
                {confirmAction === 'questions'
                  ? 'Ya, Reset Pertanyaan'
                  : 'Ya, Hapus'}
              </button>
              <button
                type="button"
                onClick={() => setConfirmAction(null)}
                className="game-btn flex-1 min-h-[46px] rounded-xl bg-eyellow text-ink font-display font-extrabold text-sm cursor-pointer"
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
