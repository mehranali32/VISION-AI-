import {
  ArrowRight,
  Check,
  Sparkles,
  WandSparkles,
  Play,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";

const trustPoints = [
  "Easy to start",
  "AI-powered workflow",
  "Create anytime",
];

const FinalCTA = () => {
  return (
    <section
      id="final-cta"
      className="relative isolate overflow-hidden bg-linear-to-b from-slate-950 via-violet-950/30 to-slate-950 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      {/* Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/15 blur-[100px] sm:h-96 sm:w-96 sm:blur-[140px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 -z-10 h-64 w-64 rounded-full bg-cyan-500/10 blur-[100px] sm:h-72 sm:w-72 sm:blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 -z-10 h-64 w-64 rounded-full bg-fuchsia-500/10 blur-[100px] sm:h-72 sm:w-72 sm:blur-[120px]"
      />

      <div className="mx-auto max-w-6xl">
        {/* Main CTA Card */}
        <div className="relative overflow-hidden rounded-3xl border border-violet-400/20 bg-linear-to-br from-violet-950/40 via-slate-900/80 to-cyan-950/30 px-5 py-10 text-center shadow-2xl shadow-violet-950/30 backdrop-blur-2xl sm:rounded-[2rem] sm:px-8 sm:py-14 md:px-12 lg:px-16 lg:py-20">
          {/* Decorative Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
          >
            <div
              className="h-full w-full"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
          </div>

          {/* Top Badge */}
          <div className="relative mb-5 inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-2 text-xs font-medium text-violet-300 backdrop-blur-xl sm:mb-6 sm:px-4 sm:text-sm">
            <Sparkles className="h-4 w-4 shrink-0" />
            Your Next Video Starts Here
          </div>

          {/* Heading */}
          <h2 className="relative mx-auto max-w-4xl text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
            Turn Your Ideas Into
            <span className="mt-1 block bg-linear-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              Videos With AI
            </span>
          </h2>

          {/* Description */}
          <p className="relative mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:mt-6 sm:text-base sm:leading-8">
            Stop staring at a blank timeline. Give Vision AI your idea and
            start creating engaging videos with the power of artificial
            intelligence.
          </p>

          {/* CTA Buttons */}
          <div className="relative mt-7 flex flex-col items-stretch justify-center gap-3 sm:mt-8 sm:flex-row sm:items-center">
            <Link
              to="/create"
              className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-violet-600 to-cyan-500 px-5 py-3.5 text-sm font-bold text-white shadow-xl shadow-violet-950/40 transition-all duration-300 hover:shadow-violet-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:w-auto sm:px-7 sm:hover:-translate-y-1 sm:hover:scale-[1.02]"
            >
              <WandSparkles className="h-4 w-4 shrink-0" />
              Start Creating Free
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <a
              href="#templates"
              className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-xl transition-all duration-300 hover:border-violet-400/30 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 sm:w-auto sm:px-7 sm:hover:-translate-y-1"
            >
              <Play className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:scale-110" />
              Explore Templates
            </a>
          </div>

          {/* Trust Points */}
          <div className="relative mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 sm:mt-8 sm:gap-x-6">
            {trustPoints.map((point) => (
              <div
                key={point}
                className="flex items-center gap-2 text-xs text-slate-400 sm:text-sm"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-400">
                  <Check className="h-3 w-3" />
                </span>

                {point}
              </div>
            ))}
          </div>

          {/* Floating AI Icon */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-6 top-8 hidden h-14 w-14 rotate-12 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/10 text-violet-300 shadow-xl backdrop-blur-xl lg:flex"
          >
            <Zap className="h-6 w-6" />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-6 hidden h-12 w-12 -rotate-12 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-500/10 text-cyan-300 shadow-xl backdrop-blur-xl lg:flex"
          >
            <Sparkles className="h-5 w-5" />
          </div>
        </div>

        {/* Bottom Message */}
        <div className="mt-6 flex items-center justify-center gap-2 px-2 text-center text-xs leading-5 text-slate-500 sm:mt-8 sm:text-sm">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-violet-400/60" />
          <span>Build something worth watching with Vision AI.</span>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
