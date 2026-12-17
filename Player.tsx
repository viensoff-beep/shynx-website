"use client";
import Image from "next/image";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from "lucide-react";
import type { Track } from "@/data/artist";

type State = { tracks: Track[]; current: number; playing: boolean; durations: Record<number, number>; toggle: (i?: number) => void };
const Ctx = createContext<State | null>(null);
const fmt = (s?: number) => (s && Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "–:––");

export function Cover({ track, className = "" }: { track: Track; className?: string }) {
  return (
    <div className={`cover relative aspect-square overflow-hidden ${track.status === "upcoming" ? "opacity-50" : ""} ${className}`}>
      {track.cover && <Image src={track.cover} alt={`${track.title} artwork`} fill sizes="(max-width: 768px) 90vw, 440px" className="object-cover" />}
    </div>
  );
}

// `tracks` only carry a `file` when the MP3 exists on disk.
export function PlayerProvider({ tracks, children }: { tracks: Track[]; children: React.ReactNode }) {
  const audio = useRef<HTMLAudioElement>(null);
  const playable = tracks.flatMap((t, i) => (t.file ? [i] : []));
  const [current, setCurrent] = useState(playable[0] ?? 0);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState("");
  const [durations, setDurations] = useState<Record<number, number>>({});
  const track = tracks[current];

  useEffect(() => {
    tracks.forEach((t, i) => {
      if (!t.file) return;
      const probe = new Audio();
      probe.preload = "metadata";
      probe.onloadedmetadata = () => setDurations((d) => ({ ...d, [i]: probe.duration }));
      probe.src = t.file;
    });
  }, [tracks]);

  useEffect(() => {
    if (audio.current) { audio.current.volume = volume; audio.current.muted = muted; }
  }, [volume, muted]);

  function toggle(i = current) {
    const el = audio.current;
    const file = tracks[i]?.file;
    if (!el || !file) return;
    if (i === current && !el.paused) return el.pause();
    if (el.getAttribute("src") !== file || el.error) { el.src = file; setTime(0); }
    setCurrent(i);
    setError("");
    el.play().catch((e: Error) => { if (e.name !== "AbortError") setError("Couldn’t play this track. Try again."); });
  }

  function step(dir: 1 | -1) {
    const el = audio.current;
    if (!el) return;
    if (dir === -1 && (el.currentTime > 3 || playable.length < 2)) { el.currentTime = 0; return; }
    const at = playable.indexOf(current);
    toggle(playable[(at + dir + playable.length) % playable.length]);
  }

  const length = durations[current] ?? 0;
  const icon = "grid h-11 w-11 shrink-0 place-items-center disabled:opacity-30";

  return (
    <Ctx.Provider value={{ tracks, current, playing, durations, toggle }}>
      {children}
      <audio ref={audio} src={tracks[playable[0]]?.file} preload="metadata"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onEnded={() => { const next = playable[playable.indexOf(current) + 1]; if (next !== undefined) toggle(next); }}
        onError={() => setError("Couldn’t load this audio file.")} />
      {track && (
        <aside aria-label="Music player" className="fixed inset-x-0 bottom-0 z-20 border-t border-white/10 bg-ink/95 px-4 pt-2 backdrop-blur pb-[max(.5rem,env(safe-area-inset-bottom))]">
          <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-x-4 md:grid-cols-[1fr_auto_2fr_auto]">
            <div className="flex min-w-0 items-center gap-3">
              <Cover track={track} className="w-11 shrink-0" />
              <div className="min-w-0"><p className="truncate text-sm">{track.title}</p><p role="status" className="truncate text-xs text-mute">{error || (track.file ? "SHYNX" : "Audio not added yet")}</p></div>
            </div>
            <div className="flex">
              <button className={icon} aria-label="Previous or restart" disabled={!playable.length} onClick={() => step(-1)}><SkipBack size={17} /></button>
              <button className={`${icon} rounded-full bg-paper text-ink`} aria-label={playing ? "Pause" : "Play"} disabled={!track.file} onClick={() => toggle()}>{playing ? <Pause size={18} /> : <Play size={18} />}</button>
              <button className={icon} aria-label="Next track" disabled={playable.length < 2} onClick={() => step(1)}><SkipForward size={17} /></button>
            </div>
            <div className="col-span-2 flex items-center gap-3 text-xs tabular-nums text-mute md:col-span-1">
              <span>{fmt(time) === "–:––" ? "0:00" : fmt(time)}</span>
              <input type="range" aria-label="Seek" aria-valuetext={`${Math.floor(time)} seconds`} className="h-8 w-full accent-paper" min={0} max={length || 1} step="any" value={Math.min(time, length || 1)} disabled={!length}
                onChange={(e) => { const v = Number(e.target.value); if (audio.current) audio.current.currentTime = v; setTime(v); }} />
              <span>{fmt(length)}</span>
              <button className={icon} aria-label={muted ? "Unmute" : "Mute"} onClick={() => setMuted(!muted)}>{muted ? <VolumeX size={17} /> : <Volume2 size={17} />}</button>
            </div>
            <input type="range" aria-label="Volume" className="hidden w-24 accent-paper md:block" min={0} max={1} step={0.05} value={muted ? 0 : volume} onChange={(e) => { setVolume(Number(e.target.value)); setMuted(false); }} />
          </div>
        </aside>
      )}
    </Ctx.Provider>
  );
}

function usePlayer() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("PlayerProvider is missing");
  return ctx;
}

export function ListenButton() {
  const { tracks, current, playing, toggle } = usePlayer();
  const ready = Boolean(tracks[current]?.file);
  const cls = "inline-flex min-h-11 items-center gap-2 rounded-full bg-paper px-6 text-sm font-medium text-ink";
  if (!ready) return <a href="#music" className={cls}>Explore the music</a>;
  return <button className={cls} onClick={() => toggle()}>{playing ? <Pause size={16} /> : <Play size={16} />}{playing ? "Pause" : "Listen now"}</button>;
}

export function Library({ status }: { status: Track["status"] }) {
  const { tracks, current, playing, durations, toggle } = usePlayer();
  return (
    <ul className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
      {tracks.map((t, i) => t.status !== status ? null : (
        <li key={t.title}>
          <div className="relative">
            <Cover track={t} />
            {t.file && <button className="absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-full bg-paper text-ink" aria-label={`${playing && current === i ? "Pause" : "Play"} ${t.title}`} onClick={() => toggle(i)}>{playing && current === i ? <Pause size={17} /> : <Play size={17} />}</button>}
          </div>
          <h4 className="mt-3 text-sm">{t.title}</h4>
          <p className="mt-1 text-xs text-mute">{status === "upcoming" ? "Coming soon" : [t.year, t.file ? fmt(durations[i]) : "Audio not added yet"].filter(Boolean).join(", ")}</p>
        </li>
      ))}
    </ul>
  );
}
