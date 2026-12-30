"use client";

import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PaperScene, { PaperFallback, type PaperState } from "@/components/PaperScene";

const chapters = [
  {
    time: "08:00",
    period: "AM",
    name: "Overview",
    figure: "Digital solutions",
    background: "#FFD9C7",
    accent: "#92301E",
    id: "enquiry",
    position: 0,
    description: "We design and engineer enterprise systems, custom business applications and intelligent automation solutions that connect business operations, simplify workflows and support growth.",
  },
  {
    time: "09:00",
    period: "AM",
    name: "SAP Enterprise",
    figure: "Enterprise systems",
    background: "#FFC94D",
    accent: "#704313",
    id: "call",
    position: 2.25,
    description: "We work on enterprise technology solutions focused on SAP environments, system remediation, application management and business process optimization.",
  },
  {
    time: "10:00",
    period: "AM",
    name: "Inaiwazhi",
    figure: "Connected conversations",
    background: "#8FD9B6",
    accent: "#17533B",
    id: "conversation",
    position: 4.86,
    description: "Inaiwazhi combines WhatsApp Business communication, AI automation and team collaboration for sales and customer support.",
  },
] as const;

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (value: number) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};

function blendColor(from: string, to: string, amount: number) {
  const t = clamp(amount);
  const a = Number.parseInt(from.slice(1), 16);
  const b = Number.parseInt(to.slice(1), 16);
  const channel = (shift: number) => {
    const av = (a >> shift) & 255;
    const bv = (b >> shift) & 255;
    return Math.round(av + (bv - av) * t)
      .toString(16)
      .padStart(2, "0");
  };
  return `#${channel(16)}${channel(8)}${channel(0)}`;
}

function PaperClock({ hour }: { hour: number }) {
  return (
    <svg width="42" height="42" viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <circle cx="22" cy="22" r="19.5" fill="#fff8ec" stroke="#251d19" />
      <path d="M22 4.5v3m0 29v3m17.5-17.5h-3m-29 0h-3" stroke="#251d19" />
      <path d="M22 22V10" stroke="#a33220" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M22 22V13" transform={`rotate(${hour * 30} 22 22)`} stroke="#251d19" strokeWidth="2" strokeLinecap="round" />
      <circle cx="22" cy="22" r="1.65" fill="#251d19" />
    </svg>
  );
}

export function OurWorksStory() {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const copy = useRef<(HTMLElement | null)[]>([]);
  const anchors = useRef<(HTMLDivElement | null)[]>([]);
  const state = useRef<PaperState>({
    progress: 0,
    chapter: 0,
    pointerX: 0,
    pointerY: 0,
    still: false,
  });
  const [chapter, setChapter] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const still = paused || reduced;
  const current = chapters[chapter];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const trigger = track.current;
    const surface = stage.current;
    if (!trigger || !surface) return;

    gsap.registerPlugin(ScrollTrigger);
    const progress = { value: 0 };
    const paint = () => {
      const value = progress.value;
      const active = value < 0.25 ? 0 : value < 0.54 ? 1 : 2;
      state.current.progress = value;
      if (state.current.chapter !== active) {
        state.current.chapter = active;
        setChapter(active);
      }

      const warm = smooth((value - 0.18) / 0.12);
      const green = smooth((value - 0.48) / 0.13);
      surface.style.backgroundColor = state.current.still
        ? chapters[active].background
        : value < 0.4
          ? blendColor(chapters[0].background, chapters[1].background, warm)
          : blendColor(chapters[1].background, chapters[2].background, green);

      const firstOut = smooth((value - 0.22) / 0.06);
      const secondIn = firstOut;
      const secondOut = smooth((value - 0.5) / 0.06);
      const weights = [1 - firstOut, secondIn * (1 - secondOut), secondOut];
      copy.current.forEach((element, index) => {
        if (!element) return;
        const amount = weights[index] ?? 0;
        element.style.opacity = String(amount);
        element.style.transform = `translate3d(0, calc(-50% + ${(1 - amount) * 18}px), 0) scale(${0.985 + amount * 0.015})`;
        element.style.pointerEvents = index === active ? "auto" : "none";
      });

      state.current.refreshPaper?.();
    };

    const tween = gsap.to(progress, {
      value: 1,
      ease: "none",
      onUpdate: paint,
      scrollTrigger: {
        trigger,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.65,
        invalidateOnRefresh: true,
      },
    });

    const pointer = (event: PointerEvent) => {
      if (event.pointerType === "touch" && event.type !== "pointerdown") return;
      state.current.pointerX = (event.clientX / window.innerWidth) * 2 - 1;
      state.current.pointerY = 1 - (event.clientY / window.innerHeight) * 2;
    };
    const resetPointer = () => {
      state.current.pointerX = 0;
      state.current.pointerY = 0;
    };
    window.addEventListener("pointermove", pointer, { passive: true });
    window.addEventListener("pointerdown", pointer, { passive: true });
    document.addEventListener("pointerleave", resetPointer);
    ScrollTrigger.refresh();

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      window.removeEventListener("pointermove", pointer);
      window.removeEventListener("pointerdown", pointer);
      document.removeEventListener("pointerleave", resetPointer);
    };
  }, []);

  useEffect(() => {
    state.current.still = still;
    if (stage.current && still) {
      stage.current.style.backgroundColor = chapters[state.current.chapter].background;
    }
    state.current.refreshPaper?.();
  }, [still]);

  const jumpTo = (index: number) => {
    anchors.current[index]?.scrollIntoView({ behavior: still ? "instant" : "smooth", block: "start" });
  };
  const moveForward = () => {
    if (chapter === chapters.length - 1) {
      document.getElementById("projects")?.scrollIntoView({ behavior: still ? "instant" : "smooth", block: "start" });
      return;
    }
    jumpTo(chapter + 1);
  };

  return (
    <section
      ref={track}
      aria-label="One Enquiry, Folded: SoftClinch project story"
      className="relative -mt-[132px] h-[900dvh] bg-[#FFD9C7]"
      style={{ fontFamily: 'var(--font-geist-sans), Arial, sans-serif' }}
    >
      {chapters.map((entry, index) => (
        <div
          key={entry.id}
          ref={(node) => {
            anchors.current[index] = node;
          }}
          id={entry.id}
          aria-hidden="true"
          className="pointer-events-none absolute h-px w-px"
          style={{ top: `${entry.position * 100}dvh` }}
        />
      ))}

      <div ref={stage} className="sticky top-0 h-[100svh] min-h-[620px] overflow-hidden bg-[#FFD9C7] text-[#251D19]">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-[8%] mx-auto h-[45%] w-[92%] transition-opacity duration-300 lg:inset-x-auto lg:right-[3%] lg:top-[6%] lg:h-[88%] lg:w-[57%] ${ready && !failed ? "opacity-0" : "opacity-100"}`}
        >
          <PaperFallback chapter={chapter} />
        </div>
        {!failed && (
          <PaperScene
            state={state}
            onReady={() => setReady(true)}
            onFailure={() => setFailed(true)}
            onProgress={setLoadProgress}
          />
        )}

        <div className="pointer-events-none absolute inset-x-0 top-[116px] z-10 flex items-start justify-end px-[5.25vw] sm:top-[138px] lg:top-[132px]">
          <div className="flex items-center gap-2.5 text-right sm:gap-3">
            <PaperClock hour={chapter + 8} />
            <div className="leading-none">
              <div className="text-sm font-bold tabular-nums sm:text-base">
                {current.time} <span className="text-[10px]">{current.period}</span>
              </div>
              <div className="mt-1 text-[9px] font-semibold uppercase tracking-[0.15em] opacity-65">
                {current.name}
              </div>
            </div>
          </div>
        </div>

        {!ready && !failed && (
          <div className="pointer-events-none absolute left-[5.25vw] top-[158px] z-10 flex items-center gap-2.5 text-[9px] font-bold uppercase tracking-[0.13em] text-[#251D19]/75 lg:top-[172px]">
            <span>Preparing the paper</span>
            <div
              role="progressbar"
              aria-label="Loading the 3D paper"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(loadProgress * 100)}
              className="h-[2px] w-16 overflow-hidden bg-[#251D19]/20"
            >
              <span className="block h-full bg-[#92301E] transition-[width] duration-200" style={{ width: `${Math.max(4, loadProgress * 100)}%` }} />
            </div>
            <span>{Math.round(loadProgress * 100)}%</span>
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-[93px] z-10 flex h-[39%] items-center px-[5.25vw] sm:bottom-[104px] sm:h-[38%] lg:inset-y-0 lg:h-full lg:items-center">
          {chapters.map((entry, index) => {
            const Heading = index === 0 ? "h1" : "h2";
            return (
              <article
                key={entry.id}
                ref={(node) => {
                  copy.current[index] = node;
                }}
                aria-labelledby={`${entry.id}-title`}
                aria-hidden={chapter !== index}
                inert={chapter !== index}
                className="absolute top-1/2 w-[89.5%] max-w-[720px] transition-[opacity,transform] duration-200 ease-out lg:top-[54%] lg:w-[52%]"
                style={{
                  opacity: index === chapter ? 1 : 0,
                  color: "#251D19",
                  transform: "translate3d(0, -50%, 0)",
                  pointerEvents: index === chapter ? "auto" : "none",
                }}
              >
                <div className="mb-3 flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.16em] sm:mb-4 sm:text-xs">
                  <span className="inline-grid size-6 place-items-center rounded-full border border-current text-[10px] tabular-nums sm:size-7 sm:text-xs">
                    0{index + 1}
                  </span>
                  <span>{entry.time} {entry.period}</span>
                  <span className="h-px w-5 bg-current" />
                  <span>{entry.name}</span>
                </div>
                <Heading
                  id={`${entry.id}-title`}
                  className="max-w-[700px] text-[clamp(36px,9.6vw,46px)] leading-[0.96] font-semibold tracking-[-0.06em] sm:text-[clamp(48px,6.6vw,64px)] lg:text-[clamp(48px,4.3vw,58px)]"
                >
                  {index === 0 ? (
                    <>We Turn Complex Business Requirements Into <span className="text-[#92301E]">Digital Solutions.</span></>
                  ) : index === 1 ? (
                    <>Modernizing Enterprise Systems for <span className="text-[#704313]">Business Performance.</span></>
                  ) : (
                    <>One Platform to Manage Every <span className="text-[#17533B]">Customer Conversation.</span></>
                  )}
                </Heading>
                <p className="mt-3 max-w-[600px] text-base leading-[1.4] font-medium sm:mt-4 sm:text-lg">
                  {entry.description}
                </p>
                {index === 2 && (
                  <a
                    href="https://inaiwazhi.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="pointer-events-auto mt-3 inline-flex min-h-11 items-center gap-2 rounded-full border border-[#17533B] px-5 text-sm font-bold text-[#17533B] transition-colors hover:bg-[#17533B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17533B]"
                  >
                    Explore Product <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
              </article>
            );
          })}
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute right-[5.25vw] bottom-[132px] hidden text-right lg:block">
          <div className="mb-2 ml-auto h-px w-12 bg-current opacity-45" />
          <div className="text-[10px] font-bold uppercase tracking-[0.18em]">Fold {String(chapter + 1).padStart(2, "0")}</div>
          <div className="mt-1 text-sm font-medium">{current.figure}</div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-[5.25vw]">
          <div className="flex min-h-[76px] items-center justify-between gap-3 border-t border-[#251D19]/25 sm:min-h-[86px]">
            <button
              type="button"
              onClick={moveForward}
              className="pointer-events-auto group flex min-h-11 items-center gap-2 text-xs font-bold sm:gap-3 sm:text-sm"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-full border border-current transition-colors group-hover:bg-[#251D19] group-hover:text-white sm:size-11">
                <ArrowDown size={16} aria-hidden="true" />
              </span>
              <span className="hidden sm:inline">{chapter === 2 ? "View projects" : "Scroll to unfold"}</span>
              <span className="sr-only sm:hidden">{chapter === 2 ? "View projects" : "Go to next chapter"}</span>
            </button>

            <nav aria-label="Story clock: jump to a chapter" className="pointer-events-auto flex items-center gap-1 sm:absolute sm:left-1/2 sm:-translate-x-1/2 sm:gap-3">
              {chapters.map((entry, index) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => jumpTo(index)}
                  aria-label={`${entry.time} ${entry.period}: ${entry.name}`}
                  aria-current={chapter === index ? "location" : undefined}
                  className="group flex min-h-11 min-w-11 flex-col items-center justify-center gap-1.5 text-[10px] font-bold tabular-nums sm:text-xs"
                >
                  <span className={`h-0.5 w-7 rounded-full transition-colors sm:w-12 ${chapter === index ? "bg-[#8D3021]" : "bg-[#251D19]/35 group-hover:bg-[#251D19]"}`} />
                  {entry.time}
                </button>
              ))}
            </nav>

            <button
              type="button"
              aria-pressed={still}
              disabled={reduced}
              onClick={() => setPaused((value) => !value)}
              className="pointer-events-auto flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-current px-3 text-xs font-bold transition-colors hover:bg-[#251D19] hover:text-white disabled:cursor-default disabled:opacity-60 disabled:hover:bg-transparent disabled:hover:text-current sm:px-4 sm:text-sm"
              aria-label={reduced ? "Motion reduced by device preference" : paused ? "Resume motion" : "Pause motion"}
            >
              {still ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
              <span className="hidden sm:inline">{reduced ? "Reduced motion" : paused ? "Resume motion" : "Pause motion"}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
