import React, {useState} from 'react';
import {
  Edit3,
  FolderPlus,
  Plus,
  Sparkles,
  Trash2,
  Check,
  X,
} from 'lucide-react';
import {CustomCategory, CustomQuestion, QuestionDepth} from '../types';
import {
  CATEGORY_LIST,
  CATEGORY_MAP,
  CUSTOM_PALETTE_OPTIONS,
  DEPTH_LEVEL_INFO,
} from '../data/categories';
import {StickerStar} from '../components/Decorations';

interface CustomQuestionsPageProps {
  customQuestions: CustomQuestion[];
  customCategories: CustomCategory[];
  onAddQuestion: (q: Omit<CustomQuestion, 'id' | 'createdAt'>) => void;
  onUpdateQuestion: (q: CustomQuestion) => void;
  onDeleteQuestion: (id: string) => void;
  onAddCategory: (c: Omit<CustomCategory, 'id' | 'createdAt'>) => string;
  onDeleteCategory: (id: string) => void;
}

export const CustomQuestionsPage: React.FC<CustomQuestionsPageProps> = ({
  customQuestions,
  customCategories,
  onAddQuestion,
  onUpdateQuestion,
  onDeleteQuestion,
  onAddCategory,
  onDeleteCategory,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [qText, setQText] = useState('');
  const [qCategory, setQCategory] = useState<string>('beyond-us');
  const [qVibe, setQVibe] = useState<'santai' | 'seru' | 'mendalam'>('seru');
  const [qDepth, setQDepth] = useState<QuestionDepth>('THOUGHTFUL');
  const [includeRandomMix, setIncludeRandomMix] = useState(true);
  const [qError, setQError] = useState('');

  const [showCatForm, setShowCatForm] = useState(false);
  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');
  const [catPaletteIdx, setCatPaletteIdx] = useState(0);
  const [catError, setCatError] = useState('');

  const handleSaveQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = qText.trim();
    if (!trimmed) {
      setQError('Tulis dulu isi pertanyaannya ya!');
      return;
    }
    setQError('');

    if (editingId) {
      const existing = customQuestions.find((item) => item.id === editingId);
      if (existing) {
        onUpdateQuestion({
          ...existing,
          text: trimmed,
          categoryId: qCategory,
          vibe: qVibe,
          depth: qDepth,
          includeInRandomMix: includeRandomMix,
        });
      }
      setEditingId(null);
    } else {
      onAddQuestion({
        text: trimmed,
        categoryId: qCategory,
        vibe: qVibe,
        depth: qDepth,
        includeInRandomMix: includeRandomMix,
      });
    }

    setQText('');
  };

  const handleStartEdit = (q: CustomQuestion) => {
    setEditingId(q.id);
    setQText(q.text);
    setQCategory(q.categoryId);
    setQVibe(q.vibe);
    setQDepth(q.depth || 'THOUGHTFUL');
    setIncludeRandomMix(q.includeInRandomMix);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setQText('');
    setQError('');
  };

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = catName.trim();
    if (!trimmedName) {
      setCatError('Nama kategori nggak boleh kosong!');
      return;
    }
    setCatError('');
    const palette = CUSTOM_PALETTE_OPTIONS[catPaletteIdx];
    const newId = onAddCategory({
      name: trimmedName,
      description: catDesc.trim(),
      accentColor: palette.bg,
      secondaryColor: palette.secondary,
    });
    setQCategory(newId);
    setCatName('');
    setCatDesc('');
    setShowCatForm(false);
  };

  const resolveCatName = (catId: string) =>
    CATEGORY_MAP[catId]?.name ||
    customCategories.find((c) => c.id === catId)?.name ||
    'Custom';

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <div className="game-card-lg rounded-[32px] bg-nmint p-6 sm:p-8 relative">
        <span className="inline-block rounded-lg border-2 border-ink bg-eyellow px-3 py-0.5 font-hand text-xl font-bold text-ink -rotate-2">
          Workshop Kartu Kalian
        </span>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold text-ink">
          Custom Questions
        </h1>
        <p className="mt-1 text-base font-bold text-ink/90 max-w-2xl">
          Buat pertanyaan pribadi, inside joke, atau kategori baru yang cuma
          kalian berdua yang paham. Tersimpan permanen di perangkatmu!
        </p>
        <StickerStar
          className="hidden sm:block w-12 h-12 absolute top-6 right-6 rotate-12"
          fill="#FFE600"
        />
      </div>

      {/* Builder Form */}
      <form
        onSubmit={handleSaveQuestion}
        className="game-card-lg relative rounded-[32px] bg-white p-5 sm:p-8 space-y-5"
      >
        <div
          className="washi-tape absolute -top-3 left-8 h-6 w-24 -rotate-2 bg-hpink"
          aria-hidden="true"
        />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-2xl font-extrabold text-ink flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-upurple" />
            <span>
              {editingId ? 'Edit Pertanyaan Custom' : 'Tulis Pertanyaan Baru'}
            </span>
          </h2>

          <button
            type="button"
            onClick={() => setShowCatForm((s) => !s)}
            className="min-h-[42px] px-3.5 py-1.5 rounded-xl border-2 border-ink bg-eyellow hover:bg-hpink text-xs font-extrabold text-ink flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <FolderPlus className="w-4 h-4" />
            <span>+ Kategori Custom</span>
          </button>
        </div>

        {showCatForm && (
          <div className="animate-pop-in rounded-2xl border-[2.5px] border-dashed border-ink bg-eyellow/35 p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-display text-base font-extrabold text-ink">
                Buat Kategori Baru
              </span>
              <button
                type="button"
                onClick={() => setShowCatForm(false)}
                className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg border-2 border-ink bg-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={catName}
                onChange={(e) => setCatName(e.target.value)}
                placeholder="Nama kategori (misal: Kencan Jumat)"
                maxLength={32}
                className="min-h-[44px] rounded-xl border-2 border-ink bg-white px-3.5 py-2 text-sm font-extrabold text-ink"
              />
              <input
                type="text"
                value={catDesc}
                onChange={(e) => setCatDesc(e.target.value)}
                placeholder="Deskripsi singkat (opsional)"
                maxLength={80}
                className="min-h-[44px] rounded-xl border-2 border-ink bg-white px-3.5 py-2 text-sm font-bold text-ink"
              />
            </div>

            <div>
              <span className="block text-xs font-extrabold text-ink/80 mb-1.5">
                Pilih warna kartu kategori:
              </span>
              <div className="flex flex-wrap gap-2">
                {CUSTOM_PALETTE_OPTIONS.map((p, idx) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => setCatPaletteIdx(idx)}
                    className={`min-h-[38px] px-3 py-1 rounded-xl border-2 border-ink text-xs font-extrabold cursor-pointer ${
                      catPaletteIdx === idx
                        ? 'ring-2 ring-ink shadow-[3px_3px_0_#171717]'
                        : 'opacity-80'
                    }`}
                    style={{backgroundColor: p.bg, color: '#171717'}}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </div>

            {catError && (
              <p className="text-xs font-extrabold text-cred">{catError}</p>
            )}

            <button
              type="button"
              onClick={handleCreateCategory}
              className="game-btn min-h-[44px] px-4 py-2 rounded-xl bg-ink text-white font-display font-extrabold text-xs cursor-pointer"
            >
              Simpan Kategori Baru
            </button>
          </div>
        )}

        <div>
          <label
            htmlFor="custom-q-text"
            className="block text-xs font-extrabold uppercase tracking-wider text-ink/75 mb-2"
          >
            Isi Pertanyaan
          </label>
          <textarea
            id="custom-q-text"
            rows={3}
            value={qText}
            onChange={(e) => setQText(e.target.value)}
            placeholder="Contoh: Kalau minggu depan kita bebas kabur seharian tanpa jadwal, mau ngapain?"
            className="w-full rounded-2xl border-[3px] border-ink bg-white p-4 font-display text-base sm:text-lg font-extrabold text-ink placeholder:text-ink/40 focus:outline-none focus:ring-4 focus:ring-eyellow"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="custom-q-cat"
              className="block text-xs font-extrabold uppercase tracking-wider text-ink/75 mb-2"
            >
              Pilih Kategori
            </label>
            <select
              id="custom-q-cat"
              value={qCategory}
              onChange={(e) => setQCategory(e.target.value)}
              className="w-full min-h-[48px] rounded-2xl border-[2.5px] border-ink bg-white px-4 py-2.5 text-sm font-extrabold text-ink focus:outline-none focus:ring-2 focus:ring-upurple"
            >
              {CATEGORY_LIST.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
              {customCategories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name} (Custom)
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="block text-xs font-extrabold uppercase tracking-wider text-ink/75 mb-2">
              Kedalaman
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(['LIGHT', 'THOUGHTFUL', 'DEEP'] as QuestionDepth[]).map((d) => {
                const info = DEPTH_LEVEL_INFO[d];
                const active = qDepth === d;
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setQDepth(d)}
                    className={`min-h-[48px] px-1 rounded-xl border-2 border-ink text-[11px] font-extrabold cursor-pointer ${
                      active ? 'shadow-[3px_3px_0_#171717]' : 'bg-white text-ink/75'
                    }`}
                    style={{
                      backgroundColor: active ? info.bg : '#FFFFFF',
                      color: active ? info.text : '#171717',
                    }}
                  >
                    {info.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="block text-xs font-extrabold uppercase tracking-wider text-ink/75 mb-2">
              Suasana
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(['santai', 'seru', 'mendalam'] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setQVibe(v)}
                  className={`min-h-[48px] rounded-xl border-2 border-ink text-xs font-extrabold capitalize cursor-pointer ${
                    qVibe === v
                      ? 'bg-eyellow text-ink shadow-[3px_3px_0_#171717]'
                      : 'bg-white text-ink/75'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
        </div>

        <label className="flex items-center gap-3 cursor-pointer select-none rounded-2xl border-2 border-ink/35 bg-eyellow/25 px-4 py-3">
          <input
            type="checkbox"
            checked={includeRandomMix}
            onChange={(e) => setIncludeRandomMix(e.target.checked)}
            className="h-5 w-5 accent-upurple rounded cursor-pointer"
          />
          <span className="text-sm font-bold text-ink">
            Masukkan pertanyaan ini ke dalam deck{' '}
            <strong>Random Mix &amp; Semua Kategori</strong>
          </span>
        </label>

        {qError && (
          <p className="text-sm font-extrabold text-cred">{qError}</p>
        )}

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            className="game-btn min-h-[50px] px-6 py-3 rounded-2xl bg-upurple text-white font-display font-extrabold text-sm sm:text-base flex items-center gap-2 cursor-pointer"
          >
            {editingId ? (
              <>
                <Check className="w-5 h-5" />
                <span>SIMPAN PERUBAHAN</span>
              </>
            ) : (
              <>
                <Plus className="w-5 h-5" />
                <span>TAMBAH PERTANYAAN</span>
              </>
            )}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={handleCancelEdit}
              className="game-btn min-h-[50px] px-5 py-3 rounded-2xl bg-white text-ink font-display font-extrabold text-sm cursor-pointer"
            >
              Batal Edit
            </button>
          )}
        </div>
      </form>

      {customCategories.length > 0 && (
        <div className="space-y-3">
          <h2 className="font-display text-xl font-extrabold text-ink">
            Kategori Custom Tersimpan
          </h2>
          <div className="flex flex-wrap gap-3">
            {customCategories.map((cat) => (
              <div
                key={cat.id}
                className="flex items-center gap-3 rounded-2xl border-[2.5px] border-ink px-4 py-2.5 shadow-[4px_4px_0_#171717]"
                style={{backgroundColor: cat.accentColor}}
              >
                <span className="font-display text-sm font-extrabold text-ink">
                  {cat.name}
                </span>
                <button
                  type="button"
                  onClick={() => onDeleteCategory(cat.id)}
                  aria-label={`Hapus kategori ${cat.name}`}
                  className="min-h-[32px] min-w-[32px] flex items-center justify-center rounded-lg border-2 border-ink bg-white cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5 text-ink" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-4">
        <h2 className="font-display text-2xl font-extrabold text-ink">
          Daftar Pertanyaan Custom ({customQuestions.length})
        </h2>

        {customQuestions.length === 0 ? (
          <div className="game-card rounded-3xl bg-white p-8 text-center">
            <p className="font-display text-lg font-extrabold text-ink">
              Belum ada pertanyaan buatanmu sendiri.
            </p>
            <p className="text-sm font-medium text-ink/75 mt-1">
              Tulis pertanyaan pertama kalian di kotak di atas!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {customQuestions.map((q) => {
              const depthInfo = DEPTH_LEVEL_INFO[q.depth || 'THOUGHTFUL'];
              return (
                <article
                  key={q.id}
                  className="game-card rounded-3xl bg-white p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold text-ink/75">
                      <span className="px-2.5 py-0.5 rounded-lg border-2 border-ink bg-eyellow text-ink">
                        {resolveCatName(q.categoryId)}
                      </span>
                      <span
                        className="px-2 py-0.5 rounded-md border border-ink text-[10px]"
                        style={{
                          backgroundColor: depthInfo.bg,
                          color: depthInfo.text,
                        }}
                      >
                        {depthInfo.label}
                      </span>
                    </div>
                    <p className="mt-3 font-display text-lg font-extrabold text-ink">
                      “{q.text}”
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t-2 border-ink/15 gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateQuestion({
                          ...q,
                          includeInRandomMix: !q.includeInRandomMix,
                        })
                      }
                      className="text-xs font-extrabold text-upurple hover:underline cursor-pointer"
                    >
                      {q.includeInRandomMix
                        ? 'Aktif di Random Mix'
                        : 'Khusus Kategori Ini'}
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleStartEdit(q)}
                        aria-label="Edit pertanyaan"
                        className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl border-2 border-ink bg-white hover:bg-eyellow cursor-pointer"
                      >
                        <Edit3 className="w-4 h-4 text-ink" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteQuestion(q.id)}
                        aria-label="Hapus pertanyaan"
                        className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl border-2 border-ink bg-white hover:bg-cred hover:text-white cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
