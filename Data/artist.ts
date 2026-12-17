// Everything you are likely to edit lives in this file.
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export type Track = {
  title: string;
  status: "released" | "upcoming";
  year?: string; // or a full release date
  file?: string; // path under /public, e.g. "/music/song.mp3"
  cover?: string; // optional, e.g. "/images/song.jpg"
  note: string;
};

export const tracks: Track[] = [
  { title: "Tere Hone Se", status: "released", year: "2026", file: "/music/tere-hone-se.mp3", note: "A song about the quiet ways someone can change your world." },
  { title: "A Song Yet to Come", status: "upcoming", note: "An unfinished page in the SHYNX story." },
  { title: "After the Noise", status: "upcoming", note: "More music is on the way." },
];

// Paste your profile URLs. Empty ones are not shown as links.
export const platforms = [
  { name: "Spotify", url: "" },
  { name: "YouTube", url: "" },
  { name: "SoundCloud", url: "" },
  { name: "Instagram", url: "" },
  { name: "Audiomack", url: "" },
];
