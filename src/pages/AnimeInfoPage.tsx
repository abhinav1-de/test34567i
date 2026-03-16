import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Loader2, Play, Star, Calendar, Clock, Tv, Heart, Info } from "lucide-react";
import AnimeCardComponent from "@/components/AnimeCard";
import { useState } from "react";

export default function AnimeInfoPage() {
  const { id } = useParams<{ id: string }>();
  const [showOverview, setShowOverview] = useState(true);

  const { data: infoData, isLoading: infoLoading } = useQuery({
    queryKey: ["info", id],
    queryFn: () => api.getInfo(id!),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });

  const { data: epData } = useQuery({
    queryKey: ["episodes", id],
    queryFn: () => api.getEpisodes(id!),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });

  if (infoLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-muted-foreground" size={32} />
      </div>
    );
  }

  const anime = infoData?.data;
  if (!anime) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] text-muted-foreground font-mono text-sm">
        Anime not found.
      </div>
    );
  }

  const info = anime.animeInfo;
  const totalSeasons = info?.Aired ? Math.ceil((epData?.totalEpisodes || 12) / 24) : 1;

  return (
    <div className="pb-24">
      {/* Hero Banner */}
      <div className="relative h-[45vh] md:h-[55vh] overflow-hidden">
        <img
          src={anime.poster}
          alt=""
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />
      </div>

      <div className="container mx-auto -mt-52 md:-mt-64 relative z-10 pb-10">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Left: Info */}
          <div className="flex-1 space-y-4">
            {/* Year & Type badges */}
            <div className="flex items-center gap-2">
              {info?.Aired && (
                <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-secondary/80 text-secondary-foreground flex items-center gap-1 backdrop-blur-sm">
                  <Calendar size={11} /> {info.Aired.split(" ")[0]?.replace(",", "") || "2024"}
                </span>
              )}
              {anime.showType && (
                <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-secondary/80 text-secondary-foreground flex items-center gap-1 backdrop-blur-sm">
                  <Tv size={11} /> {anime.showType}
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-5xl font-bold font-mono text-foreground leading-tight">
              {anime.title}
            </h1>

            {/* Genre tags */}
            {info?.Genres && (
              <div className="flex flex-wrap gap-2">
                {info.Genres.map((g) => (
                  <Link
                    key={g}
                    to={`/genre/${g.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-xs font-mono bg-secondary/80 text-secondary-foreground px-3 py-1.5 rounded-lg hover:bg-muted transition-colors backdrop-blur-sm"
                  >
                    {g}
                  </Link>
                ))}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              {epData?.episodes && epData.episodes.length > 0 && (
                <Link
                  to={`/watch/${epData.episodes[0].id.split("?")[0]}?ep=${epData.episodes[0].id.match(/ep=(\d+)/)?.[1]}`}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-border bg-background/80 text-foreground font-mono text-sm hover:bg-secondary transition-colors backdrop-blur-sm"
                >
                  <Play size={14} /> Watch Now
                </Link>
              )}
              <button className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-border bg-background/50 text-foreground font-mono text-sm hover:bg-secondary transition-colors backdrop-blur-sm">
                <Heart size={14} /> Add
              </button>
            </div>
          </div>

          {/* Right: Poster Card */}
          <div className="shrink-0 w-52 md:w-60 self-start">
            <div className="relative rounded-xl overflow-hidden border border-border shadow-2xl glass-card">
              <img
                src={anime.poster}
                alt={anime.title}
                className="w-full aspect-[3/4] object-cover"
              />
              <div className="p-3 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Seasons</p>
                  <p className="text-lg font-bold font-mono text-foreground">{totalSeasons}</p>
                </div>
                <Star className="text-muted-foreground" size={18} />
              </div>
            </div>
          </div>
        </div>

        {/* Details Section */}
        <section className="mt-10">
          <h2 className="text-2xl font-bold font-mono text-foreground mb-1">Details</h2>
          <p className="text-sm text-muted-foreground font-mono mb-4">
            Explore more about {anime.title}
          </p>

          {/* Tabs */}
          <div className="border-b border-border mb-6">
            <button
              onClick={() => setShowOverview(true)}
              className={`px-4 py-2.5 text-sm font-mono flex items-center gap-2 border-b-2 transition-colors ${
                showOverview
                  ? "border-foreground text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <Info size={14} /> Overview
            </button>
          </div>

          {showOverview && (
            <div className="glass-card rounded-xl p-6 space-y-5">
              {/* Genre tags */}
              {info?.Genres && (
                <div className="flex flex-wrap gap-2">
                  {info.Genres.map((g) => (
                    <span key={g} className="text-xs font-mono bg-secondary text-secondary-foreground px-3 py-1.5 rounded-lg">
                      {g}
                    </span>
                  ))}
                  {info?.tvInfo?.sub && (
                    <span className="text-xs font-mono bg-secondary text-secondary-foreground px-3 py-1.5 rounded-lg">
                      EngSub
                    </span>
                  )}
                </div>
              )}

              {/* Meta info */}
              <div className="flex gap-10">
                {info?.Aired && (
                  <div>
                    <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Years</p>
                    <p className="text-sm font-mono text-foreground font-bold">{info.Aired}</p>
                  </div>
                )}
                <div>
                  <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Seasons</p>
                  <p className="text-sm font-mono text-foreground font-bold">{totalSeasons}</p>
                </div>
              </div>

              {/* Description */}
              {info?.Overview && (
                <p className="text-sm text-muted-foreground font-mono leading-relaxed">
                  {info.Overview}
                </p>
              )}

              {/* Additional info */}
              <div className="flex flex-wrap gap-4 text-xs font-mono text-muted-foreground pt-2 border-t border-border">
                {info?.Status && <span>Status: <strong className="text-foreground">{info.Status}</strong></span>}
                {info?.Studios && <span>Studio: <strong className="text-foreground">{info.Studios}</strong></span>}
                {info?.Duration && <span>Duration: <strong className="text-foreground">{info.Duration}</strong></span>}
                {info?.["MAL Score"] && <span>MAL: <strong className="text-foreground">{info["MAL Score"]}</strong></span>}
              </div>
            </div>
          )}
        </section>

        {/* Episodes */}
        {epData?.episodes && epData.episodes.length > 0 && (
          <section className="mt-10">
            <h2 className="text-base font-bold font-mono text-foreground mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-accent rounded-full" />
              Episodes ({epData.totalEpisodes})
            </h2>
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-12 gap-1.5 max-h-[300px] overflow-y-auto pr-2">
              {epData.episodes.map((ep) => (
                <Link
                  key={ep.id}
                  to={`/watch/${ep.id.split("?")[0]}?ep=${ep.id.match(/ep=(\d+)/)?.[1]}`}
                  className={`p-2 rounded-lg text-center text-xs font-mono transition-colors border ${
                    ep.filler
                      ? "border-destructive/30 bg-destructive/10 text-destructive hover:bg-destructive/20"
                      : "border-border bg-card text-foreground hover:bg-secondary hover:border-muted"
                  }`}
                  title={ep.title}
                >
                  {ep.episode_no}
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Related */}
        {anime.related_data && anime.related_data.length > 0 && (
          <section className="mt-10">
            <h2 className="text-base font-bold font-mono text-foreground mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-accent rounded-full" />
              Related
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {anime.related_data.slice(0, 12).map((r) => (
                <AnimeCardComponent key={r.id} anime={r} />
              ))}
            </div>
          </section>
        )}

        {/* Recommended */}
        {anime.recommended_data && anime.recommended_data.length > 0 && (
          <section className="mt-10">
            <h2 className="text-base font-bold font-mono text-foreground mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-accent rounded-full" />
              Recommended
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {anime.recommended_data.slice(0, 12).map((r) => (
                <AnimeCardComponent key={r.id} anime={r} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
