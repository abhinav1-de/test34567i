const PREF_KEY = "z-anime-preferences";

export interface UserPreferences {
  subtitleType: "sub" | "dub";
  profileName: string;
  profilePicture: string;
  profileBanner: string;
  avatarDecoration: string;
}

const defaults: UserPreferences = {
  subtitleType: "sub",
  profileName: "Anime Fan",
  profilePicture: "",
  profileBanner: "",
  avatarDecoration: "none",
};

export function getPreferences(): UserPreferences {
  try {
    const data = localStorage.getItem(PREF_KEY);
    return data ? { ...defaults, ...JSON.parse(data) } : defaults;
  } catch {
    return defaults;
  }
}

export function savePreferences(prefs: Partial<UserPreferences>) {
  const current = getPreferences();
  localStorage.setItem(PREF_KEY, JSON.stringify({ ...current, ...prefs }));
}

export function getSubtitlePreference(): "sub" | "dub" {
  return getPreferences().subtitleType;
}

export function saveSubtitlePreference(type: "sub" | "dub") {
  savePreferences({ subtitleType: type });
}
