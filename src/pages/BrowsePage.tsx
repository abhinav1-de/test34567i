import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import AnimeSection from "@/components/AnimeSection";
import { Loader2 } from "lucide-react";

export default function BrowsePage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["home"],
    queryFn: api.getHome,
    staleTime: 5 * 60 * 1000,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-muted-foreground" size={32} />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] text-muted-foreground font-mono text-sm">
        Failed to load. Please try again.
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold font-mono text-foreground mb-8 italic">Browse Anime</h1>
      <AnimeSection title="Latest Episodes" items={data.latestEpisode} />
      <AnimeSection title="Top Airing" items={data.topAiring} />
      <AnimeSection title="Most Popular" items={data.mostPopular} />
      <AnimeSection title="Most Favorite" items={data.mostFavorite} />
      <AnimeSection title="Latest Completed" items={data.latestCompleted} />
      <AnimeSection title="Recently Added" items={data.recentlyAdded} />
      <AnimeSection title="Top Upcoming" items={data.topUpcoming} />
    </div>
  );
}
