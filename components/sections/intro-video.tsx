"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Captions, Check, Pause, Play, RotateCcw, Volume2, VolumeX, X } from "lucide-react";
import { createContext, useContext, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";

import logo from "@/app/public/logo-mark.png";
import { ServiceIllustration } from "@/components/service-illustrations";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section-heading";
import audioManifestVi from "@/data/intro-video-audio.json";
import audioManifestEn from "@/data/intro-video-audio-en.json";
import { estimateSceneMs, introScenes } from "@/data/intro-video";
import type { Content } from "@/data/content/types";
import { architectureLayers, workStepIcons } from "@/data/site-data";
import type { Dictionary } from "@/dictionaries/vi";
import { fill, href, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/*
 * Home page intro video, drawn in code: nine scenes with a Vietnamese
 * voiceover per scene, background music and subtitles. Sizes use --u, which is
 * 1% of the frame width on wide screens and larger on phones.
 */

/** Silence after each voice clip before the next scene starts. */
const SCENE_GAP_MS = 900;
const MUSIC_VOLUME_WITH_VOICE = 0.16;
const MUSIC_VOLUME_ALONE = 0.35;

type Manifest = { voice: string | null; durationsMs: number[] | null };

type Timeline = {
  hasVoice: boolean;
  voice: string | null;
  /** Folder of this language's voice clips. */
  dir: string;
  durations: number[];
  sceneMs: number[];
  starts: number[];
  total: number;
};

/**
 * Timing of the video in one language. With a recorded voice, each scene lasts
 * as long as its clip plus a pause; without one, it falls back to the
 * Vietnamese timings (the captions were written to fit them).
 */
function buildTimeline(manifest: Manifest, dir: string, fallback?: Timeline): Timeline {
  const durations = manifest.durationsMs;
  const hasVoice = Array.isArray(durations) && durations.length === introScenes.length;
  if (!hasVoice && fallback) return { ...fallback, hasVoice: false, voice: null, dir };
  const sceneMs = introScenes.map((scene, i) => (hasVoice ? durations![i] + SCENE_GAP_MS : estimateSceneMs(scene)));
  const starts = sceneMs.map((_, i) => sceneMs.slice(0, i).reduce((a, b) => a + b, 0));
  return {
    hasVoice,
    voice: hasVoice ? manifest.voice : null,
    dir,
    durations: durations ?? [],
    sceneMs,
    starts,
    total: starts[starts.length - 1] + sceneMs[sceneMs.length - 1],
  };
}

const viTimeline = buildTimeline(audioManifestVi as Manifest, "/video/intro");
/** Each language plays only its own voice: Vietnamese on /, English on /en. */
const timelines: Record<Locale, Timeline> = {
  vi: viTimeline,
  en: buildTimeline(audioManifestEn as Manifest, "/video/intro/en", viTimeline),
};

/** Credit for the synthetic voice, required by its licence (Piper) or given for transparency. */
function voiceCredit(t: Dictionary["video"], voice: string | null) {
  if (!voice) return null;
  if (voice.startsWith("vieneu:")) return fill(t.creditVieneu, { voice: voice.slice(7) });
  if (voice.startsWith("piper:")) return t.creditPiper;
  if (voice.startsWith("kokoro:")) return fill(t.creditKokoro, { voice: voice.slice(7) });
  return null;
}

/** What the scenes show, in the page language. */
export type VideoContent = Pick<Content, "heroLayers" | "layerNames" | "capabilities" | "workSteps" | "expertNetwork">;

const VideoContext = createContext<{ lang: Locale; t: Dictionary["video"]; content: VideoContent } | null>(null);
const useVideo = () => useContext(VideoContext)!;

const delay = (i: number, base = 0.15): CSSProperties => ({ animationDelay: `${base + i * 0.15}s` });

const u = (n: number) => `calc(var(--u)*${n})`;
const text = (n: number, min: number) => `max(${u(n)},${min}px)`;

const layerFills = ["#3346f0", "#4a41ee", "#603dec", "#7738ea", "#8d34e8", "#a42fe6"];
const gradientBar = "bg-linear-to-r from-[#3346f0] via-[#6d31f0] to-[#a42fe6]";

function SceneTitle({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p style={{ fontSize: u(4.2) }} className={cn("v-in font-bold leading-tight tracking-[-0.02em]", className)}>
      {children}
    </p>
  );
}

/* ---------------------------------------------------------------- scenes */

function ProblemScene() {
  const t = useVideo().t.scenes.problem;
  const positions = ["sm:left-[8%] sm:top-[36%]", "sm:right-[10%] sm:top-[32%]", "sm:left-[12%] sm:top-[52%]", "sm:right-[6%] sm:top-[48%]"];
  const problems = t.items.map((item, i) => ({ text: item, pos: positions[i] }));
  const systems = ["CRM", "ERP", "Excel"];
  return (
    <div className="absolute inset-0 flex flex-col justify-center px-[7%] pb-[16%] text-center sm:block sm:pb-0 sm:pt-[9%]">
      <SceneTitle>{t.title}</SceneTitle>
      <div className="mt-[6cqw] flex flex-col items-center gap-[2.5cqw] sm:contents">
        {problems.map((p, i) => (
          <span
            key={p.text}
            style={{ ...delay(i, 1.2 + i * 0.9), fontSize: text(1.9, 10), padding: `${u(1)} ${u(2.2)}` }}
            className={cn("v-pop rounded-full border border-white/20 bg-white/10 font-medium backdrop-blur sm:absolute", p.pos)}
          >
            {p.text}
          </span>
        ))}
      </div>
      {/* Three systems that do not talk to each other */}
      <div className="absolute bottom-[22%] left-1/2 hidden -translate-x-1/2 items-center gap-[2cqw] sm:flex">
        {systems.map((name, i) => (
          <div key={name} className="flex items-center gap-[2cqw]">
            <span
              style={{ ...delay(i, 0.4), fontSize: u(1.8), padding: `${u(1.1)} ${u(2.4)}` }}
              className="v-pop rounded-[0.8cqw] border border-white/25 bg-white/5 font-semibold"
            >
              {name}
            </span>
            {i < systems.length - 1 && (
              <span style={delay(i, 0.8)} className="v-pop flex items-center gap-[0.6cqw] text-[#ff8fa3]">
                <span className="block h-0 w-[3cqw] border-t-2 border-dashed border-white/30" />
                <X aria-hidden style={{ width: u(1.8), height: u(1.8) }} />
                <span className="block h-0 w-[3cqw] border-t-2 border-dashed border-white/30" />
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function CauseScene() {
  const { title, wrongLabel, wrong, rightLabel, right } = useVideo().t.scenes.cause;
  return (
    <div className="absolute inset-0 flex flex-col justify-center px-[8%] pb-[16%] sm:pb-[8%]">
      <SceneTitle className="text-center">{title}</SceneTitle>
      <div className="mt-[4cqw] grid gap-[4cqw] sm:grid-cols-2">
        <div>
          <p style={{ ...delay(0, 0.3), fontSize: text(1.6, 10) }} className="v-in mb-[1.5cqw] text-white/60">
            {wrongLabel}
          </p>
          <ol className="space-y-[1cqw]">
            {wrong.map((item, i) => (
              <li
                key={item}
                style={{ ...delay(i, 0.6 + i * 0.4), fontSize: text(1.8, 10), padding: `${u(1)} ${u(1.8)}` }}
                className="v-in rounded-[0.8cqw] border border-white/20 font-semibold text-white/60"
              >
                {item}
              </li>
            ))}
          </ol>
        </div>
        <div>
          <p style={{ ...delay(0, 2.4), fontSize: text(1.6, 10) }} className="v-in mb-[1.5cqw] font-semibold text-[#b9c2ff]">
            {rightLabel}
          </p>
          <ol className="space-y-[1cqw]">
            {right.map((item, i) => (
              <li
                key={item}
                style={{ ...delay(i, 2.7 + i * 0.45), fontSize: text(1.8, 10), padding: `${u(1)} ${u(1.8)}` }}
                className="v-in flex items-center gap-[1cqw] rounded-[0.8cqw] bg-white font-semibold text-ink"
              >
                <Check aria-hidden className="shrink-0 text-[#3346f0]" style={{ width: u(2), height: u(2) }} />
                {item}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

function WhoScene() {
  const { t, content } = useVideo();
  const words = content.heroLayers.map((layer) => ({ word: `${layer.title}.`, gloss: layer.desc }));
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-[2.2cqw] px-[9%] pb-[16%] sm:pb-[6%]">
      <p style={{ ...delay(0, 0.1), fontSize: text(1.7, 10) }} className="v-in flex items-center gap-[1.2cqw] text-white/70">
        <Image src={logo} alt="" aria-hidden style={{ width: u(3.2), height: u(3.2) }} />
        {t.scenes.who.intro}
      </p>
      {words.map((w, i) => (
        <div
          key={w.word}
          style={delay(0, 3.6 + i * 1.3)}
          className="v-in flex flex-col items-start gap-[0.6cqw] sm:flex-row sm:items-baseline sm:gap-[2.5cqw]"
        >
          <span
            className={cn(
              "text-[calc(var(--u)*4.8)] font-bold leading-none tracking-[-0.03em] sm:text-[calc(var(--u)*6.6)]",
              i === 2 && "bg-linear-to-r from-[#8a9bff] via-[#b48bff] to-[#e08cff] bg-clip-text text-transparent",
            )}
          >
            {w.word}
          </span>
          <span style={{ fontSize: text(1.9, 10) }} className="text-white/70">
            {w.gloss}
          </span>
        </div>
      ))}
    </div>
  );
}

function ArchitectureScene() {
  const { t, content } = useVideo();
  return (
    <div className="absolute inset-0 grid grid-cols-1 content-center items-center gap-[5%] px-[8%] pb-[16%] sm:grid-cols-[1fr_1.15fr] sm:content-normal sm:pb-[4%]">
      <div>
        <SceneTitle>{t.scenes.architecture.title}</SceneTitle>
        <p style={{ ...delay(1), fontSize: text(1.9, 10) }} className="v-in mt-[2cqw] hidden leading-relaxed text-white/70 sm:block">
          {t.scenes.architecture.text}
        </p>
      </div>
      <div className="space-y-[1.1cqw]">
        {architectureLayers.map((layer, i) => (
          <div
            key={layer.id}
            style={{ ...delay(0, 1.8 + i * 0.6), backgroundColor: layerFills[i], padding: `${u(1.1)} ${u(2)}` }}
            className="v-grow flex items-baseline justify-between rounded-[0.8cqw]"
          >
            <span style={{ fontSize: text(1.9, 10) }} className="font-semibold">
              {content.layerNames[layer.id]}
            </span>
            {content.layerNames[layer.id] !== layer.name && (
              <span style={{ fontSize: text(1.5, 8) }} className="text-white/75">
                {layer.name}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function ServicesScene() {
  const { lang, t, content } = useVideo();
  return (
    <div className="absolute inset-0 px-[6%] pt-[8%] sm:pt-[4%]">
      <SceneTitle className="text-center">{t.scenes.services.title}</SceneTitle>
      <ul className="mt-[3cqw] grid grid-cols-2 gap-[1.6cqw] sm:mt-[6cqw] sm:grid-cols-6">
        {content.capabilities.map((cap, i) => (
          <li
            key={cap.title}
            style={{ ...delay(0, 1.2 + i * 0.9), padding: u(1.2) }}
            className="v-pop rounded-[1.2cqw] border border-white/15 bg-white/[0.07]"
          >
            <ServiceIllustration service={cap.title} lang={lang} className="hidden rounded-[0.8cqw] sm:block" />
            <span style={{ fontSize: text(1.5, 10) }} className="block font-semibold leading-snug sm:mt-[1cqw]">
              {cap.name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function VendorScene() {
  const t = useVideo().t.scenes.vendor;
  const criteria = t.criteria;
  // Bar lengths only illustrate a side-by-side comparison; they are not data about real vendors.
  const vendors = [
    { name: t.options[0], bars: [0.55, 0.8, 0.5, 0.45] },
    { name: t.options[1], bars: [0.85, 0.7, 0.8, 0.8], best: true },
    { name: t.options[2], bars: [0.7, 0.45, 0.6, 0.55] },
  ];
  return (
    <div className="absolute inset-0 flex flex-col justify-center px-[7%] pb-[16%] sm:pb-[8%]">
      <SceneTitle className="text-center">{t.title}</SceneTitle>
      <div className="mt-[4.5cqw] grid grid-cols-3 gap-[2cqw]">
        {vendors.map((v, vi) => (
          <div
            key={v.name}
            style={{ ...delay(vi, 1), padding: u(1.8) }}
            className={cn(
              "v-pop relative rounded-[1.2cqw] border",
              v.best ? "border-white bg-white text-ink" : "border-white/15 bg-white/[0.06]",
            )}
          >
            {v.best && (
              <span
                style={{ ...delay(0, 6), fontSize: text(1.3, 8), padding: `${u(0.4)} ${u(1.2)}` }}
                className={cn("v-pop absolute -top-[1.6cqw] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full font-semibold text-white", gradientBar)}
              >
                {t.best}
              </span>
            )}
            <p style={{ fontSize: text(1.7, 10) }} className="font-bold">
              {v.name}
            </p>
            <ul className="mt-[1.4cqw] space-y-[1.1cqw]">
              {criteria.map((c, ci) => (
                <li key={c}>
                  <span style={{ fontSize: text(1.25, 8) }} className={cn("hidden sm:block", v.best ? "text-muted" : "text-white/60")}>
                    {c}
                  </span>
                  <span className={cn("mt-[0.4cqw] block h-[0.9cqw] rounded-full", v.best ? "bg-[#e6e8fb]" : "bg-white/10")}>
                    <span
                      style={{ ...delay(ci, 4 + vi * 0.6), width: `${v.bars[ci] * 100}%` }}
                      className={cn("v-grow block h-full rounded-full", v.best ? gradientBar : "bg-white/45")}
                    />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function TeamScene() {
  const { t, content } = useVideo();
  const workSteps = content.workSteps.map((step, i) => ({ ...step, icon: workStepIcons[i] }));
  return (
    <div className="absolute inset-0 flex flex-col justify-center px-[6%] pb-[16%] text-center sm:pb-[8%]">
      <SceneTitle>{t.scenes.team.title}</SceneTitle>
      <div className="relative mx-auto mt-[4.5cqw] w-full max-w-[88%]">
        <span
          aria-hidden
          style={delay(0, 0.6)}
          className={cn("v-grow absolute left-[8%] right-[8%] top-[3.2cqw] hidden h-[0.35cqw] sm:block", gradientBar)}
        />
        <ol className="relative grid grid-cols-3 gap-y-[4cqw] sm:grid-cols-6 sm:gap-y-0">
          {workSteps.map((step, i) => (
            <li key={step.title} style={delay(0, 0.8 + i * 0.55)} className="v-pop flex flex-col items-center">
              <span
                style={{ width: u(6.4), height: u(6.4) }}
                className="flex items-center justify-center rounded-[1.4cqw] bg-white text-[#3346f0] shadow-lg"
              >
                <step.icon aria-hidden style={{ width: u(3), height: u(3) }} />
              </span>
              <span style={{ fontSize: text(1.6, 9) }} className="mt-[1.4cqw] font-semibold leading-tight">
                {step.title}
              </span>
            </li>
          ))}
        </ol>
      </div>
      <ul className="mx-auto mt-[4cqw] hidden max-w-[80%] flex-wrap justify-center gap-[1cqw] sm:flex">
        {content.expertNetwork.domains.map((d, i) => (
          <li
            key={d}
            style={{ ...delay(0, 6.5 + i * 0.3), fontSize: u(1.4), padding: `${u(0.6)} ${u(1.6)}` }}
            className="v-pop rounded-full border border-white/20 bg-white/[0.07] text-white/85"
          >
            {d}
          </li>
        ))}
      </ul>
    </div>
  );
}

function StartScene() {
  const t = useVideo().t.scenes.start;
  const outputs = t.outputs;
  return (
    <div className="absolute inset-0 grid grid-cols-1 content-center items-center gap-[5%] px-[8%] pb-[16%] sm:grid-cols-[1fr_1.1fr] sm:content-normal sm:pb-[4%]">
      <div>
        <SceneTitle>{t.title}</SceneTitle>
        <p style={{ ...delay(1), fontSize: text(1.9, 10) }} className="v-in mt-[2cqw] hidden leading-relaxed text-white/70 sm:block">
          {t.text}
        </p>
      </div>
      <div style={{ ...delay(0, 2.4), padding: u(2.6) }} className="v-pop rounded-[1.6cqw] bg-white text-ink shadow-2xl">
        <p style={{ fontSize: text(1.5, 9) }} className="font-semibold text-[#3346f0]">
          {t.duration}
        </p>
        <p style={{ fontSize: text(2.2, 12) }} className="mt-[0.6cqw] font-bold leading-tight">
          Digital &amp; AI Readiness Sprint
        </p>
        <ul className="mt-[1.8cqw] space-y-[1.2cqw]">
          {outputs.map((o, i) => (
            <li key={o} style={{ ...delay(0, 3.5 + i * 1), fontSize: text(1.7, 10) }} className="v-in flex items-center gap-[1.2cqw]">
              <span
                style={{ width: u(2.4), height: u(2.4) }}
                className={cn("flex shrink-0 items-center justify-center rounded-full text-white", gradientBar)}
              >
                <Check aria-hidden style={{ width: u(1.5), height: u(1.5) }} />
              </span>
              {o}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ContactScene() {
  const { lang, t } = useVideo();
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center px-[8%] pb-[16%] text-center sm:pb-[8%]">
      <Image
        src={logo}
        alt=""
        aria-hidden
        style={{ width: u(10), height: u(10) }}
        className="v-pop drop-shadow-[0_10px_30px_rgb(164_47_230/0.5)]"
      />
      <p style={{ ...delay(0, 3.5), fontSize: u(5) }} className="v-in mt-[3cqw] font-bold leading-tight tracking-[-0.03em]">
        {t.scenes.contact.title}
      </p>
      <Link
        href={href(lang, "contact")}
        style={{ ...delay(0, 4.5), fontSize: text(1.8, 12), padding: `${u(1.2)} ${u(3)}` }}
        className="v-pop mt-[3cqw] rounded-full bg-white font-semibold text-ink shadow-xl hover:bg-wash"
      >
        {t.scenes.contact.cta}
      </Link>
    </div>
  );
}

const sceneViews: Record<string, () => ReactNode> = {
  problem: ProblemScene,
  cause: CauseScene,
  who: WhoScene,
  architecture: ArchitectureScene,
  services: ServicesScene,
  vendor: VendorScene,
  team: TeamScene,
  start: StartScene,
  contact: ContactScene,
};

/* ---------------------------------------------------------------- player */

const clock = (ms: number) => {
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};


export function IntroVideo({ lang, t, content }: { lang: Locale; t: Dictionary["video"]; content: VideoContent }) {
  // The recorded voiceover is Vietnamese: other languages get music and captions only.
  const { hasVoice: voiceOn, voice: voiceName, dir, durations: voiceDurations, sceneMs, starts, total: TOTAL_MS } =
    timelines[lang];
  const credit = voiceOn ? voiceCredit(t, voiceName) : null;
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  // Browsers only allow autoplay without sound, so the video starts muted.
  const [muted, setMuted] = useState(true);
  const [subtitles, setSubtitles] = useState(true);

  const frameRef = useRef<HTMLDivElement>(null);
  const voiceRef = useRef<HTMLAudioElement>(null);
  const musicRef = useRef<HTMLAudioElement>(null);
  const elapsedRef = useRef(0);
  /** Set when the viewer pauses, so scrolling back does not restart it. */
  const userPausedRef = useRef(false);

  useEffect(() => {
    elapsedRef.current = elapsed;
  }, [elapsed]);

  const ended = elapsed >= TOTAL_MS;
  const sceneIndex = useMemo(() => {
    const i = starts.findIndex((s, k) => elapsed < s + sceneMs[k]);
    return i === -1 ? introScenes.length - 1 : i;
  }, [elapsed, starts, sceneMs]);
  const scene = introScenes[sceneIndex];
  const caption = t.captions[sceneIndex] ?? { label: scene.label, narration: scene.narration };
  const SceneView = sceneViews[scene.id];

  // Clock
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setElapsed((t) => {
        const next = t + 100;
        if (next >= TOTAL_MS) {
          setPlaying(false);
          return TOTAL_MS;
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(id);
  }, [playing]);

  // Voiceover: play the current scene's clip from the right offset
  useEffect(() => {
    const voice = voiceRef.current;
    if (!voice || !voiceOn) return;
    if (!playing) {
      voice.pause();
      return;
    }
    const src = `${dir}/scene-${introScenes[sceneIndex].id}.mp3`;
    if (!voice.src.endsWith(src)) voice.src = src;
    const offsetMs = elapsedRef.current - starts[sceneIndex];
    if (offsetMs < voiceDurations[sceneIndex]) {
      voice.currentTime = Math.max(0, offsetMs / 1000);
      voice.play().catch(() => {});
    }
  }, [playing, sceneIndex, voiceOn]);

  // Music: under the voice while playing, faded out at the end
  useEffect(() => {
    const music = musicRef.current;
    if (!music) return;
    if (playing) {
      music.volume = voiceOn ? MUSIC_VOLUME_WITH_VOICE : MUSIC_VOLUME_ALONE;
      music.play().catch(() => {});
      return;
    }
    if (!ended) {
      music.pause();
      return;
    }
    const fade = window.setInterval(() => {
      music.volume = Math.max(0, music.volume - 0.02);
      if (music.volume === 0) {
        music.pause();
        window.clearInterval(fade);
      }
    }, 100);
    return () => window.clearInterval(fade);
  }, [playing, ended, voiceOn]);

  useEffect(() => {
    if (voiceRef.current) voiceRef.current.muted = muted;
    if (musicRef.current) musicRef.current.muted = muted;
  }, [muted]);

  // Autoplay (muted) once a third of the frame is on screen; pause when it leaves.
  // Skipped for people who ask their system for reduced motion.
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.35) {
          if (reduceMotion || userPausedRef.current || elapsedRef.current >= TOTAL_MS) return;
          setStarted(true);
          setPlaying(true);
        } else if (!entry.isIntersecting) {
          setPlaying(false);
        }
      },
      { threshold: [0, 0.35] },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const play = () => {
    userPausedRef.current = false;
    if (ended) {
      setElapsed(0);
      if (musicRef.current) musicRef.current.currentTime = 0;
    }
    setStarted(true);
    setPlaying(true);
  };

  const pause = () => {
    userPausedRef.current = true;
    setPlaying(false);
  };

  const toggleMuted = () => {
    const next = !muted;
    setMuted(next);
    // Browsers refuse to start audio before the first click, even muted, so
    // the click that unmutes starts the current scene's voice at the right point.
    const voice = voiceRef.current;
    const music = musicRef.current;
    if (!next && playing) {
      if (voice && voiceOn) {
        voice.muted = false;
        const src = `${dir}/scene-${introScenes[sceneIndex].id}.mp3`;
        if (!voice.src.endsWith(src)) voice.src = src;
        const offsetMs = elapsedRef.current - starts[sceneIndex];
        if (offsetMs < voiceDurations[sceneIndex]) {
          voice.currentTime = Math.max(0, offsetMs / 1000);
          voice.play().catch(() => {});
        }
      }
      if (music) {
        music.muted = false;
        music.play().catch(() => {});
      }
    }
  };

  const jumpTo = (index: number) => {
    setStarted(true);
    setElapsed(starts[index]);
  };

  return (
    <VideoContext.Provider value={{ lang, t, content }}>
      <Section
        layout="stack"
        headingLevel={1}
        align="center"
        titleClassName="text-[clamp(1.875rem,5.2vw,3.75rem)] leading-[1.08] tracking-[-0.03em]"
        title={
          <>
            {/* One phrase per line (split at commas): the two promises, then the outcome in brand colour. */}
            {t.titleStart
              .split(/(?<=,)\s+/)
              .map((phrase) => (
                <span key={phrase} className="block">
                  {phrase}
                </span>
              ))}
            <span className="text-gradient-brand block">{t.titleAccent}</span>
          </>
        }
      >
        {/* Description sits here rather than in the heading block, so it can run as wide as the title. */}
        <p className="mx-auto -mt-6 max-w-[58ch] text-center text-lg leading-relaxed text-balance text-muted">
          {fill(t.description, {
            // Non-breaking spaces keep "1 phút 14 giây" on one line.
            length: fill(t.lengthFormat, {
              m: Math.floor(TOTAL_MS / 60000),
              s: Math.floor(TOTAL_MS / 1000) % 60,
            }).replace(/ /g, "\u00a0"),
          })}
        </p>
        <div className="mb-12 mt-8 flex flex-col items-center justify-center gap-x-7 gap-y-5 sm:flex-row">
          <Button asChild size="lg">
            <Link href={href(lang, "contact")}>{t.ctaPrimary}</Link>
          </Button>
          {/* Secondary action is an in-page jump, so it reads as a quiet link, not a second button. */}
          <Link
            href="#van-de"
            className="group max-w-full text-center font-semibold text-balance text-ink underline decoration-rule decoration-2 underline-offset-[6px] transition-colors hover:text-cobalt hover:decoration-cobalt"
          >
            {t.ctaSecondary}
            {/* Inline, so the arrow always follows the last word when the link wraps on phones. */}
            <ArrowDown
              aria-hidden
              className="ml-1.5 inline h-4 w-4 align-[-0.15em] transition-transform group-hover:translate-y-0.5 motion-reduce:transition-none"
            />
          </Link>
        </div>
        <figure>
          <div
            ref={frameRef}
            role="region"
            aria-label={t.regionLabel}
            className="@container relative aspect-[4/5] overflow-hidden rounded-3xl bg-ink text-white shadow-2xl shadow-cobalt/20 [--u:1.8cqw] sm:aspect-video sm:[--u:1cqw]"
          >
            <audio ref={voiceRef} preload="none" />
            <audio ref={musicRef} src="/video/intro/music.mp3" loop preload="none" />

            {/* Backdrop shared by every scene */}
            <div aria-hidden className="absolute inset-0">
              <div className="absolute -left-[10%] -top-[30%] h-[80%] w-[55%] rounded-full bg-cobalt/40 blur-3xl" />
              <div className="absolute -bottom-[30%] -right-[10%] h-[80%] w-[55%] rounded-full bg-magenta/35 blur-3xl" />
              <div
                className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)]"
                style={{ backgroundSize: `${u(6)} ${u(6)}` }}
              />
            </div>

            {started ? (
              <div key={sceneIndex} className={cn("absolute inset-0", !playing && "v-paused")}>
                <SceneView />
              </div>
            ) : (
              <button
                type="button"
                onClick={play}
                className="group absolute inset-0 flex flex-col items-center justify-center gap-[2.5cqw] px-[8%] text-center"
              >
                <Image src={logo} alt="" aria-hidden style={{ width: u(9), height: u(9) }} />
                <span style={{ fontSize: u(4.4) }} className="font-bold leading-tight tracking-[-0.02em]">
                  Strategy. Architecture. Execution.
                </span>
                <span
                  style={{ fontSize: text(1.9, 13), padding: `${u(1.3)} ${u(2.6)}` }}
                  className="flex items-center gap-[1.2cqw] rounded-full bg-white font-semibold text-ink shadow-xl transition-transform group-hover:scale-105"
                >
                  <Play aria-hidden className="fill-current" style={{ width: u(2.2), height: u(2.2) }} />
                  {t.watch} ({clock(TOTAL_MS)})
                </span>
                <span style={{ fontSize: text(1.5, 11) }} className="flex items-center gap-[0.8cqw] text-white/70">
                  <Volume2 aria-hidden style={{ width: u(1.8), height: u(1.8) }} />
                  {voiceOn ? t.withVoice : t.withoutVoice}
                </span>
              </button>
            )}

            {started && muted && (
              <button
                type="button"
                onClick={toggleMuted}
                className="absolute right-3 top-3 z-10 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow-xl transition-transform hover:scale-105 focus-visible:outline-white sm:right-5 sm:top-5"
              >
                <VolumeX aria-hidden className="h-4 w-4" />
                {t.unmute}
              </button>
            )}

            {/* Subtitles */}
            {started && subtitles && (
              <p
                aria-live="polite"
                style={{ fontSize: text(1.55, 11) }}
                className="absolute inset-x-[6%] bottom-[12%] hidden text-center leading-snug sm:block"
              >
                <span className="box-decoration-clone rounded bg-black/55 px-2 py-0.5">{caption.narration}</span>
              </p>
            )}

            {started && (
              <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-linear-to-t from-black/60 to-transparent px-3 pb-2.5 pt-8 sm:gap-3 sm:px-6 sm:pb-4">
                <button
                  type="button"
                  onClick={() => (playing ? pause() : play())}
                  aria-label={playing ? t.pause : ended ? t.replay : t.play}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 focus-visible:outline-white"
                >
                  {playing ? (
                    <Pause aria-hidden className="h-4 w-4 fill-current" />
                  ) : ended ? (
                    <RotateCcw aria-hidden className="h-4 w-4" />
                  ) : (
                    <Play aria-hidden className="h-4 w-4 fill-current" />
                  )}
                </button>
                <ol className="flex flex-1 gap-1" aria-label={t.scenesLabel}>
                  {introScenes.map((s, i) => {
                    const progress = Math.min(Math.max((elapsed - starts[i]) / sceneMs[i], 0), 1);
                    return (
                      <li key={s.id} style={{ flexGrow: sceneMs[i] }} className="basis-0">
                        <button
                          type="button"
                          onClick={() => jumpTo(i)}
                          aria-label={fill(t.goToScene, { n: i + 1, label: t.captions[i]?.label ?? s.label })}
                          aria-current={i === sceneIndex ? "step" : undefined}
                          className="group/seg block w-full py-2 focus-visible:outline-white"
                        >
                          <span className="block h-1 overflow-hidden rounded-full bg-white/25 group-hover/seg:h-1.5">
                            <span className="block h-full rounded-full bg-white" style={{ width: `${progress * 100}%` }} />
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
                <span className="hidden shrink-0 text-xs tabular-nums text-white/80 sm:inline">
                  {clock(Math.min(elapsed, TOTAL_MS))} / {clock(TOTAL_MS)}
                </span>
                <button
                  type="button"
                  onClick={() => setSubtitles((v) => !v)}
                  aria-label={subtitles ? t.subtitlesOff : t.subtitlesOn}
                  aria-pressed={subtitles}
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-white/25 focus-visible:outline-white",
                    subtitles ? "bg-white/25" : "bg-white/10 text-white/60",
                  )}
                >
                  <Captions aria-hidden className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={toggleMuted}
                  aria-label={muted ? t.unmute : t.mute}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 focus-visible:outline-white"
                >
                  {muted ? <VolumeX aria-hidden className="h-4 w-4" /> : <Volume2 aria-hidden className="h-4 w-4" />}
                </button>
              </div>
            )}
          </div>
          {/* On phones the subtitles sit under the frame so they do not cover the scene. */}
          {started && subtitles && (
            <p aria-live="polite" className="mt-3 min-h-18 text-[0.9375rem] leading-relaxed text-ink sm:hidden">
              {caption.narration}
            </p>
          )}
          <figcaption className="mt-4 text-[0.9375rem] text-muted">
            {voiceOn ? t.captionWithVoice : t.captionWithoutVoice}
            {credit && <span className="mt-1 block text-xs">{credit}</span>}
          </figcaption>
        </figure>
      </Section>
    </VideoContext.Provider>
  );
}
