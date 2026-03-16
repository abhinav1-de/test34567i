const STORAGE_KEY = "z-anime-recent-views";
const MAX_RECENT = 20;

export interface RecentView {
  id: string;
  title: string;
  poster: string;
  episodeNo?: number;
  episodeId?: string;
  timestamp: number;
}

export function getRecentViews(): RecentView[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function addRecentView(view: Omit<RecentView, "timestamp">) {
  const views = getRecentViews().filter((v) => v.id !== view.id);
  views.unshift({ ...view, timestamp: Date.now() });
  if (views.length > MAX_RECENT) views.pop();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(views));
}

export function removeRecentView(id: string) {
  const views = getRecentViews().filter((v) => v.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(views));
}

export function clearRecentViews() {
  localStorage.removeItem(STORAGE_KEY);
}
