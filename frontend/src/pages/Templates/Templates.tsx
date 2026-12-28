import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Clapperboard,
  Clock3,
  Film,
  GraduationCap,
  Image as ImageIcon,
  Megaphone,
  Play,
  Search,
  Sparkles,
  WandSparkles,
  X,
  Zap,
  Youtube,
} from "lucide-react";

type Template = {
  id: number;
  title: string;
  category: string;
  description: string;
  duration: string;
  ratio: string;
  image: string;
  featured: boolean;
  icon: typeof Film;
  accent: string;
};

type CategoryData = {
  icon: typeof Film;
  ratio: string;
  duration: string[];
  description: string;
  images: string[];
  titles: string[];
  accent: string;
};

const categories = [
  "All",
  "Trending",
  "Social Media",
  "YouTube",
  "Marketing",
  "Business",
  "Cinematic",
  "Education",
];

const photo = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;

const categoryData: Record<string, CategoryData> = {
  "Social Media": {
    icon: ImageIcon,
    ratio: "9:16",
    duration: ["15 sec", "30 sec", "45 sec"],
    description:
      "Create scroll-stopping vertical content for Reels, Shorts, stories, and social campaigns.",
    images: [
      photo("photo-1611162617474-5b21e879e113"),
      photo("photo-1611162616305-c69b3fa7fbe0"),
      photo("photo-1611262588024-d12430b98920"),
      photo("photo-1516321318423-f06f85e504b3"),
    ],
    titles: [
      "Instagram Reel",
      "Viral Short",
      "Product Reel",
      "Daily Vlog",
      "Travel Story",
      "Fashion Reel",
      "Fitness Motivation",
      "Podcast Clip",
      "Food Reel",
      "Story Advertisement",
    ],
    accent: "from-pink-500 to-violet-500",
  },

  YouTube: {
    icon: Youtube,
    ratio: "16:9",
    duration: ["30 sec", "60 sec", "90 sec"],
    description:
      "Build engaging YouTube videos, channel intros, tutorials, and Shorts with a clear visual style.",
    images: [
      photo("photo-1492619375914-88005aa9e8fb"),
      photo("photo-1536240478700-b869070f9279"),
      photo("photo-1574717024653-61fd2cf4d44d"),
      photo("photo-1492691527719-9d1e07e534b4"),
    ],
    titles: [
      "YouTube Channel Intro",
      "YouTube Shorts",
      "Gaming Highlights",
      "Tutorial Video",
      "Tech Review",
      "Documentary Intro",
      "Reaction Video",
      "Channel Outro",
      "Unboxing Video",
      "Educational YouTube",
    ],
    accent: "from-red-500 to-orange-500",
  },

  Marketing: {
    icon: Megaphone,
    ratio: "16:9",
    duration: ["15 sec", "30 sec", "60 sec"],
    description:
      "Present products and services with promotional visuals, clear messaging, and attention-grabbing scenes.",
    images: [
      photo("photo-1460925895917-afdab827c52f"),
      photo("photo-1523275335684-37898b6baf30"),
      photo("photo-1542291026-7eec264c27ff"),
      photo("photo-1556742049-0cfed4f6a45d"),
    ],
    titles: [
      "Product Showcase",
      "Luxury Brand Promo",
      "New Product Launch",
      "Flash Sale Ad",
      "E-commerce Promo",
      "App Promotion",
      "Brand Awareness",
      "Customer Testimonial",
      "Seasonal Campaign",
      "Service Advertisement",
    ],
    accent: "from-orange-400 to-pink-500",
  },

  Business: {
    icon: BriefcaseBusiness,
    ratio: "16:9",
    duration: ["30 sec", "60 sec", "90 sec"],
    description:
      "Communicate business ideas professionally with polished company presentations and clear storytelling.",
    images: [
      photo("photo-1497366754035-f200968a6e72"),
      photo("photo-1521737711867-e3b97375f902"),
      photo("photo-1552664730-d307ca884978"),
      photo("photo-1556761175-b413da4baf72"),
    ],
    titles: [
      "Company Introduction",
      "Startup Pitch",
      "Business Presentation",
      "Corporate Overview",
      "Team Introduction",
      "Investor Pitch",
      "Service Explainer",
      "Real Estate Showcase",
      "Recruitment Video",
      "Business Case Study",
    ],
    accent: "from-cyan-400 to-blue-500",
  },

  Cinematic: {
    icon: Clapperboard,
    ratio: "16:9",
    duration: ["30 sec", "60 sec", "90 sec"],
    description:
      "Turn creative ideas into cinematic stories with atmospheric imagery, dramatic pacing, and a film-inspired look.",
    images: [
      photo("photo-1478720568477-152d9b164e26"),
      photo("photo-1485846234645-a62644f84728"),
      photo("photo-1500530855697-b586d89ba3ee"),
      photo("photo-1518837695005-2083093ee35b"),
    ],
    titles: [
      "Cinematic Story",
      "Epic Movie Trailer",
      "Travel Cinematic",
      "Nature Film",
      "Adventure Sequence",
      "Dreamy Visual Story",
      "Mystery Teaser",
      "Sci-Fi Concept",
      "Emotional Story",
      "Cinematic Opener",
    ],
    accent: "from-violet-500 to-indigo-500",
  },

  Education: {
    icon: GraduationCap,
    ratio: "16:9",
    duration: ["30 sec", "60 sec", "90 sec"],
    description:
      "Explain lessons and complex ideas with structured visuals, simple scenes, and engaging educational storytelling.",
    images: [
      photo("photo-1503676260728-1c00da094a0b"),
      photo("photo-1516321318423-f06f85e504b3"),
      photo("photo-1434030216411-0b793f4b4173"),
      photo("photo-1509062522246-3755977927d7"),
    ],
    titles: [
      "Science Explainer",
      "History Lesson",
      "Study Tips",
      "Online Course Intro",
      "Math Tutorial",
      "Language Learning",
      "How It Works",
      "Student Presentation",
      "Quick Fact Video",
      "Training Lesson",
    ],
    accent: "from-emerald-400 to-cyan-500",
  },
};

const templates: Template[] = Object.entries(categoryData).flatMap(
  ([category, data], categoryIndex) =>
    data.titles.map((title, index) => ({
      id: categoryIndex * 10 + index + 1,
      title,
      category,
      description: `${data.description} Template: ${title}.`,
      duration: data.duration[index % data.duration.length],
      ratio: data.ratio,
      image: data.images[index % data.images.length],
      featured: index < 2,
      icon: data.icon,
      accent: data.accent,
    })),
);

function Templates() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTemplate, setSelectedTemplate] =
    useState<Template | null>(null);
  const [visibleCount, setVisibleCount] = useState(12);

  const filteredTemplates = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    return templates.filter((template) => {
      const matchesCategory =
        activeCategory === "All" ||
        (activeCategory === "Trending"
          ? template.featured
          : template.category === activeCategory);

      const matchesSearch =
        !query ||
        template.title.toLowerCase().includes(query) ||
        template.category.toLowerCase().includes(query) ||
        template.description.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const visibleTemplates = filteredTemplates.slice(0, visibleCount);

  const selectCategory = (category: string) => {
    setActiveCategory(category);
    setVisibleCount(12);
  };

  const clearFilters = () => {
    setSearchQuery("");
    setActiveCategory("All");
    setVisibleCount(12);
  };

  const createLink = (template: Template) =>
    `/create?template=${encodeURIComponent(template.title)}&category=${encodeURIComponent(template.category)}&ratio=${encodeURIComponent(template.ratio)}&duration=${encodeURIComponent(template.duration)}`;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#08080d] px-4 pb-16 pt-24 text-white sm:px-6 sm:pb-20 lg:px-8">
      {/* Background glows */}
      <div className="pointer-events-none absolute -left-32 top-40 h-72 w-72 rounded-full bg-violet-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 top-[38rem] h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Compact hero */}
        <section className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/[0.08] px-3.5 py-1.5 text-xs font-medium text-violet-200">
            <WandSparkles size={14} />
            Vision AI Template Studio
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Find your next
            <span className="mt-1 block bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
              video style
            </span>
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-400 sm:text-base sm:leading-7">
            Discover creative starting points for your videos. Choose a
            style, preview the details, and make it your own.
          </p>

          {/* Search */}
          <div className="mx-auto mt-6 flex max-w-xl items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 transition focus-within:border-violet-400/40 focus-within:bg-white/[0.05]">
            <Search size={17} className="shrink-0 text-slate-500" />

            <input
              type="search"
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setVisibleCount(12);
              }}
              placeholder="Search templates or categories..."
              aria-label="Search templates"
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setVisibleCount(12);
                }}
                aria-label="Clear search"
                className="shrink-0 text-slate-500 transition hover:text-white"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {/* Compact highlights */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {[
              { label: "60 templates", icon: Film },
              { label: "6 categories", icon: Sparkles },
              { label: "Quick previews", icon: Zap },
            ].map(({ label, icon: Icon }) => (
              <div
                key={label}
                className="flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1.5 text-[11px] text-slate-400"
              >
                <Icon size={12} className="text-violet-300" />
                {label}
              </div>
            ))}
          </div>
        </section>

        {/* Category filters */}
        <section className="mt-9">
          <div className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((category) => {
              const active = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => selectCategory(category)}
                  className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 sm:text-sm ${
                    active
                      ? "border-violet-400/40 bg-violet-500/15 text-white shadow-[0_0_20px_rgba(139,92,246,0.1)]"
                      : "border-white/[0.08] bg-white/[0.025] text-slate-400 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  {category}
                  {category === "Trending" && (
                    <Zap
                      size={12}
                      className="ml-1.5 inline text-amber-300"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Collection heading */}
        <section className="mb-4 mt-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-violet-300">
              Explore the collection
            </p>

            <h2 className="text-xl font-bold sm:text-2xl">
              {activeCategory === "All" ? "All Templates" : activeCategory}
            </h2>

            <p className="mt-1.5 text-xs text-slate-500 sm:text-sm">
              Showing {visibleTemplates.length} of {filteredTemplates.length}{" "}
              templates
            </p>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Sparkles size={14} className="text-violet-300" />
            Click any card to preview
          </div>
        </section>

        {/* Template grid */}
        {visibleTemplates.length > 0 ? (
          <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            {visibleTemplates.map((template) => {
              const Icon = template.icon;

              return (
                <article
                  key={template.id}
                  className="group min-w-0 overflow-hidden rounded-xl border border-white/[0.08] bg-[#101017] transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/35 hover:shadow-[0_12px_35px_rgba(139,92,246,0.1)]"
                >
                  {/* Thumbnail */}
                  <button
                    type="button"
                    onClick={() => setSelectedTemplate(template)}
                    aria-label={`Preview ${template.title}`}
                    className="relative block aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-violet-950 via-slate-900 to-cyan-950 text-left"
                  >
                    <img
                      src={template.image}
                      alt={`${template.title} template preview`}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-black/15" />

                    {template.featured && (
                      <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-md border border-white/15 bg-black/45 px-2 py-1 text-[9px] font-semibold text-white backdrop-blur-md">
                        <Sparkles size={10} className="text-amber-300" />
                        POPULAR
                      </span>
                    )}

                    <span className="absolute bottom-2 left-2 rounded-md border border-white/15 bg-black/45 px-2 py-1 text-[9px] text-white/90 backdrop-blur-md">
                      {template.ratio}
                    </span>

                    <span className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition sm:h-8 sm:w-8 sm:opacity-0 sm:group-hover:opacity-100">
                      <Play size={13} fill="currentColor" />
                    </span>
                  </button>

                  {/* Card details */}
                  <div className="p-3 sm:p-3.5">
                    <p className="mb-1 truncate text-[10px] font-medium text-violet-300 sm:text-[11px]">
                      {template.category}
                    </p>

                    <h3 className="truncate text-xs font-semibold text-white sm:text-sm">
                      {template.title}
                    </h3>

                    <div className="mt-2.5 flex items-center justify-between gap-1 border-t border-white/[0.07] pt-2.5">
                      <span className="flex items-center gap-1 text-[9px] text-slate-500 sm:text-[11px]">
                        <Clock3 size={11} />
                        {template.duration}
                      </span>

                      <span className="text-[9px] text-slate-500 sm:text-[11px]">
                        <Film size={11} className="mr-1 inline" />
                        {template.ratio}
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-[1fr_auto] gap-2">
                      <Link
                        to={createLink(template)}
                        className={`flex min-w-0 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r ${template.accent} px-2 py-2.5 text-[10px] font-semibold text-white transition hover:brightness-110 sm:text-xs`}
                      >
                        <span className="truncate">Use Template</span>
                        <ArrowRight size={12} className="shrink-0" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => setSelectedTemplate(template)}
                        aria-label={`View ${template.title} details`}
                        className="flex items-center justify-center rounded-lg border border-white/10 bg-white/[0.035] px-2.5 text-slate-400 transition hover:border-violet-400/30 hover:bg-violet-500/10 hover:text-white"
                      >
                        <ImageIcon size={14} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        ) : (
          <section className="rounded-2xl border border-dashed border-white/10 px-5 py-14 text-center">
            <Search size={25} className="mx-auto mb-3 text-slate-600" />

            <h3 className="text-base font-semibold text-white">
              No templates found
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Try another search or choose a different category.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 rounded-lg border border-white/10 px-4 py-2 text-xs font-medium text-violet-300 transition hover:bg-white/[0.05]"
            >
              Clear filters
            </button>
          </section>
        )}

        {/* Load more */}
        {visibleCount < filteredTemplates.length && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((count) => count + 12)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-5 py-2.5 text-sm font-medium text-slate-300 transition hover:border-violet-400/35 hover:bg-violet-500/[0.08] hover:text-white"
            >
              Load more templates
              <ChevronDown size={15} />
            </button>
          </div>
        )}

        {/* Bottom CTA */}
        <section className="relative mt-12 overflow-hidden rounded-2xl border border-violet-400/15 bg-gradient-to-br from-violet-950/70 via-[#11101c] to-cyan-950/50 p-5 sm:mt-16 sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-20 h-48 w-48 rounded-full bg-violet-500/15 blur-[80px]" />

          <div className="relative flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <div className="mb-2 flex items-center gap-2 text-xs font-medium text-violet-300">
                <Sparkles size={14} />
                YOUR IDEA, YOUR STYLE
              </div>

              <h2 className="text-xl font-bold sm:text-2xl">
                Got an idea of your own?
              </h2>

              <p className="mt-2 text-xs leading-5 text-slate-400 sm:text-sm sm:leading-6">
                Start from scratch and bring your own creative direction to
                Vision AI.
              </p>
            </div>

            <Link
              to="/create"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-semibold text-slate-950 transition hover:bg-violet-100 sm:px-5 sm:text-sm"
            >
              <WandSparkles size={15} />
              Create From Scratch
              <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      </div>

      {/* Template preview modal */}
      {selectedTemplate && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-3 backdrop-blur-md sm:p-5"
          onClick={() => setSelectedTemplate(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="template-modal-title"
            className="relative my-auto grid w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-[#101017] shadow-2xl shadow-black/50 sm:grid-cols-2"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Modal image */}
            <div className="relative min-h-52 overflow-hidden bg-gradient-to-br from-violet-950 via-slate-900 to-cyan-950 sm:min-h-[390px]">
              <img
                src={selectedTemplate.image}
                alt={`${selectedTemplate.title} preview`}
                className="absolute inset-0 h-full w-full object-cover"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/20" />

              <span className="absolute bottom-4 left-4 rounded-md border border-white/20 bg-black/40 px-3 py-1.5 text-xs text-white backdrop-blur-md">
                {selectedTemplate.category}
              </span>

              <button
                type="button"
                onClick={() => setSelectedTemplate(null)}
                aria-label="Close template preview"
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition hover:bg-white/15"
              >
                <X size={16} />
              </button>
            </div>

            {/* Modal details */}
            <div className="flex flex-col p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2 text-xs font-medium text-violet-300">
                <Sparkles size={14} />
                VISION AI TEMPLATE
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/15 bg-violet-500/10 text-violet-300">
                  {(() => {
                    const Icon = selectedTemplate.icon;
                    return <Icon size={19} />;
                  })()}
                </div>

                <div className="min-w-0">
                  <h2
                    id="template-modal-title"
                    className="text-xl font-bold text-white"
                  >
                    {selectedTemplate.title}
                  </h2>

                  <p className="mt-2 text-xs leading-5 text-slate-400 sm:text-sm sm:leading-6">
                    {selectedTemplate.description}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3">
                  <Clock3 size={15} className="mb-2 text-violet-300" />
                  <p className="text-[10px] text-slate-500">Duration</p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {selectedTemplate.duration}
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3">
                  <Film size={15} className="mb-2 text-cyan-300" />
                  <p className="text-[10px] text-slate-500">Video format</p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {selectedTemplate.ratio}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-2 text-xs leading-5 text-slate-400">
                <Check size={15} className="mt-0.5 shrink-0 text-emerald-400" />
                Use this template to pass its settings to your video creator.
              </div>

              <div className="mt-auto flex flex-col gap-2 pt-6">
                <Link
                  to={createLink(selectedTemplate)}
                  onClick={() => setSelectedTemplate(null)}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r ${selectedTemplate.accent} px-4 py-3 text-sm font-semibold text-white transition hover:brightness-110`}
                >
                  Use This Template
                  <ArrowRight size={16} />
                </Link>

                <button
                  type="button"
                  onClick={() => setSelectedTemplate(null)}
                  className="rounded-xl border border-white/10 px-4 py-2.5 text-sm text-slate-400 transition hover:bg-white/[0.04] hover:text-white"
                >
                  Back to templates
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Templates;