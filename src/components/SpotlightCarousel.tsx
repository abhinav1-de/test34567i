import { useState, useEffect, useCallback } from "react";
import type { SpotlightAnime } from "@/lib/api";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Play, Info, Star, Calendar as CalendarIcon, PlayCircle } from "lucide-react";

interface Props {
  spotlights: SpotlightAnime[];
}

export default function SpotlightCarousel({ spotlights }: Props) {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % spotlights.length);
  }, [spotlights.length]);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + spotlights.length) % spotlights.length);
  }, [spotlights.length]);

  useEffect(() => {
    if (spotlights.length <= 1) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [spotlights.length, next]);

  if (!spotlights.length) return null;
  const s = spotlights[current];

  return (
    <div className="relative w-full h-[55vh] md:h-[65vh] overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 transition-opacity duration-700">
        <img
          src={s.poster}
          alt=""
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full container mx-auto flex items-end pb-12 md:pb-16">
        <div className="max-w-2xl space-y-3">
          {/* Badges */}
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-xs font-mono px-2.5 py-1 rounded border border-destructive/50 text-destructive bg-destructive/10">
              New Season
            </span>
            {s.tvInfo?.quality && (
              <span className="flex items-center gap-1 text-xs font-mono text-muted-foreground">
                <Star size={12} className="text-yellow-500" /> 8.5
              </span>
            )}
            <span className="flex items-center gap-1 text-xs font-mono text-muted-foreground">
              <CalendarIcon size={12} /> 2024
            </span>
            {s.tvInfo?.eps && (
              <span className="flex items-center gap-1 text-xs font-mono text-muted-foreground">
                <PlayCircle size={12} /> {s.tvInfo.eps} eps
              </span>
            )}
          </div>

          {/* Title */}
          <h2 className="text-3xl md:text-5xl font-bold font-mono text-foreground leading-tight">
            {s.title}
          </h2>

          {/* Description */}
          {s.description && (
            <p className="text-sm text-muted-foreground font-mono line-clamp-3 max-w-lg leading-relaxed">
              {s.description}
            </p>
          )}

          {/* Action buttons */}
          <div className="flex gap-3 pt-2">
            <Link
              to={`/anime/${s.id}`}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-border bg-background/80 text-foreground font-mono text-sm hover:bg-secondary transition-colors backdrop-blur-sm"
            >
              <Play size={14} /> Watch Now
            </Link>
            <Link
              to={`/anime/${s.id}`}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-border bg-background/50 text-foreground font-mono text-sm hover:bg-secondary transition-colors backdrop-blur-sm"
            >
              <Info size={14} /> Details
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation arrows */}
      {spotlights.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full glass text-foreground hover:bg-secondary/80 transition hidden md:flex"
            aria-label="Previous"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full glass text-foreground hover:bg-secondary/80 transition hidden md:flex"
            aria-label="Next"
          >
            <ChevronRight size={20} />
          </button>

          {/* Dots */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
            {spotlights.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-1 rounded-full transition-all ${
                  i === current ? "bg-foreground w-6" : "bg-muted-foreground/40 w-2"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
