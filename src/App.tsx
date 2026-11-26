import {useEffect, useMemo, useState} from 'react';
import {
  AppSettings,
  CustomCategory,
  CustomQuestion,
  GameSessionRecord,
  PageRoute,
  PlayersConfig,
  QuestionItem,
  UsedQuestionRecord,
} from './types';
import {BUILT_IN_QUESTIONS} from './data/questions';
import {
  appendHistoryRecord,
  clearAllLocalData,
  clearHistoryStorage,
  getDeterministicDailyIndex,
  loadCollectedStickers,
  loadCustomCategories,
  loadCustomQuestions,
  loadFavorites,
  loadHistory,
  loadPlayers,
  loadSettings,
  saveCollectedStickers,
  saveCustomCategories,
  saveCustomQuestions,
  saveFavorites,
  savePlayers,
  saveSettings,
} from './utils/storage';
import {
  getAllUsedQuestions,
  markQuestionAsUsed,
  resetUsedQuestionsHistory,
  updateUsedQuestionSkippedStatus,
} from './utils/questionHistoryDB';
import {soundFX} from './utils/sound';
import {Navigation} from './components/Navigation';
import {OfflineBanner} from './components/OfflineBanner';
import {RandomQuestionPlayground} from './components/RandomQuestionDrawer';
import {COLLECTIBLE_STICKERS} from './components/InteractivePlaygroundObjects';
import {HomePage} from './pages/HomePage';
import {PlayerSetupPage} from './pages/PlayerSetupPage';
import {FlipAndTalkPage} from './pages/FlipAndTalkPage';
import {CategoriesPage} from './pages/CategoriesPage';
import {CategoryDetailPage} from './pages/CategoryDetailPage';
import {FavoritesPage} from './pages/FavoritesPage';
import {CustomQuestionsPage} from './pages/CustomQuestionsPage';
import {HistoryPage} from './pages/HistoryPage';
import {SettingsPage} from './pages/SettingsPage';

export default function App() {
  const [route, setRoute] = useState<PageRoute>('home');
  const [activeCategoryId, setActiveCategoryId] = useState<string>('beyond-us');
  const [flipOpts, setFlipOpts] = useState<{
    category?: string;
    favoritesOnly?: boolean;
  }>({});
  const [showRandomModal, setShowRandomModal] = useState(false);

  const [players, setPlayers] = useState<PlayersConfig>(() => loadPlayers());
  const [favorites, setFavorites] = useState<string[]>(() => loadFavorites());
  const [customQuestions, setCustomQuestions] = useState<CustomQuestion[]>(() =>
    loadCustomQuestions()
  );
  const [customCategories, setCustomCategories] = useState<CustomCategory[]>(
    () => loadCustomCategories()
  );
  const [history, setHistory] = useState<GameSessionRecord[]>(() =>
    loadHistory()
  );
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());
  const [collectedStickers, setCollectedStickers] = useState<string[]>(() =>
    loadCollectedStickers()
  );

  // Permanent anti-repeat question history backed by IndexedDB
  const [usedQuestions, setUsedQuestions] = useState<UsedQuestionRecord[]>([]);
  const [usedHistoryLoaded, setUsedHistoryLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    getAllUsedQuestions()
      .then((records) => {
        if (active) {
          setUsedQuestions(records);
          setUsedHistoryLoaded(true);
        }
      })
      .catch(() => {
        if (active) setUsedHistoryLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const usedQuestionIds = useMemo(
    () => new Set(usedQuestions.map((u) => u.questionId)),
    [usedQuestions]
  );

  // Apply reduce-motion preference to root element
  useEffect(() => {
    if (settings.reduceMotion) {
      document.documentElement.classList.add('reduce-motion');
    } else {
      document.documentElement.classList.remove('reduce-motion');
    }
  }, [settings.reduceMotion]);

  // Combine built-in and custom questions
  const allQuestions: QuestionItem[] = useMemo(() => {
    const mappedCustom: QuestionItem[] = customQuestions.map((cq) => {
      const derivedDepth =
        cq.depth ||
        (cq.vibe === 'mendalam'
          ? 'DEEP'
          : cq.vibe === 'seru'
            ? 'THOUGHTFUL'
            : 'LIGHT');
      return {
        id: cq.id,
        categoryId: cq.categoryId,
        text: cq.text,
        vibe: cq.vibe,
        depth: derivedDepth,
        quick: derivedDepth === 'LIGHT',
        deep: derivedDepth === 'DEEP',
        specialType: 'SOLO_TURN',
        followUps: [
          'Kenapa pertanyaan ini yang kepikiran buat dibahas?',
          'Ada cerita seru di balik jawabanmu barusan?',
        ],
        isCustom: true,
        includeInRandomMix: cq.includeInRandomMix,
      };
    });
    return [...BUILT_IN_QUESTIONS, ...mappedCustom];
  }, [customQuestions]);

  // Pool for Random Mix / All Categories (respects includeInRandomMix on custom questions)
  const randomMixQuestions: QuestionItem[] = useMemo(() => {
    const customAllowedIds = new Set(
      customQuestions.filter((q) => q.includeInRandomMix).map((q) => q.id)
    );
    return allQuestions.filter(
      (q) => !q.isCustom || customAllowedIds.has(q.id)
    );
  }, [allQuestions, customQuestions]);

  const dailyQuestion = useMemo(() => {
    const idx = getDeterministicDailyIndex(BUILT_IN_QUESTIONS.length);
    return BUILT_IN_QUESTIONS[idx] || BUILT_IN_QUESTIONS[0];
  }, []);

  const navigate = (nextRoute: PageRoute) => {
    soundFX.tap(settings.soundEnabled);
    if (nextRoute === 'flip-and-talk') {
      const hasNames = Boolean(players.player1.trim() && players.player2.trim());
      if (!hasNames) {
        setRoute('player-setup');
        window.scrollTo({top: 0, behavior: 'smooth'});
        return;
      }
    }
    setRoute(nextRoute);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleStartFlipAndTalk = (opts?: {
    category?: string;
    favoritesOnly?: boolean;
  }) => {
    soundFX.tap(settings.soundEnabled);
    setFlipOpts(opts || {});
    const hasNames = Boolean(players.player1.trim() && players.player2.trim());
    setRoute(hasNames ? 'flip-and-talk' : 'player-setup');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleSavePlayersFromSetup = (nextPlayers: PlayersConfig) => {
    setPlayers(nextPlayers);
    savePlayers(nextPlayers);
    soundFX.tap(settings.soundEnabled);
    setRoute('flip-and-talk');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleSavePlayersFromSettings = (nextPlayers: PlayersConfig) => {
    setPlayers(nextPlayers);
    savePlayers(nextPlayers);
    soundFX.tap(settings.soundEnabled);
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [id, ...prev];
      saveFavorites(next);
      if (!exists) {
        soundFX.favorite(settings.soundEnabled);
      } else {
        soundFX.tap(settings.soundEnabled);
      }
      return next;
    });
  };

  const handleCollectSticker = (id: string) => {
    setCollectedStickers((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      saveCollectedStickers(next);
      if (next.length >= COLLECTIBLE_STICKERS.length) {
        soundFX.celebrate(settings.soundEnabled);
      } else {
        soundFX.favorite(settings.soundEnabled);
      }
      return next;
    });
  };

  const handleMarkQuestionUsed = async (record: UsedQuestionRecord) => {
    setUsedQuestions((prev) =>
      prev.some((item) => item.questionId === record.questionId)
        ? prev
        : [record, ...prev]
    );
    await markQuestionAsUsed(record);
  };

  const handleMarkQuestionSkipped = async (questionId: string) => {
    setUsedQuestions((prev) =>
      prev.map((item) =>
        item.questionId === questionId ? {...item, wasSkipped: true} : item
      )
    );
    await updateUsedQuestionSkippedStatus(questionId, true);
  };

  const handleResetUsedQuestions = async () => {
    await resetUsedQuestionsHistory();
    setUsedQuestions([]);
    soundFX.tap(settings.soundEnabled);
  };

  const handleAddCustomQuestion = (
    q: Omit<CustomQuestion, 'id' | 'createdAt'>
  ) => {
    const uniqueSuffix =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID().slice(0, 8)
        : `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const created: CustomQuestion = {
      ...q,
      id: `custom-q-${uniqueSuffix}`,
      createdAt: new Date().toISOString(),
    };
    const next = [created, ...customQuestions];
    setCustomQuestions(next);
    saveCustomQuestions(next);
    soundFX.favorite(settings.soundEnabled);
  };

  const handleUpdateCustomQuestion = (updated: CustomQuestion) => {
    const next = customQuestions.map((item) =>
      item.id === updated.id ? updated : item
    );
    setCustomQuestions(next);
    saveCustomQuestions(next);
    soundFX.tap(settings.soundEnabled);
  };

  const handleDeleteCustomQuestion = (id: string) => {
    const next = customQuestions.filter((item) => item.id !== id);
    setCustomQuestions(next);
    saveCustomQuestions(next);
    if (favorites.includes(id)) {
      const nextFavs = favorites.filter((f) => f !== id);
      setFavorites(nextFavs);
      saveFavorites(nextFavs);
    }
    soundFX.tap(settings.soundEnabled);
  };

  const handleAddCustomCategory = (
    c: Omit<CustomCategory, 'id' | 'createdAt'>
  ): string => {
    const id = `custom-cat-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
    const created: CustomCategory = {
      ...c,
      id,
      createdAt: new Date().toISOString(),
    };
    const next = [...customCategories, created];
    setCustomCategories(next);
    saveCustomCategories(next);
    soundFX.tap(settings.soundEnabled);
    return id;
  };

  const handleDeleteCustomCategory = (id: string) => {
    const nextCats = customCategories.filter((c) => c.id !== id);
    setCustomCategories(nextCats);
    saveCustomCategories(nextCats);
    const nextQs = customQuestions.map((q) =>
      q.categoryId === id ? {...q, categoryId: 'beyond-us'} : q
    );
    setCustomQuestions(nextQs);
    saveCustomQuestions(nextQs);
    soundFX.tap(settings.soundEnabled);
  };

  const handleSaveSession = (record: GameSessionRecord) => {
    const updated = appendHistoryRecord(record);
    setHistory(updated);
  };

  const handleUpdateSettings = (next: AppSettings) => {
    setSettings(next);
    saveSettings(next);
    soundFX.tap(next.soundEnabled);
  };

  const handleClearHistory = () => {
    clearHistoryStorage();
    setHistory([]);
    soundFX.tap(settings.soundEnabled);
  };

  const handleClearAllData = async () => {
    clearAllLocalData();
    await resetUsedQuestionsHistory();
    setPlayers({player1: '', player2: ''});
    setFavorites([]);
    setCustomQuestions([]);
    setCustomCategories([]);
    setHistory([]);
    setUsedQuestions([]);
    setCollectedStickers([]);
    setSettings({reduceMotion: false, soundEnabled: true});
  };

  const handleOpenCategory = (categoryId: string) => {
    soundFX.tap(settings.soundEnabled);
    setActiveCategoryId(categoryId);
    setRoute('category-detail');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <div className="min-h-screen flex flex-col text-ink bg-white">
      <Navigation
        currentRoute={route}
        onNavigate={navigate}
        favoritesCount={favorites.length}
      />
      <OfflineBanner />

      <main className="flex-1 pb-24 md:pb-12">
        {route === 'home' && (
          <HomePage
            players={players}
            allQuestions={randomMixQuestions}
            dailyQuestion={dailyQuestion}
            favorites={favorites}
            customQuestions={customQuestions}
            customCategories={customCategories}
            history={history}
            collectedStickers={collectedStickers}
            onCollectSticker={handleCollectSticker}
            onNavigate={navigate}
            onStartFlipAndTalk={handleStartFlipAndTalk}
            onOpenCategory={handleOpenCategory}
            onToggleFavorite={handleToggleFavorite}
            onOpenRandomModal={() => {
              soundFX.cardReveal(settings.soundEnabled);
              setShowRandomModal(true);
            }}
            onPlaySound={() => soundFX.cardReveal(settings.soundEnabled)}
          />
        )}

        {route === 'player-setup' && (
          <PlayerSetupPage
            players={players}
            onSavePlayers={handleSavePlayersFromSetup}
            onBack={() => navigate('home')}
          />
        )}

        {route === 'flip-and-talk' && (
          <FlipAndTalkPage
            players={players}
            allQuestions={allQuestions}
            customCategories={customCategories}
            favorites={favorites}
            soundEnabled={settings.soundEnabled}
            usedQuestionIds={usedQuestionIds}
            usedHistoryLoaded={usedHistoryLoaded}
            preselectedCategory={flipOpts.category}
            preselectedFavoritesOnly={flipOpts.favoritesOnly}
            onMarkQuestionUsed={handleMarkQuestionUsed}
            onMarkQuestionSkipped={handleMarkQuestionSkipped}
            onResetUsedQuestions={handleResetUsedQuestions}
            onEditPlayers={() => navigate('player-setup')}
            onToggleFavorite={handleToggleFavorite}
            onSaveSession={handleSaveSession}
            onGoHome={() => navigate('home')}
            onGoHistory={() => navigate('history')}
          />
        )}

        {route === 'categories' && (
          <CategoriesPage
            allQuestions={allQuestions}
            customCategories={customCategories}
            onOpenCategory={handleOpenCategory}
            onGoCustomQuestions={() => navigate('custom-questions')}
          />
        )}

        {route === 'category-detail' && (
          <CategoryDetailPage
            categoryId={activeCategoryId}
            allQuestions={allQuestions}
            customCategories={customCategories}
            favorites={favorites}
            onBack={() => navigate('categories')}
            onPlayCategory={(catId) =>
              handleStartFlipAndTalk({category: catId})
            }
            onToggleFavorite={handleToggleFavorite}
            onPlaySound={() => soundFX.cardReveal(settings.soundEnabled)}
          />
        )}

        {route === 'favorites' && (
          <FavoritesPage
            allQuestions={allQuestions}
            customCategories={customCategories}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onPlayFavorites={() =>
              handleStartFlipAndTalk({favoritesOnly: true})
            }
            onExploreCategories={() => navigate('categories')}
          />
        )}

        {route === 'custom-questions' && (
          <CustomQuestionsPage
            customQuestions={customQuestions}
            customCategories={customCategories}
            onAddQuestion={handleAddCustomQuestion}
            onUpdateQuestion={handleUpdateCustomQuestion}
            onDeleteQuestion={handleDeleteCustomQuestion}
            onAddCategory={handleAddCustomCategory}
            onDeleteCategory={handleDeleteCustomCategory}
          />
        )}

        {route === 'history' && (
          <HistoryPage
            history={history}
            usedQuestions={usedQuestions}
            totalActiveQuestions={allQuestions.length}
            onStartGame={() => handleStartFlipAndTalk()}
          />
        )}

        {route === 'settings' && (
          <SettingsPage
            players={players}
            settings={settings}
            usedQuestions={usedQuestions}
            totalActiveQuestions={allQuestions.length}
            onSavePlayers={handleSavePlayersFromSettings}
            onUpdateSettings={handleUpdateSettings}
            onResetUsedQuestions={handleResetUsedQuestions}
            onClearHistory={handleClearHistory}
            onClearAllData={handleClearAllData}
          />
        )}
      </main>

      {/* Bold Playground Footer */}
      <footer className="hidden md:block border-t-[3px] border-ink bg-eyellow py-6">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between text-xs font-extrabold text-ink">
          <span>BETWEEN US — A little game for two people.</span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => navigate('custom-questions')}
              className="hover:text-upurple underline cursor-pointer"
            >
              Custom Questions
            </button>
            <button
              type="button"
              onClick={() => navigate('settings')}
              className="hover:text-upurple underline cursor-pointer"
            >
              Privasi &amp; Pengaturan
            </button>
          </div>
        </div>
      </footer>

      {/* Quick Random Question Modal triggered from Hero */}
      {showRandomModal && (
        <RandomQuestionPlayground
          isModal
          allQuestions={randomMixQuestions}
          customCategories={customCategories}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onClose={() => setShowRandomModal(false)}
          onPlaySound={() => soundFX.cardReveal(settings.soundEnabled)}
        />
      )}
    </div>
  );
}
