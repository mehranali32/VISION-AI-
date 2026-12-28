import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clapperboard,
  Clock3,
  Play,
  Search,
  Sparkles,
  Star,
  X,
} from "lucide-react";

type Template = {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  duration: string;
  ratio: string;
  featured: boolean;
  accent: string;
};

const categoryData: Record<
  string,
  { titles: string[]; description: string; accent: string }
> = {
  "Social Media": {
    titles: [
      "Viral Reel",
      "Lifestyle Story",
      "Product Reveal",
      "Travel Moments",
      "Daily Vlog",
      "Fashion Edit",
      "Food Stories",
      "Motivation Reel",
    ],
    description: "Short-form videos designed to grab attention and keep viewers watching.",
    accent: "from-pink-500 to-violet-500",
  },
  YouTube: {
    titles: [
      "YouTube Intro",
      "Faceless Explainer",
      "Gaming Highlights",
      "Documentary",
      "Tech Review",
      "Storytelling",
      "Channel Trailer",
      "YouTube Shorts",
    ],
    description: "Build engaging videos for your channel with less editing effort.",
    accent: "from-red-500 to-orange-500",
  },
  Marketing: {
    titles: [
      "Product Advertisement",
      "Brand Promo",
      "Sale Announcement",
      "App Showcase",
      "Product Launch",
      "Customer Story",
      "E-commerce Ad",
      "Social Campaign",
    ],
    description: "Turn product ideas and marketing messages into polished video concepts.",
    accent: "from-orange-400 to-pink-500",
  },
  Business: {
    titles: [
      "Company Introduction",
      "Business Pitch",
      "Corporate Update",
      "Service Overview",
      "Team Introduction",
      "Startup Story",
      "Presentation Video",
      "Brand Identity",
    ],
    description: "Present your company, services, and ideas with a professional style.",
    accent: "from-cyan-400 to-blue-500",
  },
  Cinematic: {
    titles: [
      "Epic Cinematic",
      "Dreamy Memories",
      "Nature Film",
      "Dark Atmosphere",
      "Luxury Showcase",
      "Movie Teaser",
      "Adventure Film",
      "Visual Poetry",
    ],
    description: "Create atmospheric visuals with dramatic, cinematic-inspired styling.",
    accent: "from-violet-500 to-indigo-500",
  },
  Education: {
    titles: [
      "Quick Lesson",
      "Science Explained",
      "History Story",
      "Tutorial Video",
      "Study Guide",
      "How It Works",
      "Learning Recap",
      "Fact Explainer",
    ],
    description: "Make learning topics easier to follow with clear video structures.",
    accent: "from-emerald-400 to-cyan-500",
  },
};

const images = [
  "photo-1536240478700-b869070f9279",
  "photo-1492619375914-88005aa9e8fb",
  "photo-1485846234645-a62644f84728",
  "photo-1516035069371-29a1b244cc32",
  "photo-1519608487953-e999c86e7455",
  "photo-1478720568477-152d9b164e26",
  "photo-1492619375914-88005aa9e8fb",
  "photo-1500530855697-b586d89ba3ee",
];

const templates: Template[] = Object.entries(categoryData).flatMap(
  ([category, data], categoryIndex) =>
    data.titles.map((title, index) => ({
      id: categoryIndex * 8 + index + 1,
      title,
      category,
      description: data.description,
      image: `https://images.unsplash.com/${images[(categoryIndex * 3 + index) % images.length]}?auto=format&fit=crop&w=800&q=85`,
      duration: index % 2 === 0 ? "15–30 sec" : "30–60 sec",
      ratio: category === "YouTube" && index !== 7 ? "16:9" : "9:16",
      featured: index < 2,
      accent: data.accent,
    })),
);

const categories = ["All Templates", "Trending", ...Object.keys(categoryData)];

export default function TemplatesSection() {
  const [activeCategory, setActiveCategory] = useState("All Templates");
  const [search, setSearch] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(
    null,
  );
  const [visibleCount, setVisibleCount] = useState(8);

  const filteredTemplates = useMemo(() => {
    return templates.filter((template) => {
      const matchesCategory =
        activeCategory === "All Templates" ||
        (activeCategory === "Trending" && template.featured) ||
        template.category === activeCategory;

      const matchesSearch = `${template.title} ${template.category}`
        .toLowerCase()
        .includes(search.toLowerCase().trim());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const visibleTemplates = filteredTemplates.slice(0, visibleCount);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setVisibleCount(8);
  };

  const createUrl = (template: Template) =>
    `/create?template=${encodeURIComponent(template.title)}&category=${encodeURIComponent(template.category)}&ratio=${encodeURIComponent(template.ratio)}&duration=${encodeURIComponent(template.duration)}`;

  return (
    <section className="relative overflow-hidden bg-[#07070b] px-4 py-12 text-white sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-violet-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 top-64 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/[0.08] px-3 py-1.5 text-xs font-medium text-violet-200">
              <Sparkles size={13} />
              Your creative starting point
            </div>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Find your next{" "}
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
                video style
              </span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400 sm:text-base">
              Explore ready-made concepts, preview your favorite, and start
              creating with Vision AI.
            </p>
          </div>

          <div className="flex w-full items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3 transition focus-within:border-violet-400/50 sm:max-w-xs">
            <Search size={17} className="shrink-0 text-slate-500" />
            <input
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setVisibleCount(8);
              }}
              placeholder="Search templates..."
              aria-label="Search templates"
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="text-slate-500 transition hover:text-white"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>

        <div className="mb-7 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((category) => {
            const active = activeCategory === category;

            return (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 sm:text-sm ${
                  active
                    ? "border-violet-400/50 bg-violet-500/15 text-white shadow-[0_0_20px_rgba(139,92,246,0.12)]"
                    : "border-white/[0.08] bg-white/[0.025] text-slate-400 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                {category}
                {category === "Trending" && (
                  <span className="ml-1.5 text-fuchsia-300">✦</span>
                )}
              </button>
            );
          })}
        </div>

        <div className="mb-4 flex items-center justify-between">
          <p className="text-xs text-slate-500 sm:text-sm">
            <span className="font-semibold text-slate-300">
              {filteredTemplates.length}
            </span>{" "}
            templates available
          </p>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Clapperboard size={14} />
            Click a card to preview
          </div>
        </div>

        {visibleTemplates.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            {visibleTemplates.map((template) => (
              <button
                key={template.id}
                type="button"
                onClick={() => setSelectedTemplate(template)}
                className="group min-w-0 overflow-hidden rounded-xl border border-white/[0.08] bg-[#101017] text-left transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:shadow-[0_12px_35px_rgba(139,92,246,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
                  <img
                    src={template.image}
                    alt={template.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-black/10" />

                  {template.featured && (
                    <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-md border border-white/15 bg-black/50 px-2 py-1 text-[9px] font-semibold text-white backdrop-blur-md sm:text-[10px]">
                      <Sparkles size={10} className="text-amber-300" />
                      POPULAR
                    </span>
                  )}

                  <span className="absolute bottom-2 left-2 rounded-md border border-white/15 bg-black/45 px-2 py-1 text-[9px] text-white/90 backdrop-blur-md sm:text-[10px]">
                    {template.ratio}
                  </span>

                  <span className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white opacity-100 backdrop-blur-md transition sm:h-8 sm:w-8 sm:opacity-0 sm:group-hover:opacity-100">
                    <Play size={13} fill="currentColor" />
                  </span>
                </div>

                <div className="p-3 sm:p-3.5">
                  <p className="mb-1 truncate text-[10px] font-medium text-violet-300 sm:text-[11px]">
                    {template.category}
                  </p>
                  <h3 className="truncate text-xs font-semibold text-white sm:text-sm">
                    {template.title}
                  </h3>
                  <div className="mt-2.5 flex items-center justify-between gap-1 border-t border-white/[0.07] pt-2.5">
                    <span className="flex items-center gap-1 text-[10px] text-slate-500 sm:text-xs">
                      <Clock3 size={11} />
                      {template.duration}
                    </span>
                    <span className="text-[10px] font-medium text-slate-400 transition group-hover:text-violet-300 sm:text-xs">
                      Preview <ArrowRight size={11} className="ml-0.5 inline" />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-white/10 px-5 py-16 text-center">
            <Search size={25} className="mx-auto mb-3 text-slate-600" />
            <h3 className="text-base font-semibold text-white">
              No templates found
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Try another search or choose a different category.
            </p>
            <button
              onClick={() => {
                setSearch("");
                handleCategoryChange("All Templates");
              }}
              className="mt-4 text-sm font-medium text-violet-300 hover:text-violet-200"
            >
              Clear filters
            </button>
          </div>
        )}

        {visibleCount < filteredTemplates.length && (
          <div className="mt-8 flex justify-center">
            <button
              onClick={() => setVisibleCount((count) => count + 8)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-violet-400/40 hover:bg-violet-500/10"
            >
              Load more templates
              <ChevronDown size={15} />
            </button>
          </div>
        )}
      </div>

      {selectedTemplate && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-3 backdrop-blur-md sm:p-6"
          onClick={() => setSelectedTemplate(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="template-preview-title"
            className="relative my-auto grid w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-[#101017] shadow-2xl shadow-black/50 sm:grid-cols-2"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              onClick={() => setSelectedTemplate(null)}
              aria-label="Close template preview"
              className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur-md transition hover:bg-white/15"
            >
              <X size={17} />
            </button>

            <div className="relative min-h-56 overflow-hidden sm:min-h-[390px]">
              <img
                src={selectedTemplate.image}
                alt={selectedTemplate.title}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/10" />

              <div className="absolute bottom-4 left-4 right-4">
                <span className="mb-2 inline-flex rounded-md border border-white/20 bg-black/35 px-2.5 py-1 text-xs text-white backdrop-blur-md">
                  {selectedTemplate.category}
                </span>
                <h3 className="text-2xl font-bold text-white sm:text-3xl">
                  {selectedTemplate.title}
                </h3>
                <p className="mt-1 text-xs text-white/70">
                  A creative starting point for your next video
                </p>
              </div>
            </div>

            <div className="flex flex-col p-5 sm:p-7">
              <div className="mb-5 flex items-center gap-2 text-xs font-medium text-violet-300">
                <Sparkles size={14} />
                VISION AI TEMPLATE
              </div>

              <h2
                id="template-preview-title"
                className="text-xl font-bold text-white"
              >
                Make it yours.
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                {selectedTemplate.description} Choose this style as your
                starting point and personalize your prompt in the video
                creator.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3">
                  <Clock3 size={15} className="mb-2 text-violet-300" />
                  <p className="text-[10px] text-slate-500">Duration</p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {selectedTemplate.duration}
                  </p>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3">
                  <Clapperboard size={15} className="mb-2 text-cyan-300" />
                  <p className="text-[10px] text-slate-500">Video format</p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {selectedTemplate.ratio}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-2 text-xs leading-5 text-slate-400">
                <Check size={15} className="mt-0.5 shrink-0 text-emerald-400" />
                Use this template to prefill your video creator settings.
              </div>

              <div className="mt-auto flex flex-col gap-2 pt-7">
                <Link
                  to={createUrl(selectedTemplate)}
                  onClick={() => setSelectedTemplate(null)}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r ${selectedTemplate.accent} px-4 py-3 text-sm font-semibold text-white transition hover:brightness-110`}
                >
                  Use This Template
                  <ArrowRight size={16} />
                </Link>

                <button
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
    </section>
  );
}