import {UsedQuestionRecord} from '../types';

const DB_NAME = 'between_us_db';
const DB_VERSION = 1;
const STORE_USED_QUESTIONS = 'used_questions';
const FALLBACK_KEY = 'between_us_v1_used_questions_fallback';

let dbPromise: Promise<IDBDatabase> | null = null;

function isIndexedDBAvailable(): boolean {
  return typeof window !== 'undefined' && typeof window.indexedDB !== 'undefined';
}

function openDatabase(): Promise<IDBDatabase> {
  if (!isIndexedDBAvailable()) {
    return Promise.reject(new Error('IndexedDB tidak tersedia di browser ini.'));
  }
  if (dbPromise) return dbPromise;

  dbPromise = new Promise<IDBDatabase>((resolve, reject) => {
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_USED_QUESTIONS)) {
        const store = db.createObjectStore(STORE_USED_QUESTIONS, {
          keyPath: 'questionId',
        });
        store.createIndex('firstShownAt', 'firstShownAt', {unique: false});
        store.createIndex('sessionId', 'sessionId', {unique: false});
        store.createIndex('categoryId', 'categoryId', {unique: false});
      }
    };

    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => {
        db.close();
        dbPromise = null;
      };
      resolve(db);
    };

    request.onerror = () => {
      dbPromise = null;
      reject(request.error || new Error('Gagal membuka IndexedDB.'));
    };
  });

  return dbPromise;
}

function readFallback(): UsedQuestionRecord[] {
  try {
    const raw = localStorage.getItem(FALLBACK_KEY);
    return raw ? (JSON.parse(raw) as UsedQuestionRecord[]) : [];
  } catch {
    return [];
  }
}

function writeFallback(records: UsedQuestionRecord[]): void {
  try {
    localStorage.setItem(FALLBACK_KEY, JSON.stringify(records));
  } catch {
    // Ignore quota limits
  }
}

export async function getAllUsedQuestions(): Promise<UsedQuestionRecord[]> {
  if (!isIndexedDBAvailable()) {
    return readFallback();
  }
  try {
    const db = await openDatabase();
    return await new Promise<UsedQuestionRecord[]>((resolve, reject) => {
      const tx = db.transaction(STORE_USED_QUESTIONS, 'readonly');
      const store = tx.objectStore(STORE_USED_QUESTIONS);
      const req = store.getAll();

      req.onsuccess = () => {
        const list = (req.result as UsedQuestionRecord[]) || [];
        list.sort(
          (a, b) =>
            new Date(b.firstShownAt).getTime() -
            new Date(a.firstShownAt).getTime()
        );
        resolve(list);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return readFallback();
  }
}

export async function getUsedQuestionIdsSet(): Promise<Set<string>> {
  const records = await getAllUsedQuestions();
  return new Set(records.map((r) => r.questionId));
}

export async function markQuestionAsUsed(
  record: UsedQuestionRecord
): Promise<void> {
  if (!isIndexedDBAvailable()) {
    const current = readFallback();
    if (!current.some((item) => item.questionId === record.questionId)) {
      writeFallback([record, ...current]);
    }
    return;
  }

  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_USED_QUESTIONS, 'readwrite');
      const store = tx.objectStore(STORE_USED_QUESTIONS);
      const checkReq = store.get(record.questionId);

      checkReq.onsuccess = () => {
        if (!checkReq.result) {
          store.put(record);
        }
      };

      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    const current = readFallback();
    if (!current.some((item) => item.questionId === record.questionId)) {
      writeFallback([record, ...current]);
    }
  }
}

export async function updateUsedQuestionSkippedStatus(
  questionId: string,
  wasSkipped: boolean
): Promise<void> {
  if (!isIndexedDBAvailable()) {
    const current = readFallback().map((item) =>
      item.questionId === questionId ? {...item, wasSkipped} : item
    );
    writeFallback(current);
    return;
  }

  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_USED_QUESTIONS, 'readwrite');
      const store = tx.objectStore(STORE_USED_QUESTIONS);
      const req = store.get(questionId);
      req.onsuccess = () => {
        const existing = req.result as UsedQuestionRecord | undefined;
        if (existing) {
          store.put({...existing, wasSkipped});
        }
      };
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore update failure cleanly
  }
}

export async function resetUsedQuestionsHistory(): Promise<void> {
  try {
    localStorage.removeItem(FALLBACK_KEY);
  } catch {
    // Ignore
  }

  if (!isIndexedDBAvailable()) {
    return;
  }

  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_USED_QUESTIONS, 'readwrite');
      const store = tx.objectStore(STORE_USED_QUESTIONS);
      store.clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Fallback already cleared
  }
}
