import {
  BrainCircuit,
  Clock3,
  Palette,
  Layers3,
  Zap,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Play,
} from "lucide-react";
import { Link } from "react-router-dom";

const benefits = [
  {
    icon: BrainCircuit,
    title: "AI That Understands Your Idea",
    description:
      "Turn simple prompts into structured video concepts and bring your ideas to life.",
  },
  {
    icon: Clock3,
    title: "Save Hours of Editing",
    description:
      "Simplify scene planning, visual selection, transitions, and your creative workflow.",
  },
  {
    icon: Palette,
    title: "Creative Freedom",
    description:
      "Explore different styles, formats, and storytelling ideas without starting from scratch.",
  },
  {
    icon: Layers3,
    title: "Everything in One Workspace",
    description:
      "Create, preview, and organize your video projects in one convenient place.",
  },
];

const stats = [
  { value: "AI", label: "Creative Tools" },
  { value: "1", label: "Unified Workspace" },
  { value: "24/7", label: "Create Anytime" },
];

const WhyVisionAI = () => {
  return (
    <section
      id="why-vision-ai"
      className="relative overflow-hidden bg-[#08080d] px-4 py-14 text-white sm:px-6 sm:py-18 lg:px-8 lg:py-20"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-32 top-32 h-64 w-64 rounded-full bg-violet-600/15 blur-[110px]" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-64 w-64 rounded-full bg-cyan-500/10 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/[0.08] px-3.5 py-1.5 text-xs font-medium text-violet-300">
            <Sparkles size={14} />
            The Vision AI Difference
          </div>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Create More.
            <span className="mt-1 block bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              Worry Less.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-400 sm:text-base sm:leading-7">
            Turn your imagination into video concepts with an AI-powered
            creative workspace designed to keep things simple.
          </p>
        </div>

        {/* Main layout */}
        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          {/* Benefits */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.title}
                  className="group rounded-xl border border-white/[0.08] bg-white/[0.025] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400/30 hover:bg-violet-500/[0.045] sm:p-4.5"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/15 bg-gradient-to-br from-violet-500/20 to-cyan-500/10 text-violet-300 transition-colors group-hover:text-cyan-300">
                      <Icon size={19} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold leading-5 text-white sm:text-base">
                          {benefit.title}
                        </h3>

                        <span className="pt-0.5 text-[10px] font-semibold tracking-wider text-slate-600">
                          0{index + 1}
                        </span>
                      </div>

                      <p className="mt-1.5 text-xs leading-5 text-slate-400 sm:text-sm sm:leading-6">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Compact AI workspace preview */}
          <div className="relative mx-auto w-full max-w-2xl lg:max-w-none">
            <div className="absolute inset-8 rounded-3xl bg-violet-500/15 blur-[70px]" />

            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#101019] p-3 shadow-2xl shadow-violet-950/20 sm:p-5">
              {/* Window header */}
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-red-400/80" />
                  <span className="h-2 w-2 rounded-full bg-yellow-400/80" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                </div>

                <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400 sm:text-xs">
                  <Sparkles size={13} className="text-violet-400" />
                  Vision AI Studio
                </div>

                <span className="rounded-md border border-emerald-400/15 bg-emerald-400/[0.07] px-2 py-1 text-[9px] text-emerald-300">
                  STUDIO
                </span>
              </div>

              {/* Prompt card */}
              <div className="mt-4 rounded-xl border border-white/[0.08] bg-black/20 p-3.5 sm:p-4">
                <div className="mb-3 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/15 text-violet-300">
                    <BrainCircuit size={17} />
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-white sm:text-sm">
                      Your creative idea
                    </p>
                    <p className="text-[10px] text-slate-500">
                      Text-to-video workspace
                    </p>
                  </div>

                  <Sparkles size={15} className="ml-auto text-cyan-300" />
                </div>

                <p className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-3 text-xs leading-5 text-slate-400 sm:text-sm">
                  "A cinematic journey through a futuristic city, glowing
                  neon lights and atmospheric visuals..."
                </p>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-[10px] text-slate-500">
                    <Clock3 size={12} />
                    Short-form video
                  </span>

                  <span className="flex items-center gap-1.5 rounded-lg bg-violet-500/10 px-2.5 py-1.5 text-[10px] font-medium text-violet-300">
                    <Zap size={12} />
                    AI-assisted
                  </span>
                </div>
              </div>

              {/* Visual scene previews */}
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="group relative aspect-[5/3] overflow-hidden rounded-xl border border-white/[0.08] bg-gradient-to-br from-violet-950 via-slate-800 to-cyan-950">
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 via-transparent to-cyan-500/20 transition-opacity group-hover:opacity-60" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-md">
                      <Play size={15} fill="currentColor" />
                    </div>
                  </div>
                  <span className="absolute bottom-2 left-2 rounded-md bg-black/50 px-2 py-1 text-[9px] text-slate-200 backdrop-blur-md">
                    SCENE 01
                  </span>
                </div>

                <div className="group relative aspect-[5/3] overflow-hidden rounded-xl border border-white/[0.08] bg-gradient-to-br from-cyan-950 via-indigo-950 to-fuchsia-950">
                  <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400/15 via-transparent to-fuchsia-500/20 transition-opacity group-hover:opacity-60" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-md">
                      <Play size={15} fill="currentColor" />
                    </div>
                  </div>
                  <span className="absolute bottom-2 left-2 rounded-md bg-black/50 px-2 py-1 text-[9px] text-slate-200 backdrop-blur-md">
                    SCENE 02
                  </span>
                </div>
              </div>

              {/* Tools */}
              <div className="mt-3 grid grid-cols-3 gap-2">
                {[
                  { label: "Visuals", icon: Palette },
                  { label: "Voice", icon: BrainCircuit },
                  { label: "Motion", icon: Zap },
                ].map(({ label, icon: Icon }) => (
                  <div
                    key={label}
                    className="flex items-center justify-center gap-1.5 rounded-lg border border-white/[0.06] bg-white/[0.025] py-2.5 text-[10px] text-slate-400 sm:text-xs"
                  >
                    <Icon size={12} className="text-cyan-300" />
                    {label}
                    <CheckCircle2
                      size={11}
                      className="text-emerald-400"
                    />
                  </div>
                ))}
              </div>

              {/* Workspace footer */}
              <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-violet-400/10 bg-violet-500/[0.04] px-3 py-3">
                <div className="flex min-w-0 items-center gap-2">
                  <ShieldCheck
                    size={16}
                    className="shrink-0 text-cyan-300"
                  />
                  <span className="truncate text-[10px] text-slate-400 sm:text-xs">
                    Your creative workspace
                  </span>
                </div>

                <span className="shrink-0 rounded-full border border-emerald-400/15 bg-emerald-400/[0.07] px-2 py-1 text-[9px] font-medium text-emerald-300">
                  Ready to create
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-10 grid grid-cols-3 divide-x divide-white/[0.08] overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] sm:mt-12">
          {stats.map((stat) => (
            <div key={stat.label} className="px-2 py-5 text-center sm:py-6">
              <p className="bg-gradient-to-r from-violet-400 to-cyan-300 bg-clip-text text-2xl font-bold text-transparent sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-[9px] leading-4 text-slate-500 sm:text-xs">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-8 flex justify-center">
          <Link
            to="/create"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-950/25 transition duration-300 hover:-translate-y-0.5 hover:shadow-violet-500/20"
          >
            Create With Vision AI
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WhyVisionAI;