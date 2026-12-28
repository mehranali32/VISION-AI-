import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  Clapperboard,
  Film,
  Pause,
  Play,
  Sparkles,
  Zap,
} from "lucide-react";

function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [previewActive, setPreviewActive] = useState(false);

  const trustPoints = [
    "Simple text prompts",
    "Creative templates",
    "No editing skills needed",
  ];

  const stats = [
    { value: "10x", label: "Faster Creation" },
    { value: "AI", label: "Powered Tools" },
    { value: "4K", label: "Video Quality" },
    { value: "∞", label: "Creative Ideas" },
  ];

  const togglePreview = async () => {
    const video = videoRef.current;

    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
        setPreviewActive(true);
      } catch {
        setPreviewActive(false);
      }
    } else {
      video.pause();
      setPreviewActive(false);
    }
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#030712] px-4 pb-16 pt-28 text-white sm:px-6 sm:pb-20 sm:pt-32 lg:px-8 lg:pt-36">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-600/20 blur-[110px] sm:h-96 sm:w-96" />
        <div className="absolute -left-40 top-1/3 h-72 w-72 rounded-full bg-fuchsia-600/10 blur-[100px]" />
        <div className="absolute -right-40 top-1/2 h-72 w-72 rounded-full bg-cyan-500/10 blur-[100px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.07),transparent_65%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Hero Content */}
        <div className="mx-auto max-w-5xl text-center">
          {/* Badge */}
          <div className="mb-6 flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-2 text-[10px] font-semibold tracking-wide text-violet-200 shadow-lg shadow-violet-950/10 backdrop-blur-xl sm:px-4 sm:text-xs">
              <Sparkles className="h-3.5 w-3.5 text-violet-300" />
              AI-POWERED VIDEO CREATION
              <span className="hidden h-1 w-1 rounded-full bg-violet-400 sm:block" />
              <span className="hidden text-white/50 sm:block">
                Your ideas, reimagined
              </span>
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
            Turn Your Ideas Into{" "}
            <span className="bg-linear-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              Amazing Videos
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-300/70 sm:text-base lg:text-lg">
            Transform simple text prompts, images, and scripts into
            extraordinary video concepts. Create, explore, and bring your
            imagination to life with VisionAI Studio.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Link
              to="/create"
              className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-linear-to-r from-violet-600 via-purple-600 to-cyan-500 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-violet-950/40 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#030712] sm:w-auto sm:px-7"
            >
              <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <Sparkles className="relative h-4 w-4" />
              <span className="relative">Start Creating</span>
              <ArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              to="/templates"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white/80 backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-violet-400/30 hover:bg-violet-500/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:w-auto sm:px-7"
            >
              <Clapperboard className="h-4 w-4 text-cyan-300" />
              Explore Templates
            </Link>
          </div>

          {/* Trust Points */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-[11px] text-slate-300/60 sm:text-xs">
            {trustPoints.map((point) => (
              <span key={point} className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                {point}
              </span>
            ))}
          </div>
        </div>

        {/* VisionAI Video Preview */}
        <div className="relative mx-auto mt-14 max-w-6xl sm:mt-16 lg:mt-20">
          {/* Outer Glow */}
          <div className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-linear-to-r from-violet-600/25 via-fuchsia-500/15 to-cyan-500/25 blur-2xl sm:-inset-5" />

          <div className="relative rounded-2xl border border-white/10 bg-slate-900/70 p-1.5 shadow-2xl shadow-black/50 backdrop-blur-2xl sm:rounded-3xl sm:p-2">
            {/* Browser Header */}
            <div className="flex h-9 items-center gap-1.5 border-b border-white/10 px-3 sm:h-11 sm:px-4">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />

              <div className="mx-auto hidden h-5 w-2/5 items-center justify-center gap-2 rounded-md border border-white/5 bg-white/[0.03] sm:flex">
                <span className="h-1 w-1 rounded-full bg-emerald-400" />
                <span className="text-[9px] text-white/40">
                  visionai.studio / preview
                </span>
              </div>

              <div className="ml-auto flex items-center gap-1.5 text-[10px] text-white/40 sm:hidden">
                <Sparkles className="h-3 w-3" />
                VisionAI
              </div>
            </div>

            {/* Video Canvas */}
            <div className="relative aspect-video overflow-hidden rounded-xl bg-[#080d20] sm:rounded-2xl">
              {/* Decorative fallback background */}
              <div className="absolute inset-0 bg-linear-to-br from-violet-950 via-[#11152f] to-cyan-950" />

              <div className="absolute -left-[5%] top-[8%] h-2/3 w-1/2 rounded-full bg-violet-500/25 blur-[60px] sm:blur-[100px]" />
              <div className="absolute -bottom-[10%] -right-[5%] h-2/3 w-1/2 rounded-full bg-cyan-400/20 blur-[60px] sm:blur-[100px]" />

              {/* Replace the video file later with your finished showcase */}
              <video
                ref={videoRef}
                className="absolute inset-0 z-10 h-full w-full object-cover"
                poster="/visionai-poster.jpg"
                preload="metadata"
                playsInline
                controls={false}
                onPlay={() => setPreviewActive(true)}
                onPause={() => setPreviewActive(false)}
                onEnded={() => setPreviewActive(false)}
                aria-label="VisionAI Studio promotional video"
              >
                <source
                  src="/visionai-showreel.mp4"
                  type="video/mp4"
                />
                Your browser does not support HTML video.
              </video>

              {/* Dark Overlay */}
              <div className="pointer-events-none absolute inset-0 z-20 bg-linear-to-t from-[#030712]/80 via-black/10 to-black/20" />

              {/* Decorative Light Lines */}
              <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
                <div className="absolute left-[15%] top-0 h-full w-px rotate-[25deg] bg-linear-to-b from-transparent via-violet-300/20 to-transparent" />
                <div className="absolute right-[22%] top-0 h-full w-px -rotate-[25deg] bg-linear-to-b from-transparent via-cyan-300/20 to-transparent" />
                <div className="absolute bottom-[24%] left-0 h-px w-full bg-linear-to-r from-transparent via-white/10 to-transparent" />
              </div>

              {/* Top Badge */}
              <div className="absolute left-3 top-3 z-30 flex items-center gap-2 rounded-lg border border-white/10 bg-black/30 px-2.5 py-1.5 text-[9px] font-semibold backdrop-blur-xl sm:left-5 sm:top-5 sm:px-3 sm:py-2 sm:text-xs">
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-linear-to-br from-violet-500 to-cyan-500 sm:h-6 sm:w-6">
                  <Sparkles className="h-3 w-3" />
                </span>
                VisionAI Studio Preview
              </div>

              {/* Play / Pause */}
              <div className="absolute inset-0 z-30 flex flex-col items-center justify-center px-4 text-center">
                <button
                  type="button"
                  onClick={togglePreview}
                  aria-label={
                    previewActive
                      ? "Pause VisionAI promotional video"
                      : "Play VisionAI promotional video"
                  }
                  aria-pressed={previewActive}
                  className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white shadow-2xl shadow-violet-950/40 backdrop-blur-xl transition duration-300 hover:scale-110 hover:border-violet-300/50 hover:bg-black/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 sm:h-20 sm:w-20"
                >
                  {previewActive ? (
                    <Pause className="h-5 w-5 fill-white sm:h-7 sm:w-7" />
                  ) : (
                    <Play className="ml-1 h-5 w-5 fill-white sm:h-7 sm:w-7" />
                  )}
                </button>

                <p className="mt-4 text-[10px] font-medium text-white/65 sm:text-xs">
                  {previewActive
                    ? "Playing VisionAI showcase"
                    : "Watch the VisionAI experience"}
                </p>
              </div>

              {/* Bottom Overlay */}
              <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-30 flex items-end justify-between gap-3 sm:bottom-5 sm:left-5 sm:right-5">
                <div className="min-w-0">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-violet-200/80 sm:text-[10px]">
                    VisionAI Studio
                  </p>
                  <p className="mt-1 text-sm font-bold tracking-tight sm:text-xl md:text-2xl">
                    Create Beyond Imagination
                  </p>
                  <p className="mt-1 hidden text-xs text-white/60 sm:block">
                    Your next creative idea starts here.
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-black/30 px-2.5 py-1.5 text-[9px] font-semibold text-white/80 backdrop-blur-xl sm:px-3 sm:py-2 sm:text-xs">
                  <Film className="h-3.5 w-3.5 text-cyan-300" />
                  VIDEO PREVIEW
                </div>
              </div>
            </div>
          </div>

          {/* Floating Feature Cards */}
          <div className="absolute -bottom-6 left-4 hidden rounded-xl border border-white/10 bg-[#080d1b]/95 px-4 py-3 shadow-xl shadow-black/30 backdrop-blur-xl md:block lg:left-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/10 bg-violet-500/10">
                <Zap className="h-4 w-4 text-violet-300" />
              </div>
              <div>
                <p className="text-xs font-bold">AI-Powered Tools</p>
                <p className="mt-1 text-[10px] text-white/40">
                  Made for creativity
                </p>
              </div>
            </div>
          </div>

          <div className="absolute -right-2 -top-6 hidden rounded-xl border border-white/10 bg-[#080d1b]/95 px-4 py-3 shadow-xl shadow-black/30 backdrop-blur-xl md:block lg:-right-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/10 bg-cyan-500/10">
                <Clapperboard className="h-4 w-4 text-cyan-300" />
              </div>
              <div>
                <p className="text-xs font-bold">Creative Templates</p>
                <p className="mt-1 text-[10px] text-white/40">
                  Start with an idea
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-xl shadow-black/10 backdrop-blur-xl sm:mt-20 sm:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`p-5 text-center transition-colors duration-300 hover:bg-white/[0.04] sm:p-6 ${
                index < 2 ? "border-b border-white/10 sm:border-b-0" : ""
              } ${
                index % 2 === 0 ? "border-r border-white/10" : ""
              } ${
                index < 3 ? "sm:border-r sm:border-white/10" : "sm:border-r-0"
              }`}
            >
              <p className="bg-linear-to-r from-white to-slate-300 bg-clip-text text-2xl font-black text-transparent sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-[10px] text-slate-300/50 sm:text-xs">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Message */}
        <p className="mt-8 text-center text-[10px] text-white/30 sm:text-xs">
          Your imagination is the limit. Start creating with VisionAI.
        </p>
      </div>
    </section>
  );
}

export default Hero;