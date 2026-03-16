import { useState, useRef } from "react";
import { getPreferences, savePreferences, type UserPreferences } from "@/lib/preferences";
import { Camera, User, Palette, Check } from "lucide-react";

const AVATAR_DECORATIONS = [
  { id: "none", label: "None", style: "" },
  { id: "gold-ring", label: "Gold Ring", style: "ring-2 ring-yellow-500 ring-offset-2 ring-offset-background" },
  { id: "purple-glow", label: "Purple Glow", style: "ring-2 ring-accent ring-offset-2 ring-offset-background shadow-[0_0_15px_hsl(260,80%,50%,0.5)]" },
  { id: "rainbow", label: "Rainbow", style: "ring-2 ring-offset-2 ring-offset-background" },
  { id: "fire", label: "Fire", style: "ring-2 ring-orange-500 ring-offset-2 ring-offset-background shadow-[0_0_15px_hsl(25,100%,50%,0.4)]" },
  { id: "ice", label: "Ice", style: "ring-2 ring-cyan-400 ring-offset-2 ring-offset-background shadow-[0_0_15px_hsl(190,100%,50%,0.4)]" },
];

export default function ProfilePage() {
  const [prefs, setPrefs] = useState<UserPreferences>(getPreferences);
  const [saved, setSaved] = useState(false);
  const bannerInputRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  const update = (patch: Partial<UserPreferences>) => {
    const next = { ...prefs, ...patch };
    setPrefs(next);
    savePreferences(patch);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleImageUpload = (type: "profilePicture" | "profileBanner") => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      update({ [type]: reader.result as string });
    };
    reader.readAsDataURL(file);
  };

  const decoration = AVATAR_DECORATIONS.find((d) => d.id === prefs.avatarDecoration) || AVATAR_DECORATIONS[0];

  return (
    <div className="container mx-auto py-8 pb-24 max-w-2xl">
      <h1 className="text-2xl font-bold font-mono text-foreground mb-1">Profile</h1>
      <p className="text-sm text-muted-foreground font-mono mb-8">Customize your profile appearance</p>

      {/* Banner */}
      <div className="relative mb-16">
        <div
          className="h-40 rounded-xl bg-secondary overflow-hidden cursor-pointer group"
          onClick={() => bannerInputRef.current?.click()}
        >
          {prefs.profileBanner ? (
            <img src={prefs.profileBanner} alt="Banner" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              <Camera size={24} />
            </div>
          )}
          <div className="absolute inset-0 bg-background/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl">
            <span className="text-xs font-mono text-foreground">Change Banner</span>
          </div>
        </div>
        <input ref={bannerInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload("profileBanner")} />

        {/* Avatar */}
        <div className="absolute -bottom-12 left-6">
          <div
            className={`w-24 h-24 rounded-full bg-secondary overflow-hidden cursor-pointer group relative ${decoration.style}`}
            onClick={() => avatarInputRef.current?.click()}
            style={decoration.id === "rainbow" ? { borderImage: "linear-gradient(45deg, red, orange, yellow, green, blue, purple) 1" } : {}}
          >
            {prefs.profilePicture ? (
              <img src={prefs.profilePicture} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                <User size={32} />
              </div>
            )}
            <div className="absolute inset-0 bg-background/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-full">
              <Camera size={16} className="text-foreground" />
            </div>
          </div>
          <input ref={avatarInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload("profilePicture")} />
        </div>
      </div>

      {/* Name */}
      <div className="space-y-6">
        <div>
          <label className="text-xs font-mono text-muted-foreground uppercase tracking-wider block mb-2">
            Display Name
          </label>
          <input
            value={prefs.profileName}
            onChange={(e) => update({ profileName: e.target.value })}
            placeholder="Your display name"
            className="w-full bg-secondary text-foreground rounded-xl px-4 py-3 text-sm font-mono outline-none focus:ring-1 focus:ring-ring placeholder:text-muted-foreground"
          />
        </div>

        {/* Subtitle Preference */}
        <div>
          <label className="text-xs font-mono text-muted-foreground uppercase tracking-wider block mb-2">
            Default Subtitle Preference
          </label>
          <div className="flex gap-2">
            <button
              onClick={() => update({ subtitleType: "sub" })}
              className={`flex-1 px-4 py-3 rounded-xl text-sm font-mono transition-colors border ${
                prefs.subtitleType === "sub"
                  ? "bg-foreground text-background border-foreground font-bold"
                  : "border-border bg-card text-foreground hover:bg-secondary"
              }`}
            >
              English Sub
            </button>
            <button
              onClick={() => update({ subtitleType: "dub" })}
              className={`flex-1 px-4 py-3 rounded-xl text-sm font-mono transition-colors border ${
                prefs.subtitleType === "dub"
                  ? "bg-foreground text-background border-foreground font-bold"
                  : "border-border bg-card text-foreground hover:bg-secondary"
              }`}
            >
              English Dub
            </button>
          </div>
        </div>

        {/* Avatar Decoration */}
        <div>
          <label className="text-xs font-mono text-muted-foreground uppercase tracking-wider block mb-2">
            <Palette size={12} className="inline mr-1" /> Avatar Decoration
          </label>
          <div className="grid grid-cols-3 gap-2">
            {AVATAR_DECORATIONS.map((dec) => (
              <button
                key={dec.id}
                onClick={() => update({ avatarDecoration: dec.id })}
                className={`p-3 rounded-xl text-xs font-mono transition-colors border flex items-center gap-2 ${
                  prefs.avatarDecoration === dec.id
                    ? "border-foreground bg-secondary text-foreground"
                    : "border-border bg-card text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                {prefs.avatarDecoration === dec.id && <Check size={12} />}
                {dec.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Save indicator */}
      {saved && (
        <div className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 animate-fade-in">
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl glass text-sm font-mono text-foreground">
            <Check size={14} /> Settings saved
          </div>
        </div>
      )}
    </div>
  );
}
