import { useSearchParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import AnimeCardComponent from "@/components/AnimeCard";
import { Loader2, Search } from "lucide-react";
import { useState } from "react";

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const q = searchParams.get("q") || "";
  const page = parseInt(searchParams.get("page") || "1");
  const navigate = useNavigate();
  const [input, setInput] = useState(q);

  const { data, isLoading } = useQuery({
    queryKey: ["search", q, page],
    queryFn: () => api.search(q, page),
    enabled: !!q,
    staleTime: 2 * 60 * 1000,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      navigate(`/search?q=${encodeURIComponent(input.trim())}`);
    }
  };

  return (
    <div className="container mx-auto py-8">
      <form onSubmit={handleSearch} className="mb-8 max-w-xl mx-auto">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Search anime..."
              className="w-full bg-secondary text-foreground rounded-xl pl-10 pr-4 py-2.5 text-sm font-mono outline-none focus:ring-1 focus:ring-ring placeholder:text-muted-foreground"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 bg-foreground text-background rounded-xl text-sm font-mono font-bold hover:opacity-90 transition-opacity"
          >
            Search
          </button>
        </div>
      </form>

      {q && (
        <h1 className="text-lg font-bold font-mono text-foreground mb-6">
          Results for "<span className="text-muted-foreground">{q}</span>"
        </h1>
      )}

      {isLoading && (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin text-muted-foreground" size={32} />
        </div>
      )}

      {data && (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
            {data.data.map((anime) => (
              <AnimeCardComponent key={anime.id} anime={anime} />
            ))}
          </div>
          {data.data.length === 0 && (
            <p className="text-center text-muted-foreground font-mono py-20 text-sm">No results found.</p>
          )}
          {data.totalPage > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {page > 1 && (
                <button
                  onClick={() => navigate(`/search?q=${encodeURIComponent(q)}&page=${page - 1}`)}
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
                  onClick={() => navigate(`/search?q=${encodeURIComponent(q)}&page=${page + 1}`)}
                  className="px-4 py-2 bg-secondary text-secondary-foreground rounded-xl text-sm font-mono hover:bg-muted transition-colors"
                >
                  Next
                </button>
              )}
            </div>
          )}
        </>
      )}

      {!q && !isLoading && (
        <p className="text-center text-muted-foreground font-mono py-20 text-sm">
          Type something to search for anime.
        </p>
      )}
    </div>
  );
}
