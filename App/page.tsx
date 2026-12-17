import { existsSync } from "node:fs";
import path from "node:path";
import { ArrowUpRight } from "lucide-react";
import { Cover, Library, ListenButton, PlayerProvider } from "@/components/Player";
import { platforms, tracks } from "@/data/artist";

const wrap = "mx-auto max-w-6xl px-6";
const h2 = "font-serif text-5xl md:text-6xl";

export default function Home() {
  // Checked at build time, so a missing MP3 never gets a dead play button.
  const list = tracks.map((t) => ({ ...t, file: t.file && existsSync(path.join(process.cwd(), "public", t.file)) ? t.file : undefined }));
  const latest = list.find((t) => t.status === "released");

  return (
    <PlayerProvider tracks={list}>
      <header className="sticky top-0 z-10 border-b border-white/10 bg-ink/85 backdrop-blur">
        <nav aria-label="Main" className={`${wrap} flex h-16 items-center justify-between`}>
          <a href="#home" className="text-sm font-semibold tracking-[.3em]">SHYNX</a>
          <ul className="flex text-sm text-mute">
            {["Music", "About", "Connect"].map((n) => <li key={n}><a className="block px-2 py-3 hover:text-paper sm:px-4" href={`#${n.toLowerCase()}`}>{n}</a></li>)}
          </ul>
        </nav>
      </header>
      <main id="home">
        <section className={`${wrap} hero flex min-h-[78svh] flex-col justify-end py-14`}>
          <h1 className="font-serif text-[27vw] leading-[.8] xl:text-[19rem]">SHYNX</h1>
          <div className="mt-10 flex flex-col gap-6 border-t border-white/15 pt-6 md:flex-row md:items-center md:justify-between">
            <p className="max-w-md text-mute"><span className="block font-serif text-2xl text-paper">Music without boundaries.</span>An independent music project built around feeling first.</p>
            <ListenButton />
          </div>
        </section>
        {latest && (
          <section aria-labelledby="latest" className={`${wrap} grid items-center gap-10 py-20 md:grid-cols-2`}>
            <Cover track={latest} className="w-full max-w-md" />
            <div>
              <p className="text-sm text-mute">Latest release{latest.year ? `, ${latest.year}` : ""}</p>
              <h2 id="latest" className={`${h2} my-4`}>{latest.title}</h2>
              <p className="mb-8 max-w-sm text-mute">{latest.note}</p>
              <ListenButton />
            </div>
          </section>
        )}
        <section id="music" className={`${wrap} py-20`}>
          <h2 className={`${h2} mb-12`}>Music</h2>
          <h3 className="mb-6 text-mute">Released</h3>
          <Library status="released" />
          <h3 className="mb-6 mt-20 text-mute">Upcoming</h3>
          <Library status="upcoming" />
        </section>
        <section id="about" className="bg-paper text-ink">
          <div className={`${wrap} grid gap-10 py-28 md:grid-cols-2`}>
            <h2 className={h2}>About SHYNX</h2>
            <p className="max-w-lg font-serif text-2xl leading-relaxed">SHYNX is an independent music project built around feeling first. Moving between melodies, moods and words, every release is another small piece of a much bigger story.</p>
          </div>
        </section>
        <section id="connect" className={`${wrap} grid gap-10 py-24 md:grid-cols-2`}>
          <h2 className={h2}>Connect</h2>
          <ul>
            {platforms.map((p) => (
              <li key={p.name} className="border-b border-white/15">
                {p.url ? <a className="flex justify-between py-4" href={p.url} target="_blank" rel="noopener noreferrer">{p.name}<ArrowUpRight size={18} aria-hidden /></a>
                  : <span className="flex justify-between py-4 text-mute">{p.name}<span className="text-xs">Coming soon</span></span>}
              </li>
            ))}
          </ul>
        </section>
      </main>
      <footer className={`${wrap} pb-48 pt-8 text-xs text-mute md:pb-32`}>© {new Date().getFullYear()} SHYNX</footer>
    </PlayerProvider>
  );
}
