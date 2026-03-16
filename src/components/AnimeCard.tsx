import { memo } from "react";
import { Link } from "react-router-dom";
import type { AnimeCard } from "@/lib/api";

interface Props {
  anime: AnimeCard;
  rank?: number;
}

const AnimeCardComponent = memo(function AnimeCardComponent({ anime, rank }: Props) {
  return (
    <Link
      to={`/anime/${anime.id}`}
      className="group block rounded-xl overflow-hidden glass-card card-hover"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={anime.poster}
          alt={anime.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 will-change-transform"
        />
        {rank && (
          <div className="absolute top-2 left-2 bg-foreground text-background text-xs font-bold font-mono px-2 py-0.5 rounded">
            #{rank}
          </div>
        )}
        {anime.tvInfo?.showType && (
          <div className="absolute top-2 right-2 bg-secondary/80 text-secondary-foreground text-[10px] font-mono px-2 py-0.5 rounded backdrop-blur-sm">
            {anime.tvInfo.showType}
          </div>
        )}
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-background/90 to-transparent p-2">
          {anime.tvInfo && (
            <div className="flex gap-2 text-[10px] font-mono text-muted-foreground">
              {anime.tvInfo.sub && <span>SUB: {anime.tvInfo.sub}</span>}
              {anime.tvInfo.dub && <span>DUB: {anime.tvInfo.dub}</span>}
            </div>
          )}
        </div>
      </div>
      <div className="p-2.5">
        <h3 className="text-xs font-mono font-bold text-foreground line-clamp-2 group-hover:text-accent transition-colors duration-200">
          {anime.title}
        </h3>
        {anime.duration && (
          <p className="text-[10px] font-mono text-muted-foreground mt-1">{anime.duration}</p>
        )}
      </div>
    </Link>
  );
});

export default AnimeCardComponent;
