im saimport { Link, useLocation, useNavigate } from "react-router-dom";
import { Search, X } from "lucide-react";
import { useState, useCallback, useRef, useEffect } from "react";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigat  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [heroVisible, setHeroVisible] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setHeroVisible(window.scrollY < 60);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname]);

  const handleSearch = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const trimmed = query.trim();
      if (!trimmed) return;
      navigate(`/search?q=${encodeURIComponent(trimmed)}`);
      setSearchOpen(false);
      setQuery("");
    },
    [query, navigate],
  );

  const toggleSearch = useCallback(() => {
    setSearchOpen((prev) => {
      if (!prev) setTimeout(() => inputRef.current?.focus(), 50);
      return !prev;
    });
  }, []);

  const handleLogoClick = useCallback(
    (e: React.MouseEvent) => {
      if (location.pathname === "/") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [location.pathname],
  );

  const handleNavClick = useCallback(
    (e: React.MouseEvent, to: string) => {
      if (to === location.pathname) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [location.pathname],
  );

  if (location.pathname === "/home") return null;

  const navLinks = [
    { to: "/home", label: "Home" },
    { to: "/browse", label: "Browse" },
    { to: "/genre", label: "Genres" },
    { to: "/recent", label: "Recent" },
  ];

  return (
    <header className={`sticky top-0 z-50 transition-colors duration-300 ${heroVisible ? "bg-transparent" : "bg-background/90 backdrop-blur-md"}`}>
      <div className="flex justify-center pt-2 pb-1 relative z-10">
        <div className="w-10 h-10 rounded-full bg-secondary border border-border flex items-center justify-center text-lg select-none">
          👾
        </div>
      </div>

      <div className="flex justify-center -mt-3 relative z-20">
        <nav className="glass rounded-xl px-2 py-1.5 flex items-center gap-1 shadow-lg shadow-black/30">
          <Link
            to="/"
            onClick={handleLogoClick}
            className="flex items-center gap-1.5 px-3 py-1.5"
          >
            <span className="text-base font-bold font-mono tracking-tight text-foreground">
              Z-ANIME
            </span>
          </Link>

          {navLinks.map((link) => {
            const isActive = location.pathname === link.to;.to;

            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={(e) => handleNavClick(e, link.to)}
                className={`relative px-3.5 py-1.5 text-sm font-mono rounded-lg transition-all duration-200 ${
                  isActive
                    ? "bg-secondary/80 text-foreground font-bold"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-accent" />
                )}
              </Link>
            );
          })}

          <button
            onClick={toggleSearch}
            aria-label={searchOpen ? "Close search" : "Open search"}
            className="p-2 ml-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-all duration-200"
          >
            {searchOpen ? <X size={16} /> : <Search size={16} />}
          </button>
        </nav>
      </div>

      {searchOpen && (
        <div className="flex justify-center mt-2 animate-fade-in px-4">
          <form
            onSubmit={handleSearch}
            className="glass rounded-xl px-3 py-2.5 w-full max-w-lg shadow-lg shadow-black/30"
          >
            <div className="flex gap-2">
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search anime..."
                className="flex-1 bg-secondary text-foreground rounded-lg px-4 py-2 text-sm font-mono outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground transition-shadow"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-foreground text-background rounded-lg text-sm font-mono font-bold hover:opacity-90 transition-opacity disabled:opacity-50"
                disabled={!query.trim()}
              >
                Search
              </button>
            </div>
          </form>
        </div>
      )}
    </header>
  );
}
