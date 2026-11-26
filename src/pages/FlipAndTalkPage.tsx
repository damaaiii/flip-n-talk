import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  AlertTriangle,
  Check,
  Coins,
  Edit3,
  Flame,
  Flag,
  Heart,
  History,
  Home,
  Infinity as InfinityIcon,
  Layers,
  RefreshCw,
  RotateCcw,
  SkipForward,
  Sparkles,
  Zap,
} from 'lucide-react';
import {
  CustomCategory,
  DepthFilter,
  GameModeId,
  GameSessionRecord,
  PlayersConfig,
  QuestionItem,
  RoundOption,
  SessionQuestionEntry,
  UsedQuestionRecord,
  VibeLevel,
} from '../types';
import {
  CATEGORY_LIST,
  CATEGORY_MAP,
  DEPTH_LEVEL_INFO,
  GAME_MODES,
} from '../data/categories';
import {Coin3D} from '../components/Coin3D';
import {QuestionCard} from '../components/QuestionCard';
import {
  ConfettiBurst,
  StickerHeart,
  StickerStar,
} from '../components/Decorations';
import {soundFX} from '../utils/sound';

interface FlipAndTalkPageProps {
  players: PlayersConfig;
  allQuestions: QuestionItem[];
  customCategories: CustomCategory[];
  favorites: string[];
  soundEnabled: boolean;
  usedQuestionIds: Set<string>;
  usedHistoryLoaded: boolean;
  preselectedCategory?: string;
  preselectedFavoritesOnly?: boolean;
  onMarkQuestionUsed: (record: UsedQuestionRecord) => Promise<void> | void;
  onMarkQuestionSkipped: (questionId: string) => Promise<void> | void;
  onResetUsedQuestions: () => Promise<void> | void;
  onEditPlayers: () => void;
  onToggleFavorite: (id: string) => void;
  onSaveSession: (record: GameSessionRecord) => void;
  onGoHome: () => void;
  onGoHistory: () => void;
}

type ArenaPhase = 'setup' | 'playing' | 'summary';
type CategoryScope = 'all' | 'favorites' | 'selected';

const WRAP_MESSAGES = [
  'Ternyata masih banyak hal yang bisa diceritakan!',
  'Satu sesi selesai, masih banyak cerita menunggu.',
  'Obrolan kalian belum habis, kan?',
  'Seru banget! Selalu ada sisi baru buat ditemuin bareng.',
];

const STOPWORDS = new Set([
  'yang',
  'kamu',
  'kita',
  'dari',
  'sama',
  'kalau',
  'paling',
  'pernah',
  'buat',
  'atau',
  'untuk',
  'dalam',
  'dengan',
  'lebih',
  'bisa',
  'satu',
  'apa',
  'ada',
  'dan',
  'itu',
  'ini',
  'akan',
  'jadi',
  'saat',
  'lagi',
  'bikin',
  'hal',
  'tentang',
  'kalian',
  'seperti',
  'merasa',
  'menurutmu',
  'sekarang',
]);

function tokenizeMeaning(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 3 && !STOPWORDS.has(w))
  );
}

function jaccardSimilarity(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  a.forEach((word) => {
    if (b.has(word)) inter += 1;
  });
  const union = a.size + b.size - inter;
  return union > 0 ? inter / union : 0;
}

function unbiasedRandomSide(): 'HEADS' | 'TAILS' {
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    const arr = new Uint32Array(1);
    window.crypto.getRandomValues(arr);
    return arr[0] % 2 === 0 ? 'HEADS' : 'TAILS';
  }
  return Math.random() < 0.5 ? 'HEADS' : 'TAILS';
}

export const FlipAndTalkPage: React.FC<FlipAndTalkPageProps> = ({
  players,
  allQuestions,
  customCategories,
  favorites,
  soundEnabled,
  usedQuestionIds,
  usedHistoryLoaded,
  preselectedCategory,
  preselectedFavoritesOnly,
  onMarkQuestionUsed,
  onMarkQuestionSkipped,
  onResetUsedQuestions,
  onEditPlayers,
  onToggleFavorite,
  onSaveSession,
  onGoHome,
  onGoHistory,
}) => {
  const [roundOption, setRoundOption] = useState<RoundOption>(10);
  const [categoryScope, setCategoryScope] = useState<CategoryScope>(
    preselectedFavoritesOnly
      ? 'favorites'
      : preselectedCategory
        ? 'selected'
        : 'all'
  );
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>(
    preselectedCategory && !preselectedFavoritesOnly
      ? [preselectedCategory]
      : []
  );
  const [selectedMode, setSelectedMode] = useState<GameModeId>('take-turns');
  const [selectedVibe, setSelectedVibe] = useState<VibeLevel>('semua');
  const [selectedDepth, setSelectedDepth] = useState<DepthFilter>('ALL');

  const [phase, setPhase] = useState<ArenaPhase>('setup');
  const [sessionId, setSessionId] = useState<string>('');
  const [roundNumber, setRoundNumber] = useState(1);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [skippedCount, setSkippedCount] = useState(0);
  const [playedCount, setPlayedCount] = useState(0);
  const [p1Turns, setP1Turns] = useState(0);
  const [p2Turns, setP2Turns] = useState(0);
  const [playedCategories, setPlayedCategories] = useState<string[]>([]);
  const [sessionLog, setSessionLog] = useState<SessionQuestionEntry[]>([]);

  const [coinSide, setCoinSide] = useState<'HEADS' | 'TAILS' | null>(null);
  const [isFlipping, setIsFlipping] = useState(false);
  const [spinDegrees, setSpinDegrees] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState<QuestionItem | null>(
    null
  );
  const [cardTick, setCardTick] = useState(0);
  const [poolExhaustedInGame, setPoolExhaustedInGame] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const [summaryRecord, setSummaryRecord] =
    useState<GameSessionRecord | null>(null);
  const [wrapMsgIndex, setWrapMsgIndex] = useState(0);

  // Synchronous mirror of permanent used IDs + active-round action lock to prevent race duplicates
  const usedIdsMirrorRef = useRef<Set<string>>(new Set(usedQuestionIds));
  const actionLockRef = useRef(false);

  useEffect(() => {
    usedIdsMirrorRef.current = new Set(usedQuestionIds);
  }, [usedQuestionIds]);

  const player1Name = players.player1 || 'Pemain 1';
  const player2Name = players.player2 || 'Pemain 2';

  const resolveCategoryLabel = (catId: string) => {
    if (CATEGORY_MAP[catId]) return CATEGORY_MAP[catId].name;
    const custom = customCategories.find((c) => c.id === catId);
    return custom ? custom.name : 'Custom';
  };

  const resolveCategoryColors = (catId: string) => {
    if (CATEGORY_MAP[catId]) {
      const c = CATEGORY_MAP[catId];
      return {bg: c.primaryBg, secondary: c.secondaryBg, text: c.textColor};
    }
    const custom = customCategories.find((c) => c.id === catId);
    if (custom) {
      return {
        bg: custom.accentColor,
        secondary: custom.secondaryColor,
        text: '#171717',
      };
    }
    return undefined;
  };

  // Matching pool before anti-repeat filter (strict: NO silent ignoring of user filters)
  const matchingPool = useMemo(() => {
    let pool = [...allQuestions];

    if (categoryScope === 'favorites') {
      pool = pool.filter((q) => favorites.includes(q.id));
    } else if (categoryScope === 'selected' && selectedCategoryIds.length > 0) {
      const catSet = new Set(selectedCategoryIds);
      pool = pool.filter((q) => catSet.has(q.categoryId));
    } else {
      pool = pool.filter((q) => !q.isCustom || q.includeInRandomMix !== false);
    }

    if (selectedMode === 'deep-talk') {
      pool = pool.filter(
        (q) => q.depth === 'DEEP' || q.depth === 'THOUGHTFUL'
      );
    } else if (selectedMode === 'quick-talk') {
      pool = pool.filter((q) => q.depth === 'LIGHT' || q.quick);
    }

    if (selectedDepth !== 'ALL') {
      pool = pool.filter((q) => q.depth === selectedDepth);
    }

    if (selectedVibe !== 'semua') {
      pool = pool.filter((q) => q.vibe === selectedVibe);
    }

    return pool;
  }, [
    allQuestions,
    categoryScope,
    selectedCategoryIds,
    selectedMode,
    selectedDepth,
    selectedVibe,
    favorites,
  ]);

  // Strict anti-repeat pool: NEVER include previously used questions
  const freshPool = useMemo(
    () => matchingPool.filter((q) => !usedQuestionIds.has(q.id)),
    [matchingPool, usedQuestionIds]
  );

  // Per-category remaining fresh count for badges in setup
  const freshCountByCategory = useMemo(() => {
    const map: Record<string, number> = {};
    allQuestions.forEach((q) => {
      if (!usedQuestionIds.has(q.id)) {
        map[q.categoryId] = (map[q.categoryId] || 0) + 1;
      }
    });
    return map;
  }, [allQuestions, usedQuestionIds]);

  const totalFreshAllCategories = useMemo(
    () =>
      allQuestions.filter(
        (q) =>
          (!q.isCustom || q.includeInRandomMix !== false) &&
          !usedQuestionIds.has(q.id)
      ).length,
    [allQuestions, usedQuestionIds]
  );

  const toggleCategorySelection = (catId: string) => {
    setCategoryScope('selected');
    setSelectedCategoryIds((prev) => {
      if (categoryScope !== 'selected') {
        return [catId];
      }
      if (prev.includes(catId)) {
        const next = prev.filter((id) => id !== catId);
        if (next.length === 0) {
          setCategoryScope('all');
        }
        return next;
      }
      return [...prev, catId];
    });
  };

  const pickAndCommitUniqueQuestion = (
    activePlayer: string,
    activeSessionId: string,
    currentSessionLog: SessionQuestionEntry[]
  ): QuestionItem | null => {
    const available = matchingPool.filter(
      (q) => !usedIdsMirrorRef.current.has(q.id)
    );
    if (available.length === 0) return null;

    // Prefer questions with minimal word/topic overlap against questions already shown in this session
    const priorTokens = currentSessionLog.map((e) => tokenizeMeaning(e.text));
    let chosen: QuestionItem;

    if (priorTokens.length === 0 || available.length === 1) {
      chosen = available[Math.floor(Math.random() * available.length)];
    } else {
      const scored = available.map((candidate) => {
        const candTokens = tokenizeMeaning(candidate.text);
        let maxSim = 0;
        for (const pTok of priorTokens) {
          const sim = jaccardSimilarity(candTokens, pTok);
          if (sim > maxSim) maxSim = sim;
        }
        return {candidate, maxSim};
      });
      const minSim = Math.min(...scored.map((s) => s.maxSim));
      const bestCandidates = scored
        .filter((s) => s.maxSim <= minSim + 0.06)
        .map((s) => s.candidate);
      chosen =
        bestCandidates[Math.floor(Math.random() * bestCandidates.length)];
    }

    // Immediately lock this question ID synchronously AND persist to IndexedDB
    usedIdsMirrorRef.current.add(chosen.id);
    const catName = resolveCategoryLabel(chosen.categoryId);
    const nowISO = new Date().toISOString();

    void onMarkQuestionUsed({
      questionId: chosen.id,
      questionText: chosen.text,
      categoryId: chosen.categoryId,
      categoryName: catName,
      depth: chosen.depth,
      firstShownAt: nowISO,
      playerName: activePlayer,
      sessionId: activeSessionId,
      wasSkipped: false,
    });

    return chosen;
  };

  const startSession = () => {
    if (!usedHistoryLoaded || freshPool.length === 0) return;
    soundFX.tap(soundEnabled);
    const newSessionId = `session-${Date.now()}`;
    setSessionId(newSessionId);
    setRoundNumber(1);
    setAnsweredCount(0);
    setSkippedCount(0);
    setPlayedCount(0);
    setP1Turns(0);
    setP2Turns(0);
    setPlayedCategories([]);
    setSessionLog([]);
    setCoinSide(null);
    setSpinDegrees(0);
    setCurrentQuestion(null);
    setPoolExhaustedInGame(false);
    setSummaryRecord(null);
    actionLockRef.current = false;
    setPhase('playing');
  };

  const handleFlipCoin = () => {
    if (isFlipping || currentQuestion || actionLockRef.current) return;

    // Check fresh pool before spinning
    const hasFresh = matchingPool.some(
      (q) => !usedIdsMirrorRef.current.has(q.id)
    );
    if (!hasFresh) {
      setPoolExhaustedInGame(true);
      return;
    }

    setPoolExhaustedInGame(false);
    setIsFlipping(true);
    setCurrentQuestion(null);
    soundFX.coinFlip(soundEnabled);

    const outcome = unbiasedRandomSide();
    const chosenPlayer = outcome === 'HEADS' ? player1Name : player2Name;
    const baseFullSpins = Math.floor(spinDegrees / 360) * 360 + 360 * 5;
    const targetDegrees =
      outcome === 'HEADS' ? baseFullSpins : baseFullSpins + 180;
    setSpinDegrees(targetDegrees);

    setTimeout(() => {
      setIsFlipping(false);
      setCoinSide(outcome);
      soundFX.coinLand(soundEnabled);

      const nextQ = pickAndCommitUniqueQuestion(
        chosenPlayer,
        sessionId,
        sessionLog
      );

      if (!nextQ) {
        setPoolExhaustedInGame(true);
        return;
      }

      if (outcome === 'HEADS') {
        setP1Turns((t) => t + 1);
      } else {
        setP2Turns((t) => t + 1);
      }

      const catName = resolveCategoryLabel(nextQ.categoryId);
      const entry: SessionQuestionEntry = {
        questionId: nextQ.id,
        text: nextQ.text,
        categoryId: nextQ.categoryId,
        categoryName: catName,
        depth: nextQ.depth,
        playerName: chosenPlayer,
        status: 'answered',
        shownAt: new Date().toISOString(),
      };

      setCurrentQuestion(nextQ);
      setSessionLog((prev) => [...prev, entry]);
      setPlayedCount((c) => c + 1);
      setPlayedCategories((prev) =>
        prev.includes(catName) ? prev : [...prev, catName]
      );
      setCardTick((k) => k + 1);
      setTimeout(() => soundFX.cardReveal(soundEnabled), 140);
    }, 1850);
  };

  const finishSession = (
    finalRounds: number,
    finalPlayed: number,
    finalAnswered: number,
    finalSkipped: number,
    finalCats: string[],
    finalP1: number,
    finalP2: number,
    finalLog: SessionQuestionEntry[]
  ) => {
    const fallbackCategoryLabels =
      categoryScope === 'all'
        ? ['Semua Kategori']
        : categoryScope === 'favorites'
          ? ['Pertanyaan Favorit']
          : selectedCategoryIds.map(resolveCategoryLabel);

    const record: GameSessionRecord = {
      id: sessionId || `session-${Date.now()}`,
      dateISO: new Date().toISOString(),
      totalRounds: finalRounds,
      totalPlayed: finalPlayed,
      totalAnswered: finalAnswered,
      totalSkipped: finalSkipped,
      categories: finalCats.length > 0 ? finalCats : fallbackCategoryLabels,
      mode: selectedMode,
      vibe: selectedVibe,
      roundSetting: roundOption,
      player1Name,
      player2Name,
      player1Turns: finalP1,
      player2Turns: finalP2,
      questionsLog: finalLog,
    };
    setSummaryRecord(record);
    setWrapMsgIndex(Math.floor(Math.random() * WRAP_MESSAGES.length));
    onSaveSession(record);
    soundFX.celebrate(soundEnabled);
    setPhase('summary');
  };

  const handleAnswered = () => {
    if (!currentQuestion || actionLockRef.current) return;
    actionLockRef.current = true;

    const nextAnswered = answeredCount + 1;
    setAnsweredCount(nextAnswered);

    const updatedLog = sessionLog.map((item, idx) =>
      idx === sessionLog.length - 1
        ? {...item, status: 'answered' as const}
        : item
    );
    setSessionLog(updatedLog);

    if (roundOption !== 'endless' && roundNumber >= roundOption) {
      finishSession(
        roundNumber,
        playedCount,
        nextAnswered,
        skippedCount,
        playedCategories,
        p1Turns,
        p2Turns,
        updatedLog
      );
      actionLockRef.current = false;
      return;
    }

    // Check if any fresh questions remain for the next round
    const remainingFresh = matchingPool.some(
      (q) => !usedIdsMirrorRef.current.has(q.id)
    );

    setRoundNumber((r) => r + 1);
    setCurrentQuestion(null);
    setCoinSide(null);

    if (!remainingFresh) {
      setPoolExhaustedInGame(true);
    }

    soundFX.tap(soundEnabled);
    actionLockRef.current = false;
  };

  const handleSkipQuestion = () => {
    if (!currentQuestion || actionLockRef.current) return;
    actionLockRef.current = true;

    const skippedId = currentQuestion.id;
    const activePlayer = coinSide === 'HEADS' ? player1Name : player2Name;

    // Mark skipped in IndexedDB (remains permanently used so it never returns)
    void onMarkQuestionSkipped(skippedId);

    const updatedWithSkip = sessionLog.map((item, idx) =>
      idx === sessionLog.length - 1
        ? {...item, status: 'skipped' as const}
        : item
    );
    const nextSkipped = skippedCount + 1;
    setSkippedCount(nextSkipped);

    // Draw another fresh unique question (for the same round & coin-selected player)
    const nextQ = pickAndCommitUniqueQuestion(
      activePlayer,
      sessionId,
      updatedWithSkip
    );

    if (!nextQ) {
      setSessionLog(updatedWithSkip);
      setCurrentQuestion(null);
      setPoolExhaustedInGame(true);
      actionLockRef.current = false;
      return;
    }

    const catName = resolveCategoryLabel(nextQ.categoryId);
    const nextEntry: SessionQuestionEntry = {
      questionId: nextQ.id,
      text: nextQ.text,
      categoryId: nextQ.categoryId,
      categoryName: catName,
      depth: nextQ.depth,
      playerName: activePlayer,
      status: 'answered',
      shownAt: new Date().toISOString(),
    };

    setSessionLog([...updatedWithSkip, nextEntry]);
    setCurrentQuestion(nextQ);
    setPlayedCount((c) => c + 1);
    setPlayedCategories((prev) =>
      prev.includes(catName) ? prev : [...prev, catName]
    );
    setCardTick((k) => k + 1);
    soundFX.cardReveal(soundEnabled);
    actionLockRef.current = false;
  };

  const handleEndEarly = () => {
    // If a card is currently on screen and hasn't had "UDAH JAWAB!" pressed, mark it skipped in log
    let finalLog = sessionLog;
    let finalSkipped = skippedCount;
    if (currentQuestion && sessionLog.length > 0) {
      const last = sessionLog[sessionLog.length - 1];
      if (last.questionId === currentQuestion.id) {
        finalLog = sessionLog.map((item, idx) =>
          idx === sessionLog.length - 1
            ? {...item, status: 'skipped' as const}
            : item
        );
        finalSkipped += 1;
        void onMarkQuestionSkipped(currentQuestion.id);
      }
    }

    const completedOrStartedRounds = currentQuestion
      ? roundNumber
      : Math.max(0, roundNumber - 1);

    finishSession(
      completedOrStartedRounds,
      playedCount,
      answeredCount,
      finalSkipped,
      playedCategories,
      p1Turns,
      p2Turns,
      finalLog
    );
  };

  const handleConfirmManualReset = async () => {
    await onResetUsedQuestions();
    usedIdsMirrorRef.current = new Set();
    setShowResetConfirm(false);
    setPoolExhaustedInGame(false);
  };

  // ===================== SUMMARY SCREEN =====================
  if (phase === 'summary' && summaryRecord) {
    const formattedDate = new Date(summaryRecord.dateISO).toLocaleDateString(
      'id-ID',
      {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }
    );
    const modeLabel =
      GAME_MODES.find((m) => m.id === summaryRecord.mode)?.name ||
      summaryRecord.mode;
    const summaryLog = summaryRecord.questionsLog || [];
    const totalRoundsDisplay =
      summaryRecord.totalRounds ?? summaryRecord.totalAnswered;
    const totalSkippedDisplay = summaryRecord.totalSkipped ?? 0;

    return (
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 relative">
        <ConfettiBurst active />

        <div className="game-card-lg animate-pop-in relative rounded-[34px] bg-upurple p-6 sm:p-10 text-center text-white">
          <StickerStar
            className="w-14 h-14 absolute -top-5 -left-3 -rotate-12 animate-float-slow"
            fill="#FFE600"
          />
          <StickerHeart
            className="w-12 h-12 absolute -top-4 -right-2 rotate-12 animate-wiggle"
            fill="#FF4EB8"
          />

          <span className="inline-block rounded-xl border-2 border-ink bg-eyellow px-4 py-1 text-xs font-extrabold tracking-widest text-ink -rotate-2">
            SESI SELESAI · {formattedDate.toUpperCase()}
          </span>

          <h1 className="mt-4 font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-white">
            THAT&apos;S A WRAP!
          </h1>

          <p className="mt-3 font-serif italic text-xl sm:text-2xl text-eyellow font-bold">
            “{WRAP_MESSAGES[wrapMsgIndex]}”
          </p>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3 text-left text-ink">
            <div className="rounded-2xl border-[2.5px] border-ink bg-white p-4">
              <p className="text-[11px] font-extrabold uppercase text-ink/65">
                Total Ronde
              </p>
              <p className="mt-1 font-display text-3xl font-extrabold tabular-nums">
                {totalRoundsDisplay}
              </p>
            </div>
            <div className="rounded-2xl border-[2.5px] border-ink bg-eyellow p-4">
              <p className="text-[11px] font-extrabold uppercase text-ink/75">
                Pertanyaan Muncul
              </p>
              <p className="mt-1 font-display text-3xl font-extrabold tabular-nums">
                {summaryRecord.totalPlayed}
              </p>
            </div>
            <div className="rounded-2xl border-[2.5px] border-ink bg-nmint p-4">
              <p className="text-[11px] font-extrabold uppercase text-ink/75">
                Berhasil Dijawab
              </p>
              <p className="mt-1 font-display text-3xl font-extrabold tabular-nums">
                {summaryRecord.totalAnswered}
              </p>
            </div>
            <div className="rounded-2xl border-[2.5px] border-ink bg-borange p-4">
              <p className="text-[11px] font-extrabold uppercase text-ink/80">
                Di-skip
              </p>
              <p className="mt-1 font-display text-3xl font-extrabold tabular-nums">
                {totalSkippedDisplay}
              </p>
            </div>
            <div className="rounded-2xl border-[2.5px] border-ink bg-hpink p-4">
              <p className="text-[11px] font-extrabold uppercase text-ink/80 truncate">
                Giliran {summaryRecord.player1Name}
              </p>
              <p className="mt-1 font-display text-3xl font-extrabold tabular-nums">
                {summaryRecord.player1Turns}×
              </p>
            </div>
            <div className="rounded-2xl border-[2.5px] border-ink bg-eblue text-white p-4">
              <p className="text-[11px] font-extrabold uppercase text-white/85 truncate">
                Giliran {summaryRecord.player2Name}
              </p>
              <p className="mt-1 font-display text-3xl font-extrabold tabular-nums">
                {summaryRecord.player2Turns}×
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-2xl border-[2.5px] border-ink bg-white px-4 py-3 text-sm font-extrabold text-ink flex flex-wrap items-center justify-center gap-2">
            <span>Mode: {modeLabel}</span>
            <span aria-hidden="true">·</span>
            <span>Kategori: {summaryRecord.categories.join(', ')}</span>
          </div>

          {summaryLog.length > 0 && (
            <div className="mt-5 rounded-2xl border-[2.5px] border-ink bg-white p-4 sm:p-5 text-left text-ink">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h2 className="font-display text-base sm:text-lg font-extrabold">
                  Daftar Pertanyaan yang Muncul ({summaryLog.length})
                </h2>
                <span className="text-[11px] font-extrabold text-upurple">
                  Terkunci permanen di riwayat anti-ulang
                </span>
              </div>
              <ul className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                {summaryLog.map((item, idx) => (
                  <li
                    key={`${item.questionId}-${idx}`}
                    className="rounded-xl border-2 border-ink bg-eyellow/15 p-3 text-xs sm:text-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <div className="flex flex-wrap items-center gap-1.5 font-extrabold">
                        <span className="tabular-nums text-ink/70">
                          #{idx + 1}
                        </span>
                        <span className="rounded border border-ink bg-eyellow px-1.5 py-0.5 text-[10px]">
                          {item.playerName}
                        </span>
                        <span className="rounded border border-ink bg-white px-1.5 py-0.5 text-[10px]">
                          {item.categoryName}
                        </span>
                        <span className="rounded border border-ink bg-nmint/60 px-1.5 py-0.5 text-[10px]">
                          {item.depth}
                        </span>
                      </div>
                      <span
                        className={`rounded-md border border-ink px-2 py-0.5 text-[10px] font-extrabold ${
                          item.status === 'skipped'
                            ? 'bg-borange text-ink'
                            : 'bg-nmint text-ink'
                        }`}
                      >
                        {item.status === 'skipped' ? 'Di-skip' : 'Dijawab'}
                      </span>
                    </div>
                    <p className="font-bold text-ink leading-snug">
                      “{item.text}”
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="game-btn min-h-[52px] px-6 py-3 rounded-2xl bg-eyellow text-ink font-display font-extrabold text-base flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              <span>MAIN LAGI</span>
            </button>
            <button
              type="button"
              onClick={onGoHistory}
              className="game-btn min-h-[52px] px-6 py-3 rounded-2xl bg-nmint text-ink font-display font-extrabold text-base flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <History className="w-4 h-4" />
              <span>LIHAT RIWAYAT</span>
            </button>
            <button
              type="button"
              onClick={onGoHome}
              className="game-btn min-h-[52px] px-6 py-3 rounded-2xl bg-white text-ink font-display font-extrabold text-base flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Home className="w-4 h-4" />
              <span>KEMBALI KE HOME</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  // ===================== ACTIVE GAME ARENA =====================
  if (phase === 'playing') {
    const activePlayerName =
      coinSide === 'HEADS'
        ? player1Name
        : coinSide === 'TAILS'
          ? player2Name
          : undefined;
    const roundBadge =
      roundOption === 'endless'
        ? `Ronde ${roundNumber} · Endless`
        : `Ronde ${roundNumber} / ${roundOption}`;
    const currentModeMeta = GAME_MODES.find((m) => m.id === selectedMode);

    return (
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Arena Top HUD */}
        <div className="game-card rounded-2xl bg-ink text-white px-4 py-3 flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-extrabold">
            <span className="tabular-nums bg-eyellow text-ink px-2.5 py-1 rounded-lg border-2 border-white">
              {roundBadge}
            </span>
            <span className="text-nmint">{currentModeMeta?.name}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums text-white/90">
              Dijawab: {answeredCount}
            </span>
            {skippedCount > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums text-eyellow">
                  Skip: {skippedCount}
                </span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span className="tabular-nums text-white/75">
              Sisa baru: {freshPool.length}
            </span>
          </div>

          <button
            type="button"
            onClick={handleEndEarly}
            className="min-h-[40px] px-3.5 py-1.5 rounded-xl border-2 border-white bg-cred text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <Flag className="w-3.5 h-3.5" />
            <span>Akhiri Sesi</span>
          </button>
        </div>

        {/* Turn scoreboard */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div
            className={`rounded-2xl border-[2.5px] border-ink px-4 py-3 flex items-center justify-between transition-transform ${
              coinSide === 'HEADS'
                ? 'bg-eyellow scale-[1.02] shadow-[5px_5px_0_#171717]'
                : 'bg-eyellow/55'
            }`}
          >
            <div className="min-w-0">
              <p className="text-[10px] font-extrabold uppercase text-ink/75">
                HEADS
              </p>
              <p className="font-display font-extrabold text-sm sm:text-base text-ink truncate">
                {player1Name}
              </p>
            </div>
            <span className="font-display text-lg font-extrabold tabular-nums text-ink ml-2">
              {p1Turns}×
            </span>
          </div>

          <div
            className={`rounded-2xl border-[2.5px] border-ink px-4 py-3 flex items-center justify-between transition-transform text-white ${
              coinSide === 'TAILS'
                ? 'bg-eblue scale-[1.02] shadow-[5px_5px_0_#171717]'
                : 'bg-eblue/75'
            }`}
          >
            <div className="min-w-0">
              <p className="text-[10px] font-extrabold uppercase text-white/80">
                TAILS
              </p>
              <p className="font-display font-extrabold text-sm sm:text-base truncate">
                {player2Name}
              </p>
            </div>
            <span className="font-display text-lg font-extrabold tabular-nums ml-2">
              {p2Turns}×
            </span>
          </div>
        </div>

        {/* Exhaustion Notification if pool hits 0 mid-session */}
        {poolExhaustedInGame && !currentQuestion ? (
          <div className="game-card-lg animate-pop-in rounded-[32px] bg-eyellow p-6 sm:p-8 text-ink space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-2xl border-2 border-ink bg-cred text-white flex items-center justify-center shrink-0">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
                  Semua pertanyaan baru di filter ini sudah habis!
                </h2>
                <p className="mt-1 text-sm sm:text-base font-bold text-ink/85">
                  Demi menjaga aturan anti-pengulangan permanen, pertanyaan yang
                  sudah pernah muncul nggak akan ditampilkan ulang otomatis.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={handleEndEarly}
                className="game-btn min-h-[48px] px-5 py-2.5 rounded-2xl bg-upurple text-white font-display font-extrabold text-sm flex items-center gap-2 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>Selesaikan &amp; Lihat Ringkasan</span>
              </button>

              {totalFreshAllCategories > 0 && categoryScope !== 'all' && (
                <button
                  type="button"
                  onClick={() => {
                    setCategoryScope('all');
                    setSelectedCategoryIds([]);
                    setSelectedDepth('ALL');
                    setSelectedVibe('semua');
                    setPoolExhaustedInGame(false);
                  }}
                  className="game-btn min-h-[48px] px-5 py-2.5 rounded-2xl bg-nmint text-ink font-display font-extrabold text-sm flex items-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>
                    Lanjut Pakai Semua Kategori ({totalFreshAllCategories} baru)
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setShowResetConfirm(true)}
                className="game-btn min-h-[48px] px-5 py-2.5 rounded-2xl bg-white text-ink font-display font-extrabold text-sm flex items-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Reset Riwayat Pertanyaan</span>
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Center Coin Arena */}
            <div className="game-card-lg rounded-[32px] bg-nmint/35 p-5 sm:p-8 flex flex-col items-center">
              <Coin3D
                side={coinSide}
                isFlipping={isFlipping}
                spinDegrees={spinDegrees}
                player1Name={player1Name}
                player2Name={player2Name}
                onFlip={handleFlipCoin}
                disabled={!!currentQuestion && !isFlipping}
              />

              {!currentQuestion && (
                <button
                  type="button"
                  onClick={handleFlipCoin}
                  disabled={isFlipping}
                  className="game-btn mt-4 min-h-[56px] px-8 py-3.5 rounded-2xl bg-cred text-white font-display font-extrabold text-lg flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60 disabled:cursor-wait whitespace-nowrap"
                >
                  <Coins className="w-5 h-5" />
                  <span>
                    {isFlipping ? 'SEDANG BERPUTAR...' : 'LEMPAR KOIN!'}
                  </span>
                </button>
              )}
            </div>

            {/* Revealed Question Card */}
            {currentQuestion && !isFlipping && (
              <div className="mt-6">
                <QuestionCard
                  cardKey={`${currentQuestion.id}-${cardTick}`}
                  question={currentQuestion}
                  categoryLabel={resolveCategoryLabel(
                    currentQuestion.categoryId
                  )}
                  categoryColors={resolveCategoryColors(
                    currentQuestion.categoryId
                  )}
                  playerName={activePlayerName}
                  roundLabel={roundBadge}
                  isFavorite={favorites.includes(currentQuestion.id)}
                  onToggleFavorite={onToggleFavorite}
                  onAnswered={handleAnswered}
                  onSkip={handleSkipQuestion}
                  showGameActions
                />
              </div>
            )}
          </>
        )}

        {/* Confirmation Modal for Manual Question History Reset */}
        {showResetConfirm && (
          <ResetHistoryConfirmModal
            onConfirm={handleConfirmManualReset}
            onCancel={() => setShowResetConfirm(false)}
          />
        )}
      </section>
    );
  }

  // ===================== SETUP PHASE =====================
  const usedInMatchingCount = matchingPool.length - freshPool.length;
  const isInsufficientForRounds =
    roundOption !== 'endless' &&
    freshPool.length > 0 &&
    freshPool.length < roundOption;

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="inline-block rounded-lg border-2 border-ink bg-eyellow px-3 py-0.5 font-hand text-xl font-bold text-ink -rotate-2">
            Arena Permainan Utama
          </span>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-ink">
            FLIP &amp; TALK
          </h1>
          <p className="mt-1 font-serif italic text-lg sm:text-xl text-ink/85 font-semibold">
            1 ronde, 1 koin, 1 pertanyaan unik yang nggak pernah berulang!
          </p>
        </div>

        <button
          type="button"
          onClick={onEditPlayers}
          className="game-btn self-start sm:self-auto min-h-[46px] px-4 py-2 rounded-2xl bg-nmint text-ink text-xs sm:text-sm font-extrabold flex items-center gap-2 cursor-pointer"
        >
          <Edit3 className="w-4 h-4" />
          <span>
            {player1Name} &amp; {player2Name}
          </span>
        </button>
      </div>

      <div className="space-y-7">
        {/* 1. Round Count */}
        <div className="game-card rounded-[28px] bg-white p-5 sm:p-6">
          <h2 className="font-display text-lg font-extrabold text-ink mb-3 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-upurple" />
            <span>1. Pilih Jumlah Ronde</span>
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {(
              [
                {value: 5, label: '5 Pertanyaan', sub: '5 ronde unik'},
                {value: 10, label: '10 Pertanyaan', sub: '10 ronde unik'},
                {value: 15, label: '15 Pertanyaan', sub: '15 ronde unik'},
                {
                  value: 'endless',
                  label: 'Endless Mode',
                  sub: 'Sampai habis atau stop',
                },
              ] as {value: RoundOption; label: string; sub: string}[]
            ).map((opt) => {
              const active = roundOption === opt.value;
              return (
                <button
                  key={String(opt.value)}
                  type="button"
                  onClick={() => setRoundOption(opt.value)}
                  className={`min-h-[70px] p-3.5 rounded-2xl border-[2.5px] border-ink text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-eyellow shadow-[4px_4px_0_#171717] -translate-y-0.5'
                      : 'bg-white hover:bg-eyellow/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-display font-extrabold text-sm sm:text-base text-ink">
                      {opt.label}
                    </span>
                    {opt.value === 'endless' && (
                      <InfinityIcon className="w-4 h-4 text-ink shrink-0" />
                    )}
                  </div>
                  <span className="block text-xs font-bold text-ink/75 mt-0.5">
                    {opt.sub}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Game Mode */}
        <div className="game-card rounded-[28px] bg-white p-5 sm:p-6">
          <h2 className="font-display text-lg font-extrabold text-ink mb-3 flex items-center gap-2">
            <Zap className="w-5 h-5 text-borange" />
            <span>2. Pilih Mode Permainan</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {GAME_MODES.map((mode) => {
              const active = selectedMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setSelectedMode(mode.id)}
                  className={`p-4 rounded-2xl border-[2.5px] border-ink text-left transition-all cursor-pointer ${
                    active
                      ? 'shadow-[5px_5px_0_#171717] -translate-y-0.5'
                      : 'bg-white hover:bg-eyellow/20'
                  }`}
                  style={{
                    backgroundColor: active ? mode.bgColor : undefined,
                    color: active ? mode.textColor : '#171717',
                  }}
                >
                  <div className="font-display font-extrabold text-base">
                    {mode.name}
                  </div>
                  <div className="text-xs font-extrabold opacity-85 mt-0.5">
                    {mode.tagline}
                  </div>
                  <p className="text-xs font-medium opacity-85 mt-2 leading-relaxed">
                    {mode.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Depth Level Selector (LIGHT / THOUGHTFUL / DEEP) */}
        <div className="game-card rounded-[28px] bg-white p-5 sm:p-6">
          <h2 className="font-display text-lg font-extrabold text-ink mb-3 flex items-center gap-2">
            <Layers className="w-5 h-5 text-eblue" />
            <span>3. Tingkat Kedalaman Pertanyaan</span>
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {(['ALL', 'LIGHT', 'THOUGHTFUL', 'DEEP'] as DepthFilter[]).map(
              (d) => {
                const active = selectedDepth === d;
                const info = d === 'ALL' ? null : DEPTH_LEVEL_INFO[d];
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setSelectedDepth(d)}
                    className={`p-3.5 rounded-2xl border-[2.5px] border-ink text-left cursor-pointer transition-all ${
                      active
                        ? 'shadow-[4px_4px_0_#171717] -translate-y-0.5'
                        : 'bg-white hover:bg-nmint/20'
                    }`}
                    style={{
                      backgroundColor: active
                        ? info
                          ? info.bg
                          : '#171717'
                        : undefined,
                      color: active ? (info ? info.text : '#FFFFFF') : '#171717',
                    }}
                  >
                    <div className="font-display font-extrabold text-sm">
                      {d === 'ALL' ? 'Campur Semua' : info?.label}
                    </div>
                    <div className="text-[11px] font-bold opacity-85 mt-0.5">
                      {d === 'ALL' ? 'Ringan sampai mendalam' : info?.desc}
                    </div>
                  </button>
                );
              }
            )}
          </div>
        </div>

        {/* 4. Category Selector (supports Single & Multi-Category!) */}
        <div className="game-card rounded-[28px] bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h2 className="font-display text-lg font-extrabold text-ink flex items-center gap-2">
              <Heart className="w-5 h-5 text-hpink" />
              <span>4. Pilih Kategori Topik</span>
            </h2>
            <span className="text-xs font-extrabold text-ink/65">
              Bisa pilih satu atau gabungkan beberapa kategori!
            </span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => {
                setCategoryScope('all');
                setSelectedCategoryIds([]);
              }}
              className={`min-h-[44px] px-4 py-2 rounded-xl border-2 border-ink text-xs sm:text-sm font-extrabold cursor-pointer transition-colors ${
                categoryScope === 'all'
                  ? 'bg-ink text-eyellow shadow-[3px_3px_0_#FF4EB8]'
                  : 'bg-white text-ink hover:bg-eyellow/40'
              }`}
            >
              Semua Kategori ({totalFreshAllCategories} baru)
            </button>

            {favorites.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setCategoryScope('favorites');
                  setSelectedCategoryIds([]);
                }}
                className={`min-h-[44px] px-4 py-2 rounded-xl border-2 border-ink text-xs sm:text-sm font-extrabold cursor-pointer transition-colors ${
                  categoryScope === 'favorites'
                    ? 'bg-hpink text-ink shadow-[3px_3px_0_#171717]'
                    : 'bg-hpink/30 text-ink hover:bg-hpink/60'
                }`}
              >
                Pertanyaan Favorit (
                {
                  allQuestions.filter(
                    (q) => favorites.includes(q.id) && !usedQuestionIds.has(q.id)
                  ).length
                }{' '}
                baru)
              </button>
            )}

            {CATEGORY_LIST.map((cat) => {
              const active =
                categoryScope === 'selected' &&
                selectedCategoryIds.includes(cat.id);
              const freshInCat = freshCountByCategory[cat.id] || 0;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => toggleCategorySelection(cat.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-xl border-2 border-ink text-xs sm:text-sm font-extrabold cursor-pointer transition-all flex items-center gap-1.5 ${
                    active ? 'shadow-[3px_3px_0_#171717]' : 'hover:opacity-90'
                  }`}
                  style={{
                    backgroundColor: active ? cat.primaryBg : '#FFFFFF',
                    color: active ? cat.textColor : '#171717',
                  }}
                >
                  <span>{cat.name}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] border border-ink tabular-nums ${
                      freshInCat === 0
                        ? 'bg-cred text-white'
                        : 'bg-white text-ink'
                    }`}
                  >
                    {freshInCat} baru
                  </span>
                </button>
              );
            })}

            {customCategories.map((cat) => {
              const active =
                categoryScope === 'selected' &&
                selectedCategoryIds.includes(cat.id);
              const freshInCat = freshCountByCategory[cat.id] || 0;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => toggleCategorySelection(cat.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-xl border-2 border-ink text-xs sm:text-sm font-extrabold cursor-pointer transition-all flex items-center gap-1.5 ${
                    active ? 'shadow-[3px_3px_0_#171717]' : ''
                  }`}
                  style={{
                    backgroundColor: active ? cat.accentColor : '#FFFFFF',
                    color: '#171717',
                  }}
                >
                  <span>{cat.name}</span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] border border-ink bg-white text-ink tabular-nums">
                    {freshInCat} baru
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 5. Atmosphere / Vibe */}
        <div className="game-card rounded-[28px] bg-white p-5 sm:p-6">
          <h2 className="font-display text-lg font-extrabold text-ink mb-3 flex items-center gap-2">
            <Flame className="w-5 h-5 text-cred" />
            <span>5. Suasana Obrolan</span>
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {(
              [
                {id: 'semua', label: 'Campur Semua', bg: '#FFE600', text: '#171717'},
                {id: 'santai', label: 'Santai', bg: '#00DDAA', text: '#171717'},
                {id: 'seru', label: 'Seru', bg: '#FF7A00', text: '#171717'},
                {
                  id: 'mendalam',
                  label: 'Mendalam',
                  bg: '#713BFF',
                  text: '#FFFFFF',
                },
              ] as {id: VibeLevel; label: string; bg: string; text: string}[]
            ).map((v) => {
              const active = selectedVibe === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setSelectedVibe(v.id)}
                  className={`min-h-[46px] px-4 py-2.5 rounded-2xl border-2 border-ink font-display font-extrabold text-sm cursor-pointer transition-all ${
                    active
                      ? 'shadow-[3px_3px_0_#171717]'
                      : 'bg-white text-ink hover:bg-eyellow/25'
                  }`}
                  style={{
                    backgroundColor: active ? v.bg : '#FFFFFF',
                    color: active ? v.text : '#171717',
                  }}
                >
                  {v.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Exhaustion or Partial Availability Notice + Start CTA */}
        {freshPool.length === 0 ? (
          <div className="rounded-[30px] border-[3.5px] border-ink bg-cred/15 p-5 sm:p-7 shadow-[7px_7px_0_#171717] space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-2xl border-2 border-ink bg-cred text-white flex items-center justify-center shrink-0">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <p className="font-display text-xl sm:text-2xl font-extrabold text-ink">
                  {matchingPool.length === 0
                    ? 'Tidak ada pertanyaan yang cocok dengan kombinasi filter ini.'
                    : `Semua ${matchingPool.length} pertanyaan di pilihan ini sudah pernah muncul!`}
                </p>
                <p className="text-xs sm:text-sm font-bold text-ink/85 mt-1">
                  {matchingPool.length === 0
                    ? 'Coba ubah mode, tingkat kedalaman, atau suasana obrolan agar cocok.'
                    : 'Pertanyaan lama tidak akan diulang otomatis. Pilih kategori/filter lain atau aktifkan kembali pertanyaan lama secara manual.'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setCategoryScope('all');
                  setSelectedCategoryIds([]);
                  setSelectedMode('take-turns');
                  setSelectedDepth('ALL');
                  setSelectedVibe('semua');
                }}
                className="game-btn min-h-[46px] px-5 py-2.5 rounded-xl bg-eyellow text-ink font-display font-extrabold text-sm cursor-pointer"
              >
                Pilih Kategori / Filter Lain
              </button>

              {matchingPool.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowResetConfirm(true)}
                  className="game-btn min-h-[46px] px-5 py-2.5 rounded-xl bg-white text-ink font-display font-extrabold text-sm flex items-center gap-2 cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Reset Riwayat Pertanyaan</span>
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="rounded-[30px] border-[3.5px] border-ink bg-eyellow p-5 sm:p-7 shadow-[7px_7px_0_#171717] space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="font-display text-xl sm:text-2xl font-extrabold text-ink">
                  {usedHistoryLoaded
                    ? `${freshPool.length} pertanyaan baru siap dimainkan!`
                    : 'Memuat riwayat pertanyaan...'}
                </p>
                <p className="text-xs sm:text-sm font-bold text-ink/80 mt-0.5">
                  Anti-ulang permanen aktif ({usedInMatchingCount} sudah pernah
                  muncul di filter ini) · Hasil koin acak murni
                </p>
              </div>
              <button
                type="button"
                onClick={startSession}
                disabled={!usedHistoryLoaded || freshPool.length === 0}
                className="game-btn w-full sm:w-auto min-h-[56px] px-8 py-3.5 rounded-2xl bg-cred text-white font-display font-extrabold text-lg flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50 whitespace-nowrap"
              >
                <Coins className="w-5 h-5" />
                <span>MULAI SESI!</span>
              </button>
            </div>

            {isInsufficientForRounds && (
              <div className="rounded-2xl border-2 border-ink bg-white px-4 py-3 text-xs sm:text-sm font-bold text-ink flex items-start gap-2">
                <SkipForward className="w-4 h-4 text-borange shrink-0 mt-0.5" />
                <span>
                  Pertanyaan baru yang tersisa hanya{' '}
                  <strong>{freshPool.length}</strong> dari target{' '}
                  <strong>{roundOption} ronde</strong>. Sesi akan berjalan
                  maksimal {freshPool.length} pertanyaan baru tanpa mengulang
                  pertanyaan lama.
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {showResetConfirm && (
        <ResetHistoryConfirmModal
          onConfirm={handleConfirmManualReset}
          onCancel={() => setShowResetConfirm(false)}
        />
      )}
    </section>
  );
};

const ResetHistoryConfirmModal: React.FC<{
  onConfirm: () => void;
  onCancel: () => void;
}> = ({onConfirm, onCancel}) => (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-ink/75 backdrop-blur-xs p-4"
    role="dialog"
    aria-modal="true"
    aria-labelledby="reset-q-history-modal-title"
  >
    <div className="game-card-lg animate-pop-in w-full max-w-md rounded-[30px] bg-white p-6 text-ink">
      <div className="flex items-center gap-2.5 text-cred">
        <AlertTriangle className="w-6 h-6 shrink-0" />
        <h3
          id="reset-q-history-modal-title"
          className="font-display text-xl font-extrabold text-ink"
        >
          Reset Riwayat Pertanyaan?
        </h3>
      </div>
      <p className="mt-2.5 text-sm font-bold text-ink/85 leading-relaxed">
        Semua pertanyaan yang sudah pernah muncul akan tersedia kembali untuk
        dimainkan di FLIP &amp; TALK. Nama pemain, favorit, pertanyaan custom,
        dan riwayat sesi sebelumnya tidak akan ikut terhapus.
      </p>
      <div className="mt-5 flex gap-3">
        <button
          type="button"
          onClick={onConfirm}
          className="game-btn flex-1 min-h-[46px] rounded-xl bg-cred text-white font-display font-extrabold text-sm cursor-pointer"
        >
          Ya, Aktifkan Lagi
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="game-btn flex-1 min-h-[46px] rounded-xl bg-eyellow text-ink font-display font-extrabold text-sm cursor-pointer"
        >
          Batal
        </button>
      </div>
    </div>
  </div>
);
