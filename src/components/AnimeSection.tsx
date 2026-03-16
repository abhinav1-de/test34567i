import { memo } from "react";
import type { AnimeCard } from "@/lib/api";
import AnimeCardComponent from "./AnimeCard";

interface Props {
  title: string;
  items: AnimeCard[];
  showRank?: boolean;
}

const AnimeSection = memo(function AnimeSection({ title, items, showRank }: Props) {
  if (!items || items.length === 0) return null;

  return (
    <section className="mb-10">
      <h2 className="text-base font-bold font-mono text-foreground mb-4 flex items-center gap-2">
        <span className="w-1 h-5 bg-accent rounded-full" />
        {title}
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
        {items.slice(0, 18).map((anime, i) => (
          <AnimeCardComponent
            key={anime.id}
            anime={anime}
            rank={showRank ? (anime.rank ?? i + 1) : undefined}
          />
        ))}
      </div>
    </section>
  );
});

export default AnimeSection;
