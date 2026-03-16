import { memo, useState } from "react";
import type { TopTen } from "@/lib/api";
import { Link } from "react-router-dom";

interface Props {
  topTen: TopTen;
}

const TopTenSection = memo(function TopTenSection({ topTen }: Props) {
  const [tab, setTab] = useState<"today" | "week" | "month">("today");
  const items = topTen[tab];

  if (!items || items.length === 0) return null;

  return (
    <section className="mb-10">
      <div className="flex items-center gap-4 mb-4">
        <h2 className="text-base font-bold font-mono text-foreground flex items-center gap-2">
          <span className="w-1 h-5 bg-accent rounded-full" />
          Top 10
        </h2>
        <div className="flex gap-1">
          {(["today", "week", "month"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-3 py-1 text-xs font-mono rounded-lg transition-colors duration-200 capitalize ${
                tab === t
                  ? "bg-foreground text-background font-bold"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-2">
        {items.slice(0, 10).map((anime, i) => (
          <Link
            key={anime.id}
            to={`/anime/${anime.id}`}
            className="flex items-center gap-3 p-2 rounded-xl glass-card card-hover group"
          >
            <span className="text-xl font-bold font-mono text-muted-foreground w-8 text-center shrink-0">
              {String(anime.rank ?? i + 1).padStart(2, "0")}
            </span>
            <img
              src={anime.poster}
              alt={anime.title}
              className="w-10 h-14 object-cover rounded-lg shrink-0"
              loading="lazy"
              decoding="async"
            />
            <div className="flex-1 min-w-0">
              <h3 className="text-xs font-mono font-bold text-foreground truncate group-hover:text-accent transition-colors duration-200">
                {anime.title}
              </h3>
              <div className="flex gap-2 text-[10px] font-mono text-muted-foreground">
                {anime.tvInfo?.showType && <span>{anime.tvInfo.showType}</span>}
                {anime.tvInfo?.sub && <span>SUB: {anime.tvInfo.sub}</span>}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
});

export default TopTenSection;
