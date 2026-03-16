import { useParams, useSearchParams, useNavigate, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import AnimeCardComponent from "@/components/AnimeCard";
import { Loader2, Filter, X, Check, Search, ChevronDown } from "lucide-react";
import { useState, useMemo, useRef, useEffect } from "react";

const ALL_GENRES = [
  "action", "adventure", "cars", "comedy", "dementia", "demons", "drama",
  "ecchi", "fantasy", "game", "harem", "historical", "horror", "isekai",
  "josei", "kids", "magic", "martial-arts", "mecha", "military", "music",
  "mystery", "parody", "police", "psychological", "romance", "samurai",
  "school", "sci-fi", "seinen", "shoujo", "shoujo-ai", "shounen",
  "shounen-ai", "slice-of-life", "space", "sports", "super-power",
  "supernatural", "thriller", "vampire",
];

export default function GenrePage() {
  const { genre } = useParams<{ genre: string }>();
  const [searchParams] = useSearchParams();
  const page = parseInt(searchParams.get("page") || "1");
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [genreSearch, setGenreSearch] = useState("");
  const [selectedGenres, setSelectedGenres] = useState<string[]>(genre ? [genre] : []);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const filteredGenres = useMemo(() => {
    if (!genreSearch.trim()) return ALL_GENRES;
    return ALL_GENRES.filter((g) => g.includes(genreSearch.toLowerCase()));
  }, [genreSearch]);

  const { data, isLoading } = useQuery({
    queryKey: ["genre", genre, page],
    queryFn: () => api.getGenre(genre!, page),
    enabled: !!genre,
    staleTime: 5 * 60 * 1000,
  });

  const toggleGenre = (g: string) => {
    setSelectedGenres((prev) =>
      prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g]
    );
  };

  const applyGenres = () => {
    if (selectedGenres.length > 0) {
      navigate(`/genre/${selectedGenres[0]}`);
    }
    setDropdownOpen(false);
  };

  const clearGenres = () => {
    setSelectedGenres([]);
    navigate("/genre");
    setDropdownOpen(false);
  };

  return (
    <div className="container mx-auto py-6 pb-24">
      <h1 className="text-2xl font-bold font-mono text-foreground mb-1">Anime Genres</h1>
      <div className="border-b border-border mb-6" />

      {genre && (
        <>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="text-lg font-bold font-mono text-foreground capitalize">
                {genre.replace(/-/g, " ")} Anime
              </h2>
              {data && (
                <p className="text-xs font-mono text-muted-foreground">
                  Showing {data.data.length} results on this page
                </p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode("grid")}
                className={`px-3 py-1.5 text-xs font-mono rounded-lg border transition-colors ${
                  viewMode === "grid"
                    ? "border-foreground text-foreground bg-secondary"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                Grid
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`px-3 py-1.5 text-xs font-mono rounded-lg border transition-colors ${
                  viewMode === "list"
                    ? "border-foreground text-foreground bg-secondary"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                List
              </button>
            </div>
          </div>

          {/* Genre filter */}
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 px-4 py-2 text-sm font-mono rounded-lg border border-border bg-card text-foreground hover:bg-secondary transition-colors"
              >
                <Filter size={14} /> Select Genres <ChevronDown size={14} />
              </button>
              {dropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-64 glass-card rounded-xl border border-border p-3 z-50 shadow-2xl animate-fade-in">
                  <div className="relative mb-2">
                    <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" size={13} />
                    <input
                      value={genreSearch}
                      onChange={(e) => setGenreSearch(e.target.value)}
                      placeholder="Search genres ..."
                      className="w-full bg-secondary text-foreground rounded-lg pl-8 pr-3 py-1.5 text-xs font-mono outline-none placeholder:text-muted-foreground"
                    />
                  </div>
                  <p className="text-[10px] font-mono text-muted-foreground mb-2">
                    {selectedGenres.length}/3 genres selected
                  </p>
                  <div className="max-h-48 overflow-y-auto space-y-0.5">
                    {filteredGenres.map((g) => (
                      <button
                        key={g}
                        onClick={() => toggleGenre(g)}
                        className={`w-full text-left px-2.5 py-1.5 text-xs font-mono rounded-lg flex items-center gap-2 transition-colors capitalize ${
                          selectedGenres.includes(g)
                            ? "bg-accent/20 text-accent"
                            : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                        }`}
                      >
                        {selectedGenres.includes(g) && <Check size={12} />}
                        {g.replace(/-/g, " ")}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <button
              onClick={applyGenres}
              className="px-4 py-2 text-sm font-mono rounded-lg border border-border bg-card text-foreground hover:bg-secondary transition-colors"
            >
              Apply
            </button>
            <button
              onClick={clearGenres}
              className="text-sm font-mono text-muted-foreground hover:text-foreground transition-colors"
            >
              Clear All
            </button>
          </div>

          {/* Selected genre chips */}
          {selectedGenres.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {selectedGenres.map((g) => (
                <span
                  key={g}
                  className="flex items-center gap-1.5 px-3 py-1 text-xs font-mono bg-secondary text-foreground rounded-lg capitalize"
                >
                  {g.replace(/-/g, " ")}
                  <button onClick={() => toggleGenre(g)} className="hover:text-destructive">
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
          )}
        </>
      )}

      {!genre && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
          {ALL_GENRES.map((g) => (
            <Link
              key={g}
              to={`/genre/${g}`}
              className="p-4 glass-card rounded-xl text-center capitalize text-sm font-mono text-foreground card-hover"
            >
              {g.replace(/-/g, " ")}
            </Link>
          ))}
        </div>
      )}

      {isLoading && (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin text-muted-foreground" size={32} />
        </div>
      )}

      {data && (
        <>
          {viewMode === "grid" ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3">
              {data.data.map((anime) => (
                <AnimeCardComponent key={anime.id} anime={anime} />
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {data.data.map((anime) => (
                <Link
                  key={anime.id}
                  to={`/anime/${anime.id}`}
                  className="flex items-center gap-3 p-3 glass-card rounded-xl card-hover"
                >
                  <img src={anime.poster} alt={anime.title} className="w-12 h-16 object-cover rounded-lg" loading="lazy" />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-mono font-bold text-foreground truncate">{anime.title}</h3>
                    <div className="flex gap-2 text-[10px] font-mono text-muted-foreground">
                      {anime.tvInfo?.showType && <span>{anime.tvInfo.showType}</span>}
                      {anime.tvInfo?.sub && <span>SUB: {anime.tvInfo.sub}</span>}
                      {anime.tvInfo?.dub && <span>DUB: {anime.tvInfo.dub}</span>}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {data.totalPage > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {page > 1 && (
                <button
                  onClick={() => navigate(`/genre/${genre}?page=${page - 1}`)}
                  className="px-4 py-2 bg-secondary text-secondary-foreground rounded-xl text-sm font-mono hover:bg-muted transition-colors"
                >
                  Previous
                </button>
              )}
              <span className="px-4 py-2 text-sm font-mono text-muted-foreground">
                Page {page} of {data.totalPage}
              </span>
              {page < data.totalPage && (
                <button
                  onClick={() => navigate(`/genre/${genre}?page=${page + 1}`)}
                  className="px-4 py-2 bg-secondary text-secondary-foreground rounded-xl text-sm font-mono hover:bg-muted transition-colors"
                >
                  Next
                </button>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
