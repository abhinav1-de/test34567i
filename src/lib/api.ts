const BASE_URL = "https://hd1server.vercel.app/api";

export interface AnimeCard {
  id: string;
  title: string;
  japanese_title?: string;
  poster: string;
  duration?: string;
  tvInfo?: {
    showType?: string;
    rating?: string | null;
    quality?: string;
    sub?: number | string | null;
    dub?: number | string | null;
    eps?: number | string | null;
  };
  rank?: number;
}

export interface SpotlightAnime {
  id: string;
  title: string;
  japanese_title?: string;
  poster: string;
  description?: string;
  rank?: number;
  tvInfo?: {
    showType?: string;
    sub?: number | string | null;
    dub?: number | string | null;
    eps?: number | string | null;
    quality?: string;
    duration?: string;
  };
}

export interface TopTen {
  today: AnimeCard[];
  week: AnimeCard[];
  month: AnimeCard[];
}

export interface HomeData {
  spotlights: SpotlightAnime[];
  trending: AnimeCard[];
  topTen: TopTen;
  today: { schedule: AnimeCard[] };
  topAiring: AnimeCard[];
  mostPopular: AnimeCard[];
  mostFavorite: AnimeCard[];
  latestCompleted: AnimeCard[];
  latestEpisode: AnimeCard[];
  topUpcoming: AnimeCard[];
  recentlyAdded: AnimeCard[];
  genres: string[];
}

export interface AnimeInfo {
  adultContent: boolean;
  data_id: string;
  id: string;
  anilistId?: string;
  malId?: string;
  title: string;
  japanese_title?: string;
  synonyms?: string;
  poster: string;
  showType?: string;
  animeInfo: {
    Overview?: string;
    Japanese?: string;
    Synonyms?: string;
    Aired?: string;
    Premiered?: string;
    Duration?: string;
    Status?: string;
    "MAL Score"?: string;
    Genres?: string[];
    Studios?: string;
    Producers?: string[];
    tvInfo?: {
      rating?: string;
      quality?: string;
      sub?: string;
      dub?: string;
      showType?: string;
      duration?: string;
    };
  };
  charactersVoiceActors?: any[];
  recommended_data?: AnimeCard[];
  related_data?: AnimeCard[];
}

export interface Episode {
  episode_no: number;
  id: string;
  title: string;
  japanese_title?: string;
  filler: boolean;
}

export interface SearchResult {
  data: AnimeCard[];
  totalPage: number;
}

async function fetchApi<T>(path: string, signal?: AbortSignal): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      signal,
      headers: { Accept: "application/json" },
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") throw err;
    throw new Error("Network error — check your connection and try again.");
  }

  if (!res.ok) {
    if (res.status === 404) throw new Error("Content not found (404).");
    if (res.status >= 500) throw new Error("Server error — please try again later.");
    throw new Error(`Request failed with status ${res.status}.`);
  }

  let json: any;
  try {
    json = await res.json();
  } catch {
    throw new Error("Invalid response from server.");
  }

  if (!json.success) throw new Error("API returned an unsuccessful response.");
  return json.results as T;
}

export const api = {
  getHome: (signal?: AbortSignal) => fetchApi<HomeData>("/", signal),
  search: (keyword: string, page = 1, signal?: AbortSignal) =>
    fetchApi<SearchResult>(
      `/search?keyword=${encodeURIComponent(keyword)}&page=${page}`,
      signal,
    ),
  getInfo: (id: string, signal?: AbortSignal) =>
    fetchApi<{ data: AnimeInfo }>(`/info?id=${id}`, signal),
  getEpisodes: (id: string, signal?: AbortSignal) =>
    fetchApi<{ totalEpisodes: number; episodes: Episode[] }>(
      `/episodes/${id}`,
      signal,
    ),
  getGenre: (genre: string, page = 1, signal?: AbortSignal) =>
    fetchApi<{ data: AnimeCard[]; totalPage: number }>(
      `/genre/${genre}?page=${page}`,
      signal,
    ),
};

export function getPlayerUrl(episodeId: string, type: "sub" | "dub" = "sub") {
  const match = episodeId.match(/ep=(\d+)/);
  if (!match) return "";
  return `https://megaplay.buzz/stream/s-2/${match[1]}/${type}`;
}
