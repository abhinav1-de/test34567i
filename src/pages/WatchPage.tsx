import { useParams, Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { api, getPlayerUrl } from "@/lib/api";
import { addRecentView } from "@/lib/recent-views";
import { getSubtitlePreference, saveSubtitlePreference } from "@/lib/preferences";
import { Loader2, ChevronLeft, ChevronRight, Search, Zap } from "lucide-react";
import { useState, useEffect, useMemo } from "react";

export default function WatchPage() {
  const { "*": rawId } = useParams();
  const [audioType, setAudioType] = useState<"sub" | "dub">(getSubtitlePreference);
  const [epSearch, setEpSearch] = useState("");

  const fullPath = rawId || "";
  const searchParams = new URLSearchParams(window.location.search);
  const epParam = searchParams.get("ep");
  const animeSlug = fullPath;
  const episodeId = epParam ? `${animeSlug}?ep=${epParam}` : "";
  const animeId = animeSlug;

  const { data: infoData } = useQuery({
    queryKey: ["info", animeId],
    queryFn: () => api.getInfo(animeId),
    enabled: !!animeId,
    staleTime: 5 * 60 * 1000,
  });

  const { data: epData, isLoading: epLoading } = useQuery({
    queryKey: ["episodes", animeId],
    queryFn: () => api.getEpisodes(animeId),
    enabled: !!animeId,
    staleTime: 5 * 60 * 1000,
  });

  const currentEp = useMemo(() => {
    if (!epData?.episodes || !epParam) return null;
    return epData.episodes.find((e) => e.id.includes(`ep=${epParam}`));
  }, [epData, epParam]);

  const currentIndex = useMemo(() => {
    if (!epData?.episodes || !currentEp) return -1;
    return epData.episodes.findIndex((e) => e.id === currentEp.id);
  }, [epData, currentEp]);

  const prevEp = currentIndex > 0 ? epData?.episodes[currentIndex - 1] : null;
  const nextEp = currentIndex >= 0 && epData?.episodes && currentIndex < epData.episodes.length - 1
    ? epData.episodes[currentIndex + 1]
    : null;

  const playerUrl = episodeId ? getPlayerUrl(episodeId, audioType) : "";

  const filteredEps = useMemo(() => {
    if (!epData?.episodes) return [];
    if (!epSearch.trim()) return epData.episodes;
    const q = epSearch.toLowerCase();
    return epData.episodes.filter(
      (ep) => ep.title.toLowerCase().includes(q) || String(ep.episode_no).includes(q)
    );
  }, [epData, epSearch]);

  useEffect(() => {
    if (infoData?.data && currentEp) {
      addRecentView({
        id: animeId,
        title: infoData.data.title,
        poster: infoData.data.poster,
        episodeNo: currentEp.episode_no,
        episodeId: currentEp.id,
      });
    }
  }, [infoData, currentEp, animeId]);

  const handleAudioChange = (type: "sub" | "dub") => {
    setAudioType(type);
    saveSubtitlePreference(type);
  };

  if (!epParam) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] text-muted-foreground font-mono text-sm">
        No episode selected.
      </div>
    );
  }

  return (
    <div className="pb-24">
      {/* Breadcrumb */}
      <div className="container mx-auto pt-3 pb-2">
        <div className="flex items-center gap-2 text-sm font-mono text-muted-foreground">
          <Link to={`/anime/${animeId}`} className="hover:text-foreground transition-colors flex items-center gap-1">
            <ChevronLeft size={14} />
            {infoData?.data?.title || animeId}
          </Link>
          <span>/</span>
          <span className="text-foreground font-bold">
            S1 E{currentEp?.episode_no || epParam}
          </span>
        </div>
      </div>

      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-4">
          {/* Left: Player */}
          <div>
            <div className="aspect-video bg-card rounded-xl overflow-hidden border border-border">
              {playerUrl ? (
                <iframe
                  src={playerUrl}
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  scrolling="no"
                  allowFullScreen
                  className="w-full h-full"
                />
              ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground font-mono text-sm">
                  Loading player...
                </div>
              )}
            </div>

            {/* Video Hosts / Sub-Dub Toggle */}
            <div className="mt-4 space-y-3">
              <h3 className="text-sm font-bold font-mono text-foreground">Video Hosts</h3>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => handleAudioChange("sub")}
                  className={`px-4 py-2 rounded-lg text-sm font-mono transition-colors border ${
                    audioType === "sub"
                      ? "bg-foreground text-background border-foreground font-bold"
                      : "border-border bg-card text-foreground hover:bg-secondary"
                  }`}
                >
                  English Sub
                </button>
                <button
                  onClick={() => handleAudioChange("dub")}
                  className={`px-4 py-2 rounded-lg text-sm font-mono transition-colors border ${
                    audioType === "dub"
                      ? "bg-foreground text-background border-foreground font-bold"
                      : "border-border bg-card text-foreground hover:bg-secondary"
                  }`}
                >
                  English Dub
                </button>
              </div>

              {/* Prev/Next */}
              <div className="flex gap-2">
                {prevEp && (
                  <Link
                    to={`/watch/${prevEp.id.split("?")[0]}?ep=${prevEp.id.match(/ep=(\d+)/)?.[1]}`}
                    className="flex items-center gap-1 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm font-mono hover:bg-muted transition-colors"
                  >
                    <ChevronLeft size={14} /> Prev Episode
                  </Link>
                )}
                {nextEp && (
                  <Link
                    to={`/watch/${nextEp.id.split("?")[0]}?ep=${nextEp.id.match(/ep=(\d+)/)?.[1]}`}
                    className="flex items-center gap-1 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm font-mono hover:bg-muted transition-colors"
                  >
                    Next Episode <ChevronRight size={14} />
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Right: Episodes Sidebar */}
          <div className="space-y-4">
            {/* Seasons placeholder */}
            <div>
              <h3 className="text-base font-bold font-mono text-foreground mb-3">Seasons</h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-2 rounded-lg text-sm font-mono bg-foreground text-background font-bold border border-foreground">
                  Season 1
                </span>
              </div>
            </div>

            {/* Episodes */}
            <div>
              <h3 className="text-base font-bold font-mono text-foreground mb-3">Episodes</h3>
              <div className="relative mb-3">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={14} />
                <input
                  value={epSearch}
                  onChange={(e) => setEpSearch(e.target.value)}
                  placeholder="Search episodes ..."
                  className="w-full bg-secondary text-foreground rounded-lg pl-9 pr-4 py-2 text-sm font-mono outline-none focus:ring-1 focus:ring-ring placeholder:text-muted-foreground"
                />
              </div>

              {epLoading && (
                <div className="flex justify-center py-8">
                  <Loader2 className="animate-spin text-muted-foreground" size={24} />
                </div>
              )}

              <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-1">
                {filteredEps.map((ep) => {
                  const isActive = ep.id.includes(`ep=${epParam}`);
                  return (
                    <Link
                      key={ep.id}
                      to={`/watch/${ep.id.split("?")[0]}?ep=${ep.id.match(/ep=(\d+)/)?.[1]}`}
                      className={`block p-3 rounded-xl transition-colors border ${
                        isActive
                          ? "border-foreground/30 bg-secondary"
                          : "border-border bg-card hover:bg-secondary"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-mono font-bold text-foreground truncate">
                            Episode {ep.episode_no} - {ep.title}
                          </h4>
                          <p className="text-xs font-mono text-muted-foreground mt-0.5">
                            Episode {ep.episode_no} · <span className="text-accent">English {audioType === "dub" ? "Dub" : "Sub"}</span>
                          </p>
                          <p className="text-xs font-mono text-muted-foreground mt-0.5 truncate">
                            {ep.title}
                          </p>
                          {isActive && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold mt-1.5 px-2 py-0.5 rounded border border-border bg-secondary text-foreground">
                              <Zap size={10} /> Now Playing
                            </span>
                          )}
                        </div>
                        <ChevronRight size={16} className="text-muted-foreground mt-1 shrink-0" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
