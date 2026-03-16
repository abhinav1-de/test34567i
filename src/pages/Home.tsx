import { Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import SpotlightCarousel from "@/components/SpotlightCarousel";
import AnimeSection from "@/components/AnimeSection";
import TopTenSection from "@/components/TopTenSection";
import { Loader2, Search } from "lucide-react";
import { useState } from "react";

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const { data, isLoading, error } = useQuery({
    queryKey: ["home"],
    queryFn: ({ signal }) => api.getHome(signal),
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className="pb-24">
      {/* Spotlight Hero Carousel */}
      {isLoading && (
        <div className="flex items-center justify-center h-[55vh] md:h-[65vh]">
          <Loader2 className="animate-spin text-muted-foreground" size={32} />
        </div>
      )}

      {error && (
        <div className="flex items-center justify-center h-[30vh] text-muted-foreground font-mono text-sm">
          <p>Failed to load — check your connection and refresh.</p>
        </div>
      )}

      {data && data.spotlights.length > 0 && (
        <SpotlightCarousel spotlights={data.spotlights} />
      )}

      {/* Discover / Search bar row */}
      <div className="container mx-auto mt-8 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold font-mono text-foreground">
            Discover Your Next Anime
          </h2>
          <p className="text-sm text-muted-foreground font-mono mt-1">
            Search from thousands of anime titles and find your perfect match
          </p>
        </div>
        <form onSubmit={handleSearch} className="relative shrink-0 w-full sm:w-64">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search anime ..."
            className="w-full bg-secondary text-foreground rounded-xl pl-9 pr-4 py-2.5 text-sm font-mono outline-none focus:ring-1 focus:ring-ring placeholder:text-muted-foreground"
          />
        </form>
      </div>

      {/* Anime Content */}
      {data && (
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
            {/* Main columns */}
            <div>
              <AnimeSection title="Latest Episodes" items={data.latestEpisode} />
              <AnimeSection title="Top Airing" items={data.topAiring} />
              <AnimeSection title="Trending" items={data.trending} />
              <AnimeSection title="Most Popular" items={data.mostPopular} />
              <AnimeSection title="Most Favorite" items={data.mostFavorite} />
              <AnimeSection title="Latest Completed" items={data.latestCompleted} />
              <AnimeSection title="Recently Added" items={data.recentlyAdded} />
              <AnimeSection title="Top Upcoming" items={data.topUpcoming} />
            </div>

            {/* Sidebar */}
            <aside className="space-y-8">
              <TopTenSection topTen={data.topTen} />

              {data.genres && data.genres.length > 0 && (
                <section>
                  <h2 className="text-base font-bold font-mono text-foreground mb-4 flex items-center gap-2">
                    <span className="w-1 h-5 bg-accent rounded-full" />
                    Genres
                  </h2>
                  <div className="flex flex-wrap gap-1.5">
                    {data.genres.map((g) => (
                      <Link
                        key={g}
                        to={`/genre/${g}`}
                        className="px-2.5 py-1 text-xs font-mono bg-secondary text-secondary-foreground rounded-lg hover:bg-muted transition-colors capitalize"
                      >
                        {g.replace(/-/g, " ")}
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </aside>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-border mt-16 py-6">
        <div className="container mx-auto text-center">
          <p className="text-xs text-muted-foreground font-mono">
            © 2026 Z-ANIME. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
