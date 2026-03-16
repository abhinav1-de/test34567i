import { Link } from "react-router-dom";
import { Library, Globe, Heart, MessageSquare, User, Cpu, ChevronRight, Bell, Smartphone, Tablet, Laptop, Tv, Gamepad2, Calendar } from "lucide-react";
import BrandHero from "@/components/BrandHero";
import { useRef } from "react";

const ANIME_MARQUEE = [
  "Solo Leveling ソロレベリング",
  "One Piece ワンピース",
  "Dragon Ball ドラゴンボール",
  "Attack on Titan 進撃の巨人",
  "Demon Slayer 鬼滅の刃",
  "Naruto ナルト",
  "Jujutsu Kaisen 呪術廻戦",
  "Death Note デスノート",
  "Bleach ブリーチ",
  "Hunter x Hunter ハンター×ハンター",
  "Fullmetal Alchemist 鋼の錬金術師",
  "My Hero Academia 僕のヒーローアカデミア",
  "Chainsaw Man チェンソーマン",
  "Tokyo Ghoul 東京喰種",
  "Spy x Family スパイファミリー",
  "Violet Evergarden ヴァイオレット・エヴァーガーデン",
  "Vinland Saga ヴィンランド・サガ",
  "Cowboy Bebop カウボーイビバップ",
  "Evangelion 新世紀エヴァンゲリオン",
  "Your Name 君の名は",
];

const OVERVIEW_CARDS = [
  {
    icon: Library,
    title: "Massive Library",
    description: "Explore thousands of anime from every genre and era",
    badge: "Popular",
  },
  {
    icon: Globe,
    title: "Global Content",
    description: "Access anime from Japan, with English subs and dubs",
    badge: "International",
  },
  {
    icon: Heart,
    title: "Favorites List",
    description: "Create your personal watchlist of favorite anime series",
    badge: "Essential",
  },
];

const FEATURES = [
  {
    title: "Social Features",
    subtitle: "Connect with other anime fans",
    icon: MessageSquare,
    items: [
      "Watch Together - Synchronized viewing with friends",
      "Live Chat - Chat while watching anime",
      "Comments - With GIF, timestamp & replies support",
      "Notifications - Stay updated on new episodes",
      "Community Events - Join watch parties",
    ],
  },
  {
    title: "Personalization",
    subtitle: "Make your experience unique",
    icon: User,
    items: [
      "Profile Customization - Picture, banner & name",
      "Avatar Decoration - Show off your style",
      "Leveling Up - Earn XP by watching",
      "Save Subtitle Preference - Remember settings",
      "Multiple Providers - Switch seamlessly",
    ],
  },
  {
    title: "Technical Features",
    subtitle: "Advanced tools for anime lovers",
    icon: Cpu,
    items: [
      "Stream Anywhere - Watch on any device",
      "Clip Anime - Share your favorite moments",
      "Multi-language Support - Various subtitles",
      "High Quality Streaming - Up to 4K resolution",
      "Track Progress - Resume where you left off",
    ],
  },
];

const NOTIFICATIONS = [
  { title: "Attack on Titan", text: "Season 4 Part 3 now available!", isNew: true, time: "Just now" },
  { title: "Demon Slayer", text: "New episode released!", isNew: true, time: "2 hours ago" },
  { title: "One Piece", text: "Episode 1067 is now streaming", isNew: false, time: "Yesterday" },
  { title: "Jujutsu Kaisen", text: "Season 2 finale now available", isNew: false, time: "2 days ago" },
];

function useStableRandom(min: number, max: number) {
  const ref = useRef<number | null>(null);
  if (ref.current === null) {
    ref.current = Math.floor(Math.random() * (max - min + 1)) + min;
  }
  return ref.current;
}

export default function LandingPage() {
  const activeUsers = useStableRandom(300, 500);

  return (
    <div className="pb-24">
      {/* Hero Section */}
      <section className="hero-gradient relative overflow-hidden">
        <div className="hero-orb" aria-hidden="true" />
        <div className="container mx-auto text-center pt-12 pb-20 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-secondary/50 mb-8 badge-glow">
            <span className="w-2 h-2 rounded-full bg-online animate-pulse-dot" />
            <span className="text-sm font-mono text-muted-foreground">
              {activeUsers} active users online
            </span>
          </div>

          <div className="mb-6">
            <BrandHero />
          </div>

          <p className="text-lg font-mono text-muted-foreground mb-2 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Your Complete Entertainment Platform
          </p>
          <p className="text-sm text-muted-foreground mb-8 animate-fade-in-up" style={{ animationDelay: "0.35s" }}>
            Thousands of series with English subs and dubs
          </p>

          <div className="flex justify-center gap-3 animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
            <Link
              to="/home"
              className="px-6 py-2.5 rounded-lg border border-border bg-background/80 text-foreground font-mono text-sm hover:bg-secondary transition-colors duration-200"
            >
              Start Watching Now
            </Link>
            <Link
              to="/genre"
              className="px-6 py-2.5 rounded-lg border border-border bg-background/80 text-foreground font-mono text-sm hover:bg-secondary transition-colors duration-200"
            >
              Browse Genres
            </Link>
          </div>
        </div>
      </section>

      {/* Anime Marquee */}
      <div className="border-y border-border py-3 overflow-hidden bg-card/30">
        <div className="flex animate-marquee gap-0 w-max">
          {[...ANIME_MARQUEE, ...ANIME_MARQUEE, ...ANIME_MARQUEE].map((name, i) => (
            <span key={i} className="flex items-center text-sm font-mono text-muted-foreground shrink-0">
              <span className="px-4">{name}</span>
              <span className="text-border">|</span>
            </span>
          ))}
        </div>
      </div>

      {/* Overview Section */}
      <section className="py-20">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-mono text-foreground mb-3 italic">
            Overview
          </h2>
          <p className="text-sm text-muted-foreground font-mono mb-12">
            Everything you need for your perfect anime experience
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {OVERVIEW_CARDS.map((card) => (
              <div key={card.title} className="glass-card rounded-xl p-6 text-center card-hover relative">
                <span className="absolute top-3 right-3 text-xs font-mono px-2.5 py-0.5 rounded-full border border-border text-muted-foreground">
                  {card.badge}
                </span>
                <card.icon className="w-10 h-10 text-foreground mx-auto mb-4" strokeWidth={1.5} />
                <h3 className="text-lg font-bold font-mono text-foreground mb-2">{card.title}</h3>
                <p className="text-sm text-muted-foreground font-mono">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 border-t border-border">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-mono text-foreground mb-3 italic">
            Our Features
          </h2>
          <p className="text-sm text-muted-foreground font-mono mb-12">
            Everything you need for the ultimate anime experience
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {FEATURES.map((feature) => (
              <div key={feature.title} className="glass-card rounded-xl p-6 text-left card-hover">
                <h3 className="text-lg font-bold font-mono text-foreground mb-1">{feature.title}</h3>
                <p className="text-xs text-muted-foreground font-mono mb-5">{feature.subtitle}</p>
                <ul className="space-y-3">
                  {feature.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground font-mono">
                      <span className="text-foreground mt-0.5">👾</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 border-t border-border">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-mono text-foreground mb-3 italic">
            Why Choose <span className="text-accent">Z-Anime</span>?
          </h2>
          <p className="text-sm text-muted-foreground font-mono mb-12">
            The best anime streaming platform available
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Library Card */}
            <div className="glass-card rounded-xl p-6 text-left card-hover">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                  <Library className="w-5 h-5 text-foreground" />
                </div>
              </div>
              <h3 className="text-xl font-bold font-mono text-foreground mb-2">Extensive Anime Library</h3>
              <p className="text-sm text-muted-foreground font-mono mb-4">
                Access thousands of anime titles from every genre imaginable.
              </p>
              <Link to="/browse" className="inline-flex items-center gap-1 text-sm font-mono text-muted-foreground hover:text-foreground transition-colors duration-200">
                Browse Library <ChevronRight size={14} />
              </Link>
            </div>

            {/* Notifications Card */}
            <div className="glass-card rounded-xl p-6 text-left card-hover">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold font-mono text-foreground">Notifications</h3>
                <div className="flex gap-1 text-xs font-mono">
                  <span className="px-2 py-0.5 rounded bg-secondary text-foreground">All</span>
                  <span className="px-2 py-0.5 rounded text-muted-foreground hover:bg-secondary cursor-pointer transition-colors">Unread</span>
                </div>
              </div>
              <div className="space-y-3">
                {NOTIFICATIONS.slice(0, 3).map((n) => (
                  <div key={n.title} className="flex items-start gap-3 p-2 rounded-lg bg-secondary/50">
                    <Bell className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-mono text-foreground font-bold">{n.title}</span>
                        {n.isNew && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-accent text-accent-foreground font-bold">NEW</span>
                        )}
                        <span className="text-[10px] text-muted-foreground ml-auto shrink-0">{n.time}</span>
                      </div>
                      <p className="text-xs text-muted-foreground font-mono">{n.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cross-Device Card */}
            <div className="glass-card rounded-xl p-6 text-left card-hover">
              <h3 className="text-base font-bold font-mono text-foreground mb-1 line-through decoration-muted-foreground/30">
                Continue Watching
              </h3>
              <p className="text-xs text-muted-foreground font-mono mb-4">Sync across all your devices</p>
              <div className="flex gap-3 mb-4 flex-wrap">
                {[
                  { icon: Smartphone, label: "Smartphone" },
                  { icon: Tablet, label: "Tablet" },
                  { icon: Laptop, label: "Laptop" },
                  { icon: Tv, label: "Smart TV" },
                  { icon: Gamepad2, label: "Console" },
                ].map((d) => (
                  <div key={d.label} className="flex flex-col items-center gap-1">
                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                      <d.icon className="w-4 h-4 text-foreground" />
                    </div>
                    <span className="text-[10px] text-muted-foreground font-mono">{d.label}</span>
                  </div>
                ))}
              </div>
              <h3 className="text-lg font-bold font-mono text-foreground mb-1">Cross-Device Sync</h3>
              <p className="text-xs text-muted-foreground font-mono">
                Continue watching from where you left off on any device.
              </p>
            </div>

            {/* Calendar Card */}
            <div className="glass-card rounded-xl p-6 text-left card-hover">
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="w-5 h-5 text-foreground" />
              </div>
              <div className="mb-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-mono text-foreground font-bold">March 2026</span>
                  <div className="flex gap-1">
                    <button className="w-6 h-6 rounded bg-secondary text-foreground text-xs flex items-center justify-center hover:bg-muted transition-colors">&lt;</button>
                    <button className="w-6 h-6 rounded bg-secondary text-foreground text-xs flex items-center justify-center hover:bg-muted transition-colors">&gt;</button>
                  </div>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-xs font-mono">
                  {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
                    <span key={d} className="text-muted-foreground py-1">{d}</span>
                  ))}
                  {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                    <span
                      key={d}
                      className={`py-1 rounded transition-colors ${
                        d === 16
                          ? "bg-accent text-accent-foreground font-bold"
                          : "text-muted-foreground hover:bg-secondary cursor-pointer"
                      }`}
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
              <h3 className="text-lg font-bold font-mono text-foreground mb-1">Release Calendar</h3>
              <p className="text-xs text-muted-foreground font-mono">
                Stay updated with upcoming anime releases and schedules.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 border-t border-border">
        <div className="container mx-auto text-center">
          <p className="text-sm font-mono text-muted-foreground mb-3">Join Thousands of Happy Users</p>
          <h2 className="text-3xl md:text-4xl font-bold font-mono text-foreground mb-3 italic">
            Ready to Start Watching?
          </h2>
          <p className="text-sm text-muted-foreground font-mono mb-8">
            Dive into the world of anime — free and ad-free
          </p>
          <div className="flex justify-center gap-3">
            <Link
              to="/home"
              className="px-6 py-2.5 rounded-lg bg-foreground text-background font-mono text-sm font-bold hover:opacity-90 transition-opacity"
            >
              Get Started
            </Link>
            <Link
              to="/genre"
              className="px-6 py-2.5 rounded-lg border border-border text-foreground font-mono text-sm hover:bg-secondary transition-colors duration-200"
            >
              Browse Catalog
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto text-center">
          <p className="text-xs text-muted-foreground font-mono">
            © 2026 Z-ANIME. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
