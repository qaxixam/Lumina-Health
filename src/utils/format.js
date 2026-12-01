import { getCardText } from "./richText";

export const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=80";

export const fixUrl = (u) => (typeof u === "string" && u ? (u.startsWith("//") ? `https:${u}` : u) : FALLBACK_IMAGE);

export const readTimeText = (t) => (!t ? "4 min read" : String(t).includes("min") ? String(t) : `${t} min read`);

export const plainText = (d, n = 140) => (!d ? "" : typeof d === "string" ? d : getCardText(d, n));

/** Contentful Images API: right-sized, modern-format images instead of the full original. */
export const imgUrl = (url, w = 800) => {
  const u = fixUrl(url);
  return u.includes("ctfassets.net") ? `${u}?w=${w}&fm=webp&q=80` : u;
};

/** "Sep 1, 2026, 12:00 PM" -> "Sep 1, 2026" */
export const shortDate = (d) => (d ? String(d).split(",").slice(0, 2).join(",") : "");

export const avatarUrl = (name, url) =>
  typeof url === "string" && url.trim()
    ? imgUrl(url, 128)
    : `https://ui-avatars.com/api/?name=${encodeURIComponent(name || "Lumina")}&background=ffd25e&color=241a2b&bold=true`;

export const minutes = (t) => parseInt(String(t), 10) || 4;
