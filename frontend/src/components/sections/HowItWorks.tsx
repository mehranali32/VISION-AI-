import {
  MessageSquareText,
  WandSparkles,
  Download,
  ArrowRight,
  Sparkles,
  Check,
} from "lucide-react";
import { Link } from "react-router-dom";

const steps = [
  {
    number: "01",
    title: "Describe Your Idea",
    description:
      "Tell Vision AI what you want to create. Enter a simple prompt, describe your story, or start with one of our creative templates.",
    icon: MessageSquareText,
    points: [
      "Simple text prompts",
      "Creative templates",
      "No editing skills needed",
    ],
  },
  {
    number: "02",
    title: "Let AI Create",
    description:
      "Vision AI transforms your idea into a complete video with intelligent scenes, visuals, transitions, and AI-powered audio.",
    icon: WandSparkles,
    points: [
      "AI-generated scenes",
      "Smart visuals",
      "AI voice & audio",
    ],
  },
  {
    number: "03",
    title: "Export & Share",
    description:
      "Preview your creation, make final adjustments, and export your finished video when everything looks perfect.",
    icon: Download,
    points: [
      "Preview your video",
      "Easy customization",
      "Ready to share",
    ],
  },
];

const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      className="relative isolate overflow-hidden bg-linear-to-b from-slate-950 via-slate-900/60 to-slate-950 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      {/* Background Effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-20 -z-10 h-56 w-56 rounded-full bg-violet-600/10 blur-[100px] sm:h-64 sm:w-64 sm:blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-1/4 -z-10 h-56 w-56 rounded-full bg-cyan-500/10 blur-[110px] sm:h-72 sm:w-72 sm:blur-[130px]"
      />

      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14 lg:mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-2 text-xs font-medium text-violet-300 backdrop-blur-xl sm:mb-5 sm:px-4 sm:text-sm">
            <Sparkles className="h-4 w-4" />
            Simple AI Workflow
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
            From Idea to Video
            <span className="mt-1 block bg-linear-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              In Three Simple Steps
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:mt-5 sm:text-base sm:leading-8">
            Creating videos shouldn't be complicated. Give Vision AI your
            idea, let AI handle the creative work, and take your finished
            video wherever you want.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="relative">
          {/* Connecting Line: Desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[16.66%] right-[16.66%] top-16 hidden h-px bg-linear-to-r from-violet-500/10 via-violet-400/50 to-cyan-400/10 lg:block"
          />

          <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-3 lg:gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div key={step.number} className="relative">
                  {/* Connector */}
                  {index < steps.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center justify-center text-violet-400/60 sm:-bottom-6 lg:-bottom-auto lg:-right-6 lg:left-auto lg:top-12 lg:translate-x-0"
                    >
                      <ArrowRight className="hidden h-6 w-6 lg:block" />

                      <div className="h-5 w-px bg-linear-to-b from-violet-400/40 to-transparent sm:h-6 lg:hidden" />
                    </div>
                  )}

                  {/* Step Card */}
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 backdrop-blur-xl transition-all duration-300 hover:border-violet-400/30 hover:bg-violet-500/[0.05] hover:shadow-xl hover:shadow-violet-950/20 sm:rounded-3xl sm:p-7 lg:p-8 lg:hover:-translate-y-2 lg:hover:shadow-2xl">
                    {/* Background Number */}
                    <span
                      aria-hidden="true"
                      className="absolute right-5 top-5 text-4xl font-black text-white/[0.04] transition-colors duration-300 group-hover:text-violet-400/10 sm:right-8 sm:top-8"
                    >
                      {step.number}
                    </span>

                    {/* Icon */}
                    <div className="relative mb-6 flex h-14 w-14 items-center justify-center rounded-xl border border-violet-400/20 bg-linear-to-br from-violet-500/20 to-cyan-500/10 text-violet-300 shadow-lg shadow-violet-950/20 transition-all duration-300 group-hover:scale-105 group-hover:border-violet-400/40 group-hover:text-cyan-300 sm:mb-7 sm:h-16 sm:w-16 sm:rounded-2xl">
                      <Icon
                        aria-hidden="true"
                        className="h-6 w-6 sm:h-7 sm:w-7"
                      />

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -z-10 rounded-2xl bg-violet-500/20 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100"
                      />
                    </div>

                    {/* Step Label */}
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">
                      Step {step.number}
                    </span>

                    {/* Title */}
                    <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-3 flex-1 text-sm leading-7 text-slate-400 sm:mt-4">
                      {step.description}
                    </p>

                    {/* Feature Points */}
                    <div className="mt-6 space-y-3 border-t border-white/10 pt-5 sm:mt-7 sm:pt-6">
                      {step.points.map((point) => (
                        <div
                          key={point}
                          className="flex items-start gap-3 text-sm leading-6 text-slate-300"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-500/10 text-violet-300">
                            <Check className="h-3 w-3" />
                          </span>

                          <span>{point}</span>
                        </div>
                      ))}
                    </div>

                    {/* Bottom Accent */}
                    <div
                      aria-hidden="true"
                      className="absolute bottom-0 left-1/2 h-px w-0 -translate-x-1/2 bg-linear-to-r from-transparent via-violet-400 to-transparent transition-all duration-500 group-hover:w-2/3"
                    />
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex justify-center sm:mt-14 lg:mt-16">
          <Link
            to="/create"
            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-violet-400/20 bg-violet-500/10 px-6 py-3 text-sm font-semibold text-violet-200 backdrop-blur-xl transition-all duration-300 hover:border-violet-400/40 hover:bg-violet-500/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            Try Vision AI
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
