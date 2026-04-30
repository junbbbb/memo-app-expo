import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'memos.v1';

export async function loadMemos() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return [];
    const list = JSON.parse(raw);
    return Array.isArray(list) ? list : [];
  } catch (e) {
    return [];
  }
}

export async function saveMemos(memos) {
  await AsyncStorage.setItem(KEY, JSON.stringify(memos));
}

export async function upsertMemo({ id, title, content }) {
  const memos = await loadMemos();
  const now = Date.now();
  const safeTitle = (title || '').trim() || '제목 없음';
  if (id) {
    const idx = memos.findIndex((m) => m.id === id);
    if (idx >= 0) {
      memos[idx] = { ...memos[idx], title: safeTitle, content, updatedAt: now };
    }
  } else {
    memos.unshift({
      id: String(now) + Math.random().toString(36).slice(2, 6),
      title: safeTitle,
      content,
      updatedAt: now,
    });
  }
  memos.sort((a, b) => b.updatedAt - a.updatedAt);
  await saveMemos(memos);
  return memos;
}

export async function deleteMemo(id) {
  const memos = await loadMemos();
  const next = memos.filter((m) => m.id !== id);
  await saveMemos(next);
  return next;
}

export async function getMemo(id) {
  const memos = await loadMemos();
  return memos.find((m) => m.id === id) || null;
}
