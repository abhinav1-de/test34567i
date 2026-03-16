import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, RotateCcw, Home, Bell, User, Eye } from "lucide-react";

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
      <div className="glass rounded-2xl px-4 py-2.5 flex items-center gap-5">
        <button
          onClick={() => navigate(-1)}
          className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Go back"
        >
          <ArrowLeft size={20} strokeWidth={1.5} />
        </button>
        <button
          onClick={() => navigate(1)}
          className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Go forward"
        >
          <ArrowRight size={20} strokeWidth={1.5} />
        </button>
        <button
          onClick={() => window.location.reload()}
          className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Refresh"
        >
          <RotateCcw size={20} strokeWidth={1.5} />
        </button>
        <Link
          to="/home"
          className={`p-1.5 transition-colors ${location.pathname === "/home" ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
          aria-label="Home"
        >
          <Home size={20} strokeWidth={1.5} />
        </Link>
        <Link
          to="/browse"
          className={`p-1.5 transition-colors ${location.pathname === "/browse" ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
          aria-label="Notifications"
        >
          <Bell size={20} strokeWidth={1.5} />
        </Link>
        <Link
          to="/profile"
          className={`p-1.5 transition-colors ${location.pathname === "/profile" ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
          aria-label="Profile"
        >
          <User size={20} strokeWidth={1.5} />
        </Link>
        <Link
          to="/recent"
          className={`p-1.5 transition-colors ${location.pathname === "/recent" ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
          aria-label="Recent"
        >
          <Eye size={20} strokeWidth={1.5} />
        </Link>
      </div>
    </nav>
  );
}
