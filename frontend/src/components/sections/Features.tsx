import {
  WandSparkles,
  Video,
  Sparkles,
  Mic2,
  Image,
  Gauge,
  ShieldCheck,
  Download,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    icon: WandSparkles,
    title: "AI Video Generation",
    description:
      "Turn your ideas into engaging videos with powerful AI generation tools.",
    badge: "AI Powered",
  },
  {
    icon: Video,
    title: "Text to Video",
    description:
      "Write a simple prompt and transform your words into a complete video.",
    badge: "Fast",
  },
  {
    icon: Sparkles,
    title: "Smart Editing",
    description:
      "Automatically enhance scenes, transitions, timing, and visual elements.",
    badge: "Smart",
  },
  {
    icon: Mic2,
    title: "AI Voiceovers",
    description:
      "Create natural-sounding voiceovers for your videos with AI-powered voices.",
    badge: "Voice AI",
  },
  {
    icon: Image,
    title: "AI Visuals",
    description:
      "Generate beautiful visuals and creative scenes that match your video idea.",
    badge: "Creative",
  },
  {
    icon: Gauge,
    title: "Fast Generation",
    description:
      "Create videos faster with an optimized AI workflow built for creators.",
    badge: "Quick",
  },
  {
    icon: ShieldCheck,
    title: "Secure Projects",
    description:
      "Keep your videos and projects organized with secure user-based storage.",
    badge: "Secure",
  },
  {
    icon: Download,
    title: "Easy Export",
    description:
      "Export your finished videos and keep your creations ready to share.",
    badge: "Export",
  },
];

const Features = () => {
  return (
    <section
      id="features"
      className="relative isolate overflow-hidden bg-linear-to-b from-slate-950 via-violet-950/10 to-slate-950 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      {/* Background Effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-16 -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-violet-600/15 blur-[100px] sm:h-80 sm:w-80 sm:blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 -z-10 h-56 w-56 rounded-full bg-cyan-500/[0.07] blur-[100px] sm:h-72 sm:w-72"
      />

      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14 lg:mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-2 text-xs font-medium text-violet-300 backdrop-blur-xl sm:mb-5 sm:px-4 sm:text-sm">
            <Sparkles className="h-4 w-4" />
            Powerful AI Features
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
            Everything You Need to
            <span className="mt-1 block bg-linear-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              Create Amazing Videos
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:mt-5 sm:text-base sm:leading-8">
            Vision AI combines powerful artificial intelligence with a simple
            creative workflow so you can turn ideas into professional videos
            without complicated editing.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-violet-500/[0.05] hover:shadow-xl hover:shadow-violet-950/20 sm:p-6 sm:hover:-translate-y-2 sm:hover:shadow-2xl"
              >
                {/* Card Number */}
                <span className="absolute right-5 top-5 text-xs font-semibold tracking-wider text-slate-700 transition-colors duration-300 group-hover:text-violet-400/60">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Icon */}
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-violet-400/20 bg-linear-to-br from-violet-500/20 to-cyan-500/10 text-violet-300 transition-all duration-300 group-hover:scale-105 group-hover:border-violet-400/40 group-hover:text-cyan-300 sm:mb-6 sm:h-14 sm:w-14 sm:rounded-2xl">
                  <Icon
                    aria-hidden="true"
                    className="h-5 w-5 sm:h-6 sm:w-6"
                  />
                </div>

                {/* Badge */}
                <span className="mb-3 inline-flex w-fit items-center rounded-full border border-cyan-400/10 bg-cyan-400/[0.05] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
                  {feature.badge}
                </span>

                {/* Title */}
                <h3 className="text-base font-semibold text-white transition-colors duration-300 group-hover:text-violet-200 sm:text-lg">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-400">
                  {feature.description}
                </p>

                {/* Decorative Bottom Glow */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-1/2 h-px w-0 -translate-x-1/2 bg-linear-to-r from-transparent via-violet-400 to-transparent transition-all duration-500 group-hover:w-2/3"
                />
              </article>
            );
          })}
        </div>

        {/* Bottom Highlight */}
        <div className="relative mt-10 overflow-hidden rounded-2xl border border-violet-400/15 bg-linear-to-r from-violet-500/[0.08] via-white/[0.025] to-cyan-500/[0.08] p-5 backdrop-blur-xl sm:mt-14 sm:rounded-3xl sm:p-8 lg:mt-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-cyan-500/[0.08] blur-3xl"
          />

          <div className="relative flex flex-col items-start justify-between gap-5 sm:gap-6 md:flex-row md:items-center">
            <div className="text-left">
              <div className="mb-2 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-violet-300" />

                <p className="text-lg font-semibold text-white sm:text-xl">
                  Your creativity. Powered by AI.
                </p>
              </div>

              <p className="max-w-xl text-sm leading-6 text-slate-400 sm:leading-7">
                Everything is designed to help you move from idea to video
                faster, with less effort and more creative freedom.
              </p>
            </div>

            <Link
              to="/create"
              className="group inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-linear-to-r from-violet-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-950/30 transition-all duration-300 hover:shadow-xl hover:shadow-violet-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:w-auto sm:px-6"
            >
              Start Creating

              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
