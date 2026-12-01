import { getCardText } from "./richText";

export const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=80";

export const fixUrl = (u) => (typeof u === "string" && u ? (u.startsWith("//") ? `https:${u}` : u) : FALLBACK_IMAGE);

export const readTimeText = (t) => (!t ? "4 min read" : String(t).includes("min") ? String(t) : `${t} min read`);

export const plainText = (d, n = 140) => (!d ? "" : typeof d === "string" ? d : getCardText(d, n));

export const avatarUrl = (name, url) =>
  typeof url === "string" && url.trim()
    ? fixUrl(url)
    : `https://ui-avatars.com/api/?name=${encodeURIComponent(name || "Lumina")}&background=ffd25e&color=241a2b&bold=true`;

export const minutes = (t) => parseInt(String(t), 10) || 4;
