import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getRecentViews, removeRecentView, clearRecentViews, type RecentView } from "@/lib/recent-views";
import { X, Trash2 } from "lucide-react";

export default function RecentPage() {
  const [views, setViews] = useState<RecentView[]>([]);

  useEffect(() => {
    setViews(getRecentViews());
  }, []);

  const handleRemove = (id: string) => {
    removeRecentView(id);
    setViews(getRecentViews());
  };

  const handleClearAll = () => {
    clearRecentViews();
    setViews([]);
  };

  return (
    <div className="container mx-auto py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold font-mono text-foreground italic">Recently Viewed</h1>
          <p className="text-sm font-mono text-muted-foreground">Your watch history</p>
        </div>
        {views.length > 0 && (
          <button
            onClick={handleClearAll}
            className="flex items-center gap-1.5 text-sm font-mono text-destructive hover:text-destructive/80 transition-colors"
          >
            <Trash2 size={14} /> Clear All
          </button>
        )}
      </div>

      {views.length === 0 ? (
        <p className="text-center text-muted-foreground font-mono py-20 text-sm">
          No recently viewed anime. Start watching something!
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
          {views.map((view) => (
            <div key={view.id} className="relative group">
              <Link
                to={
                  view.episodeId
                    ? `/watch/${view.episodeId.split("?")[0]}?ep=${view.episodeId.match(/ep=(\d+)/)?.[1]}`
                    : `/anime/${view.id}`
                }
                className="block rounded-xl overflow-hidden glass-card card-hover"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={view.poster}
                    alt={view.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {view.episodeNo && (
                    <div className="absolute bottom-2 left-2 bg-foreground text-background text-xs font-mono font-bold px-2 py-0.5 rounded">
                      EP {view.episodeNo}
                    </div>
                  )}
                </div>
                <div className="p-2.5">
                  <h3 className="text-xs font-mono font-bold text-foreground line-clamp-2">
                    {view.title}
                  </h3>
                  <p className="text-[10px] font-mono text-muted-foreground mt-1">
                    {new Date(view.timestamp).toLocaleDateString()}
                  </p>
                </div>
              </Link>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  handleRemove(view.id);
                }}
                className="absolute top-2 right-2 p-1.5 bg-background/80 rounded-full text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-all backdrop-blur-sm"
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
