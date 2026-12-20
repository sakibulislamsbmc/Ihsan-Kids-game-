import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import {auth, db, handleFirestoreError, OperationType} from '../firebase';

export interface LeaderboardRow {
  id: string;
  ownerUid: string;
  displayName: string;
  totalStars: number;
  bestSession: number;
  unlockedCount: number;
  updatedAtMs: number;
}

const LEADERBOARD_CACHE_KEY = 'chotoder_leaderboard_cache_v1';
const ACTIVE_WINDOW_MS = 5 * 60 * 1000;

function sanitizeName(name: string): string {
  const cleaned = name.trim().replace(/\s+/g, ' ');
  return (cleaned || 'সোনামণি').slice(0, 40);
}

function clampInt(value: number, max: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(max, Math.floor(value)));
}

export function loadCachedLeaderboard(): LeaderboardRow[] {
  try {
    const raw = localStorage.getItem(LEADERBOARD_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCachedLeaderboard(rows: LeaderboardRow[]) {
  try {
    localStorage.setItem(LEADERBOARD_CACHE_KEY, JSON.stringify(rows.slice(0, 25)));
  } catch {
    // ignore storage errors
  }
}

export async function fetchLeaderboard(): Promise<LeaderboardRow[]> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return loadCachedLeaderboard();
  }
  const path = 'leaderboard';
  try {
    const q = query(
      collection(db, path),
      where('totalStars', '>=', 0),
      orderBy('totalStars', 'desc'),
      limit(25),
    );
    const snap = await getDocs(q);
    const rows: LeaderboardRow[] = snap.docs.map((d) => {
      const data = d.data();
      const ts = data.updatedAt instanceof Timestamp ? data.updatedAt.toMillis() : Date.now();
      return {
        id: d.id,
        ownerUid: String(data.ownerUid || d.id),
        displayName: String(data.displayName || 'সোনামণি'),
        totalStars: typeof data.totalStars === 'number' ? data.totalStars : 0,
        bestSession: typeof data.bestSession === 'number' ? data.bestSession : 0,
        unlockedCount: typeof data.unlockedCount === 'number' ? data.unlockedCount : 0,
        updatedAtMs: ts,
      };
    });
    saveCachedLeaderboard(rows);
    return rows;
  } catch (error) {
    console.warn('Leaderboard fetch failed, using cache:', error);
    return loadCachedLeaderboard();
  }
}

export async function syncMyLeaderboardScore(params: {
  displayName: string;
  totalStars: number;
  bestSession: number;
  unlockedCount: number;
}): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  if (typeof navigator !== 'undefined' && !navigator.onLine) return;

  const path = `leaderboard/${user.uid}`;
  const ref = doc(db, 'leaderboard', user.uid);
  const safeName = sanitizeName(params.displayName);
  const totalStars = clampInt(params.totalStars, 1000000);
  const bestSession = clampInt(params.bestSession, 100000);
  const unlockedCount = clampInt(params.unlockedCount, 100);

  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        ownerUid: user.uid,
        displayName: safeName,
        totalStars,
        bestSession,
        unlockedCount,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        displayName: safeName,
        totalStars,
        bestSession,
        unlockedCount,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function setMyPresence(active: boolean): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  if (typeof navigator !== 'undefined' && !navigator.onLine && active) return;

  const path = `presence/${user.uid}`;
  const ref = doc(db, 'presence', user.uid);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        ownerUid: user.uid,
        active,
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        active,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    // Non-blocking presence failure (e.g. abrupt offline)
    console.warn('Presence update skipped:', error);
  }
}

export function subscribeLivePlayerCount(
  onCount: (count: number) => void,
): () => void {
  const path = 'presence';
  try {
    const q = query(collection(db, path), where('active', '==', true), limit(50));
    return onSnapshot(
      q,
      (snapshot) => {
        const now = Date.now();
        let activeCount = 0;
        snapshot.forEach((d) => {
          const data = d.data();
          const ts = data.updatedAt instanceof Timestamp ? data.updatedAt.toMillis() : now;
          if (now - ts <= ACTIVE_WINDOW_MS) {
            activeCount += 1;
          }
        });
        onCount(activeCount);
      },
      (error) => {
        console.warn('Presence listener error:', error);
      },
    );
  } catch {
    return () => {};
  }
}
