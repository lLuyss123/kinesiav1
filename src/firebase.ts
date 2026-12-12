import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  getDocFromServer,
  setDoc,
  updateDoc,
  addDoc,
  collection,
  query,
  where,
  orderBy,
  limit,
  getDocs,
  serverTimestamp,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
testConnection();

export interface UserProgress {
  uid: string;
  displayName: string;
  initials: string;
  xp: number;
  streakDays: number;
  level: number;
  completedLessonIds: string[];
  practicedSignIds: string[];
  badges: string[];
  gamesPlayed: number;
  dailyGoalDone: boolean;
}

export interface GameSessionRecord {
  id?: string;
  uid: string;
  gameType: 'memoria' | 'adivina' | 'deletreo' | 'leccion';
  title: string;
  score: number;
  xpEarned: number;
  durationSec: number;
  createdAt?: unknown;
}

export function computeInitials(name: string): string {
  const clean = name.trim().replace(/\s+/g, ' ');
  if (!clean) return 'KR';
  const parts = clean.split(' ');
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase().slice(0, 4);
}

export function sanitizeDisplayName(name: string): string {
  const trimmed = name.trim().replace(/\s+/g, ' ');
  return (trimmed || 'Estudiante KINESIA').slice(0, 80);
}

export function computeLevelFromXp(xp: number): number {
  return Math.max(1, Math.floor(xp / 170) + 1);
}

export function defaultUserProgress(uid: string, displayName: string): UserProgress {
  const safeName = sanitizeDisplayName(displayName);
  return {
    uid,
    displayName: safeName,
    initials: computeInitials(safeName),
    xp: 340,
    streakDays: 5,
    level: 2,
    completedLessonIds: ['vocales'],
    practicedSignIds: ['A', 'E', 'I', 'O', 'U'],
    badges: ['vocales-master'],
    gamesPlayed: 3,
    dailyGoalDone: false,
  };
}

export async function signInWithGooglePopup(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutFirebase(): Promise<void> {
  await firebaseSignOut(auth);
}

export async function ensureFirestoreUserProfile(user: User): Promise<UserProgress> {
  const path = `users/${user.uid}`;
  const ref = doc(db, 'users', user.uid);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data() as Partial<UserProgress>;
      return {
        uid: user.uid,
        displayName: sanitizeDisplayName(data.displayName || user.displayName || 'Estudiante KINESIA'),
        initials: (data.initials || computeInitials(data.displayName || user.displayName || 'EK')).slice(0, 4),
        xp: typeof data.xp === 'number' ? data.xp : 340,
        streakDays: typeof data.streakDays === 'number' ? data.streakDays : 5,
        level: typeof data.level === 'number' ? data.level : 2,
        completedLessonIds: Array.isArray(data.completedLessonIds) ? data.completedLessonIds.slice(0, 20) : ['vocales'],
        practicedSignIds: Array.isArray(data.practicedSignIds) ? data.practicedSignIds.slice(0, 50) : ['A', 'E', 'I', 'O', 'U'],
        badges: Array.isArray(data.badges) ? data.badges.slice(0, 20) : ['vocales-master'],
        gamesPlayed: typeof data.gamesPlayed === 'number' ? data.gamesPlayed : 3,
        dailyGoalDone: Boolean(data.dailyGoalDone),
      };
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }

  const initial = defaultUserProgress(
    user.uid,
    user.displayName || user.email?.split('@')[0] || 'Camila Rojas'
  );
  try {
    await setDoc(ref, {
      ...initial,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return initial;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateFirestoreUserProgress(progress: UserProgress): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid || uid !== progress.uid) return;
  const path = `users/${uid}`;
  const ref = doc(db, 'users', uid);
  const safeName = sanitizeDisplayName(progress.displayName);
  try {
    await updateDoc(ref, {
      displayName: safeName,
      initials: computeInitials(safeName),
      xp: Math.max(0, Math.min(10000000, Math.round(progress.xp))),
      streakDays: Math.max(0, Math.min(36500, Math.round(progress.streakDays))),
      level: Math.max(1, Math.min(1000, Math.round(progress.level))),
      completedLessonIds: progress.completedLessonIds.slice(0, 20).map((s) => String(s).slice(0, 64)),
      practicedSignIds: progress.practicedSignIds.slice(0, 50).map((s) => String(s).slice(0, 64)),
      badges: progress.badges.slice(0, 20).map((s) => String(s).slice(0, 64)),
      gamesPlayed: Math.max(0, Math.min(1000000, Math.round(progress.gamesPlayed))),
      dailyGoalDone: Boolean(progress.dailyGoalDone),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function recordFirestoreGameSession(session: Omit<GameSessionRecord, 'id' | 'createdAt'>): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid || uid !== session.uid) return;
  const path = `users/${uid}/gameSessions`;
  try {
    await addDoc(collection(db, 'users', uid, 'gameSessions'), {
      uid,
      gameType: session.gameType,
      title: session.title.slice(0, 80),
      score: Math.max(0, Math.min(100, Math.round(session.score))),
      xpEarned: Math.max(0, Math.min(500, Math.round(session.xpEarned))),
      durationSec: Math.max(0, Math.min(7200, Math.round(session.durationSec))),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function loadRecentGameSessions(uid: string): Promise<GameSessionRecord[]> {
  if (!auth.currentUser || auth.currentUser.uid !== uid) return [];
  const path = `users/${uid}/gameSessions`;
  try {
    const q = query(
      collection(db, 'users', uid, 'gameSessions'),
      where('uid', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(10)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<GameSessionRecord, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}
