import { useEffect, useState } from "react";
import type { ReactNode, ChangeEvent } from "react";
import { useSearchParams } from "react-router-dom";
import {
  AudioLines,
  Captions,
  Check,
  ChevronDown,
  Clapperboard,
  Clock3,
  FileText,
  Image as ImageIcon,
  ImagePlus,
  Music,
  Play,
  Sparkles,
  Upload,
  Volume2,
  WandSparkles,
  X,
  Zap,
  Video,
  AlertCircle,
  ArrowRight,
  RotateCcw,
  Settings2,
  Film,
} from "lucide-react";

type CreateMode = "text" | "image" | "script";
type StatusType = "success" | "error" | "info";

const modes = [
  {
    id: "text" as const,
    title: "Text to Video",
    description: "Turn your ideas into video concepts.",
    icon: FileText,
  },
  {
    id: "image" as const,
    title: "Image to Video",
    description: "Bring your images to life.",
    icon: ImageIcon,
  },
  {
    id: "script" as const,
    title: "AI Script",
    description: "Plan a compelling video story.",
    icon: WandSparkles,
  },
];

const styles = [
  "Cinematic",
  "Realistic",
  "Anime",
  "3D Animation",
  "Documentary",
  "Minimal",
];

const durations = ["5 minutes", "10 minutes", "15 minutes", "20 minutes"];

const aspectRatios = [
  { label: "Landscape", value: "16:9" },
  { label: "Portrait", value: "9:16" },
  { label: "Square", value: "1:1" },
];

const MAX_IMAGE_SIZE = 10 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp"];

function CreateVideo() {
  const [searchParams] = useSearchParams();
  const queryString = searchParams.toString();

  const [mode, setMode] = useState<CreateMode>("text");
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("Cinematic");
  const [duration, setDuration] = useState("5 minutes");
  const [aspectRatio, setAspectRatio] = useState("16:9");

  const [selectedTemplate, setSelectedTemplate] = useState("");
  const [templateCategory, setTemplateCategory] = useState("");

  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [musicEnabled, setMusicEnabled] = useState(true);
  const [captionsEnabled, setCaptionsEnabled] = useState(true);

  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageError, setImageError] = useState("");

  const [statusMessage, setStatusMessage] = useState("");
  const [statusType, setStatusType] = useState<StatusType>("info");

  // Read template settings passed from the Templates page.
  useEffect(() => {
    const params = new URLSearchParams(queryString);

    const template = params.get("template")?.trim() ?? "";
    const category = params.get("category")?.trim() ?? "";
    const ratio = params.get("ratio")?.trim() ?? "";
    const requestedDuration = params.get("duration")?.trim() ?? "";

    if (template) {
      setSelectedTemplate(template);
      setPrompt(
        `Create a professional ${template} video with engaging visuals, smooth transitions, and a compelling story.`
      );
    }

    if (category) {
      setTemplateCategory(category);
    }

    if (aspectRatios.some((item) => item.value === ratio)) {
      setAspectRatio(ratio);
    }

    if (durations.includes(requestedDuration)) {
      setDuration(requestedDuration);
    }

    if (template || category || ratio || requestedDuration) {
      setStatusType("success");
      setStatusMessage(
        template
          ? `Template "${template}" loaded successfully. You can customize everything below.`
          : "Your template settings have been applied."
      );
    }
  }, [queryString]);

  // Release temporary image preview URLs when they are replaced or removed.
  useEffect(() => {
    return () => {
      if (uploadedImage) {
        URL.revokeObjectURL(uploadedImage);
      }
    };
  }, [uploadedImage]);

  const clearStatus = () => {
    setStatusMessage("");
  };

  const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setImageError("");
    clearStatus();

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setImageError("Choose a PNG, JPG, or WEBP image.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setImageError("Your image must be smaller than 10 MB.");
      event.target.value = "";
      return;
    }

    const imageUrl = URL.createObjectURL(file);

    setUploadedImage(imageUrl);
    setImageFile(file);
    event.target.value = "";
  };

  const removeImage = () => {
    setUploadedImage(null);
    setImageFile(null);
    setImageError("");
  };

  const handleModeChange = (nextMode: CreateMode) => {
    setMode(nextMode);
    clearStatus();
    setImageError("");
  };

  const handleReset = () => {
    setMode("text");
    setPrompt("");
    setStyle("Cinematic");
    setDuration("5 minutes");
    setAspectRatio("16:9");

    setSelectedTemplate("");
    setTemplateCategory("");

    setVoiceEnabled(true);
    setMusicEnabled(true);
    setCaptionsEnabled(true);

    setUploadedImage(null);
    setImageFile(null);
    setImageError("");

    setStatusType("info");
    setStatusMessage("Your workspace has been reset.");
  };

  const handleGenerate = () => {
    clearStatus();

    if (!prompt.trim()) {
      setStatusType("error");
      setStatusMessage(
        mode === "script"
          ? "Enter a topic for your script first."
          : "Describe what you want to create first."
      );
      return;
    }

    if (mode === "image" && !imageFile) {
      setStatusType("error");
      setStatusMessage("Upload an image before continuing.");
      return;
    }

    // TODO: Connect this action to your backend generation endpoint.
    // Send prompt, mode, style, duration, aspectRatio, imageFile,
    // voiceEnabled, musicEnabled, captionsEnabled, and templateCategory.

    setStatusType("info");
    setStatusMessage(
      "Your settings are ready. Connect your AI generation API to create a real video."
    );
  };

  const promptSuggestions =
    mode === "script"
      ? ["YouTube Video", "Educational", "Product Story", "Travel Story"]
      : ["Cinematic", "Social Media", "Product Video", "Storytelling"];

  const activeMode = modes.find((item) => item.id === mode);

  const enabledFeatureCount = [
    voiceEnabled,
    musicEnabled,
    captionsEnabled,
  ].filter(Boolean).length;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070711] px-3 pb-12 pt-24 text-white sm:px-6 sm:pt-28 lg:px-8">
      {/* Background lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[120px] sm:h-[500px] sm:w-[500px]" />
        <div className="absolute -left-40 top-[35%] h-80 w-80 rounded-full bg-fuchsia-600/[0.08] blur-[110px]" />
        <div className="absolute -right-40 top-[50%] h-80 w-80 rounded-full bg-cyan-500/[0.08] blur-[110px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(7,7,17,0.4))]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <header className="mb-7 flex flex-col gap-5 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/[0.08] px-3 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-violet-300" />
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-violet-200 sm:text-xs">
                VisionAI Studio
              </span>
            </div>

            <h1 className="text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
              Create something{" "}
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
                amazing.
              </span>
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
              Turn your ideas into video concepts with a creative workspace
              designed around you.
            </p>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex w-fit items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-4 py-2.5 text-xs font-semibold text-white/65 transition hover:border-violet-400/30 hover:bg-violet-500/10 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset workspace
          </button>
        </header>

        {/* Selected template banner */}
        {selectedTemplate && (
          <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-violet-400/20 bg-gradient-to-r from-violet-500/[0.10] via-fuchsia-500/[0.04] to-cyan-500/[0.06] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-300/20 bg-violet-500/15">
                <Film className="h-5 w-5 text-violet-300" />
              </div>

              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-violet-300">
                  Template selected
                </p>
                <h2 className="mt-1 truncate text-sm font-bold sm:text-base">
                  {selectedTemplate}
                </h2>
                {templateCategory && (
                  <p className="mt-1 text-xs text-white/45">
                    Category: {templateCategory}
                  </p>
                )}
              </div>
            </div>

            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-3 py-1.5 text-[10px] font-semibold text-cyan-200">
              <Check className="h-3 w-3" />
              Settings imported
            </span>
          </div>
        )}

        {/* Mode selector */}
        <section
          aria-label="Choose a creation mode"
          className="mb-6 grid gap-3 sm:grid-cols-3"
        >
          {modes.map((item) => {
            const Icon = item.icon;
            const active = mode === item.id;

            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleModeChange(item.id)}
                className={`group relative overflow-hidden rounded-2xl border p-4 text-left transition duration-300 sm:p-5 ${
                  active
                    ? "border-violet-400/40 bg-gradient-to-br from-violet-500/[0.14] to-cyan-500/[0.04] shadow-lg shadow-violet-950/20"
                    : "border-white/[0.08] bg-white/[0.025] hover:border-white/20 hover:bg-white/[0.045]"
                }`}
              >
                {active && (
                  <div className="absolute right-0 top-0 h-20 w-20 rounded-full bg-violet-500/10 blur-2xl" />
                )}

                <div className="relative flex items-start gap-3">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition ${
                      active
                        ? "bg-gradient-to-br from-violet-500 to-cyan-500 text-white shadow-lg shadow-violet-950/30"
                        : "border border-white/[0.07] bg-white/[0.04] text-white/55 group-hover:text-violet-300"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h2 className="text-sm font-bold sm:text-base">
                        {item.title}
                      </h2>
                      {active && (
                        <Check className="h-4 w-4 shrink-0 text-cyan-300" />
                      )}
                    </div>

                    <p className="mt-1 text-xs leading-5 text-white/45">
                      {item.description}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </section>

        {/* Editor + Preview */}
        <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
          {/* Main editor */}
          <section className="min-w-0 rounded-3xl border border-white/[0.09] bg-[#10101c]/85 p-4 shadow-2xl shadow-black/20 backdrop-blur-2xl sm:p-6 lg:p-7">
            <div className="mb-6 flex flex-col gap-3 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/10 text-violet-300">
                    <Settings2 className="h-4 w-4" />
                  </div>

                  <h2 className="text-lg font-bold sm:text-xl">
                    {mode === "text"
                      ? "Describe your video"
                      : mode === "image"
                        ? "Animate your image"
                        : "Create your script"}
                  </h2>
                </div>

                <p className="mt-2 text-xs leading-5 text-white/40 sm:text-sm">
                  {mode === "text"
                    ? "Start with an idea. Customize the details below."
                    : mode === "image"
                      ? "Upload an image and describe the motion you want."
                      : "Choose a topic and outline your video story."}
                </p>
              </div>

              <div className="flex w-fit items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.05] px-3 py-2 text-[10px] font-semibold text-cyan-200">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300" />
                Workspace ready
              </div>
            </div>

            {/* Image upload */}
            {mode === "image" && (
              <div className="mb-6">
                {!uploadedImage ? (
                  <label className="group flex min-h-48 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-black/20 px-5 py-7 text-center transition hover:border-violet-400/40 hover:bg-violet-500/[0.04] sm:min-h-56">
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleImageUpload}
                      className="sr-only"
                      aria-label="Upload an image"
                    />

                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/15 bg-violet-500/10 transition group-hover:scale-105 group-hover:bg-violet-500/15">
                      <ImagePlus className="h-7 w-7 text-violet-300" />
                    </div>

                    <h3 className="mt-4 text-sm font-bold">
                      Drop your creativity here
                    </h3>

                    <p className="mt-2 text-xs text-white/40">
                      PNG, JPG or WEBP · Maximum 10 MB
                    </p>

                    <span className="mt-4 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-2.5 text-xs font-semibold transition group-hover:bg-white/10">
                      <Upload className="h-4 w-4" />
                      Choose image
                    </span>
                  </label>
                ) : (
                  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/30">
                    <img
                      src={uploadedImage}
                      alt="Selected image preview"
                      className="max-h-80 w-full object-contain"
                    />

                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/70 p-3 backdrop-blur-xl">
                      <div className="flex min-w-0 items-center gap-2">
                        <ImageIcon className="h-4 w-4 shrink-0 text-cyan-300" />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold">
                            {imageFile?.name}
                          </p>
                          {imageFile && (
                            <p className="mt-1 text-[10px] text-white/40">
                              {(imageFile.size / (1024 * 1024)).toFixed(2)} MB
                            </p>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={removeImage}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 transition hover:bg-red-500/20 hover:text-red-300"
                        aria-label="Remove uploaded image"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}

                {imageError && (
                  <p className="mt-2 flex items-center gap-2 text-xs text-red-300">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    {imageError}
                  </p>
                )}
              </div>
            )}

            {/* Prompt */}
            <div>
              <div className="mb-2 flex items-center justify-between gap-3">
                <label
                  htmlFor="video-prompt"
                  className="text-sm font-semibold text-white/85"
                >
                  {mode === "image"
                    ? "Animation prompt"
                    : mode === "script"
                      ? "Video topic"
                      : "Video prompt"}
                </label>

                <span
                  className={`shrink-0 text-[10px] ${
                    prompt.length >= 900
                      ? "text-amber-300"
                      : "text-white/35"
                  }`}
                >
                  {prompt.length}/1000
                </span>
              </div>

              <textarea
                id="video-prompt"
                value={prompt}
                onChange={(event) => {
                  setPrompt(event.target.value);
                  clearStatus();
                }}
                maxLength={1000}
                rows={6}
                placeholder={
                  mode === "text"
                    ? "Describe the video in your imagination. Include the setting, mood, camera movement, and visual details..."
                    : mode === "image"
                      ? "Describe how your image should move. For example, drifting clouds, gentle camera movement, or glowing lights..."
                      : "Describe the topic, audience, key points, and tone for your video script..."
                }
                className="w-full resize-y rounded-2xl border border-white/[0.09] bg-[#080811] p-4 text-sm leading-7 text-white outline-none transition placeholder:text-white/25 focus:border-violet-400/45 focus:ring-2 focus:ring-violet-500/[0.08] sm:p-5"
              />
            </div>

            {/* Quick prompts */}
            <div className="mt-4">
              <div className="mb-2 flex items-center gap-2">
                <Zap className="h-3.5 w-3.5 text-amber-300" />
                <p className="text-[10px] font-bold uppercase tracking-wider text-white/40">
                  Quick ideas
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {promptSuggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => {
                      setPrompt(
                        `Create a professional ${suggestion.toLowerCase()} video with engaging visuals, smooth transitions, and a clear, compelling story.`
                      );
                      clearStatus();
                    }}
                    className="rounded-full border border-white/[0.09] bg-white/[0.025] px-3 py-2 text-xs text-white/55 transition hover:border-violet-400/30 hover:bg-violet-500/[0.08] hover:text-white"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>

            {/* Video settings */}
            <div className="mt-7 border-t border-white/[0.08] pt-6">
              <div className="mb-5 flex items-center gap-2">
                <Clapperboard className="h-4 w-4 text-violet-300" />
                <h3 className="text-sm font-bold">Video settings</h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="video-style"
                    className="mb-2 block text-xs font-medium text-white/50"
                  >
                    Visual style
                  </label>

                  <div className="relative">
                    <select
                      id="video-style"
                      value={style}
                      onChange={(event) => setStyle(event.target.value)}
                      className="w-full appearance-none rounded-xl border border-white/[0.09] bg-[#090914] px-4 py-3.5 pr-10 text-sm text-white outline-none transition focus:border-violet-400/45"
                    >
                      {styles.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="video-duration"
                    className="mb-2 block text-xs font-medium text-white/50"
                  >
                    Video duration
                  </label>

                  <div className="relative">
                    <select
                      id="video-duration"
                      value={duration}
                      onChange={(event) => setDuration(event.target.value)}
                      className="w-full appearance-none rounded-xl border border-white/[0.09] bg-[#090914] px-4 py-3.5 pr-10 text-sm text-white outline-none transition focus:border-violet-400/45"
                    >
                      {durations.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
                  </div>
                </div>
              </div>

              {/* Aspect ratio */}
              <div className="mt-5">
                <p className="mb-3 text-xs font-medium text-white/50">
                  Aspect ratio
                </p>

                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  {aspectRatios.map((item) => {
                    const active = aspectRatio === item.value;

                    return (
                      <button
                        key={item.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setAspectRatio(item.value)}
                        className={`rounded-xl border px-2 py-3 transition sm:px-3 ${
                          active
                            ? "border-violet-400/40 bg-violet-500/[0.10] text-white shadow-lg shadow-violet-950/10"
                            : "border-white/[0.08] bg-black/20 text-white/45 hover:bg-white/[0.04] hover:text-white"
                        }`}
                      >
                        <span
                          className={`mx-auto mb-2 block rounded-[3px] border ${
                            active
                              ? "border-violet-300 bg-violet-400/15"
                              : "border-white/35"
                          } ${
                            item.value === "16:9"
                              ? "h-5 w-9"
                              : item.value === "9:16"
                                ? "h-7 w-4"
                                : "h-6 w-6"
                          }`}
                        />

                        <span className="block text-xs font-bold">
                          {item.value}
                        </span>
                        <span className="mt-1 block text-[10px] opacity-60">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Audio settings */}
            <div className="mt-7 border-t border-white/[0.08] pt-6">
              <div className="mb-5 flex items-center gap-2">
                <AudioLines className="h-4 w-4 text-cyan-300" />
                <h3 className="text-sm font-bold">Audio & captions</h3>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <ToggleCard
                  icon={<Volume2 className="h-5 w-5" />}
                  title="AI Voice"
                  description="Voiceover narration"
                  enabled={voiceEnabled}
                  onClick={() => setVoiceEnabled((value) => !value)}
                  color="cyan"
                />

                <ToggleCard
                  icon={<Music className="h-5 w-5" />}
                  title="Background Music"
                  description="Video soundtrack"
                  enabled={musicEnabled}
                  onClick={() => setMusicEnabled((value) => !value)}
                  color="violet"
                />

                <ToggleCard
                  icon={<Captions className="h-5 w-5" />}
                  title="Captions"
                  description="Subtitle settings"
                  enabled={captionsEnabled}
                  onClick={() => setCaptionsEnabled((value) => !value)}
                  color="fuchsia"
                />
              </div>
            </div>

            {/* Status */}
            {statusMessage && (
              <div
                role="status"
                className={`mt-6 flex items-start gap-3 rounded-xl border p-4 text-xs leading-5 ${
                  statusType === "error"
                    ? "border-red-400/20 bg-red-500/[0.06] text-red-200"
                    : statusType === "success"
                      ? "border-emerald-400/20 bg-emerald-500/[0.06] text-emerald-200"
                      : "border-cyan-400/20 bg-cyan-500/[0.05] text-cyan-100"
                }`}
              >
                {statusType === "error" ? (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                ) : statusType === "success" ? (
                  <Check className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <p>{statusMessage}</p>
              </div>
            )}

            {/* Generate */}
            <div className="mt-7">
              <button
                type="button"
                onClick={handleGenerate}
                className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 px-6 py-4 text-sm font-bold shadow-xl shadow-violet-950/30 transition duration-300 hover:-translate-y-0.5 hover:shadow-violet-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070711] sm:text-base"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <Sparkles className="relative h-5 w-5" />
                <span className="relative">
                  {mode === "script" ? "Prepare AI Script" : "Generate Video"}
                </span>
                <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <p className="mt-3 text-center text-[10px] leading-5 text-white/35 sm:text-xs">
                Preview your settings before connecting the AI generation
                service. Actual generation is not connected yet.
              </p>
            </div>
          </section>

          {/* Preview sidebar */}
          <aside className="h-fit min-w-0 rounded-3xl border border-white/[0.09] bg-[#10101c]/85 p-4 backdrop-blur-2xl sm:p-5 xl:sticky xl:top-28">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold">Studio preview</h2>
                <p className="mt-1 text-xs text-white/40">
                  Your current configuration
                </p>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/15 bg-cyan-400/[0.05] px-2.5 py-1.5 text-[10px] font-semibold text-cyan-200">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                Ready
              </span>
            </div>

            {/* Canvas */}
            <div
              className={`relative mx-auto overflow-hidden rounded-2xl border border-white/10 bg-[#080811] transition-all duration-300 ${
                aspectRatio === "9:16"
                  ? "aspect-[9/16] w-full max-w-[220px]"
                  : aspectRatio === "1:1"
                    ? "aspect-square w-full max-w-[320px]"
                    : "aspect-video w-full"
              }`}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(139,92,246,0.35),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(6,182,212,0.25),transparent_40%)]" />
              <div className="absolute inset-0 bg-gradient-to-br from-violet-950/30 via-transparent to-cyan-950/40" />

              {mode === "image" && uploadedImage ? (
                <img
                  src={uploadedImage}
                  alt="Image selected for video creation"
                  className="absolute inset-0 h-full w-full object-cover opacity-75"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center px-5 pb-7 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] backdrop-blur-xl">
                    {mode === "script" ? (
                      <FileText className="h-6 w-6 text-violet-300" />
                    ) : mode === "image" ? (
                      <ImagePlus className="h-6 w-6 text-violet-300" />
                    ) : (
                      <Play className="ml-0.5 h-6 w-6 fill-white text-white" />
                    )}
                  </div>

                  <p className="mt-4 text-sm font-bold">
                    {mode === "script"
                      ? "Script workspace"
                      : mode === "image"
                        ? "Image workspace"
                        : "Video workspace"}
                  </p>

                  <p className="mt-2 max-w-[220px] text-[10px] leading-5 text-white/40">
                    {prompt.trim()
                      ? "Your prompt is ready for the connected AI service."
                      : "Add a prompt to prepare your creation."}
                  </p>
                </div>
              )}

              {/* Branding */}
              <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-lg border border-white/10 bg-black/45 px-2.5 py-1.5 text-[9px] font-semibold backdrop-blur-xl">
                <Sparkles className="h-3 w-3 text-violet-300" />
                VisionAI
              </div>

              {/* Timeline */}
              <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-black/55 p-3 backdrop-blur-md">
                <div className="mb-2 flex items-center justify-between gap-2 text-[9px] text-white/55">
                  <span className="flex items-center gap-1.5">
                    <Clock3 className="h-3 w-3" />
                    Duration
                  </span>
                  <span className="font-semibold text-white/85">
                    {duration}
                  </span>
                </div>

                <div className="h-1 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 opacity-80" />
                </div>
              </div>
            </div>

            {/* Prompt snapshot */}
            <div className="mt-4 rounded-2xl border border-white/[0.07] bg-black/20 p-3.5">
              <div className="mb-2 flex items-center gap-2">
                <FileText className="h-3.5 w-3.5 text-violet-300" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-white/55">
                  Prompt snapshot
                </span>
              </div>

              <p className="text-xs leading-5 text-white/55">
                {prompt.trim()
                  ? prompt
                  : "Your prompt will appear here as you type."}
              </p>
            </div>

            {/* Settings summary */}
            <div className="mt-5">
              <h3 className="mb-3 text-xs font-bold text-white/70">
                Settings summary
              </h3>

              <div className="space-y-2">
                <InfoRow
                  label="Creation mode"
                  value={activeMode?.title ?? "Text to Video"}
                />
                <InfoRow label="Visual style" value={style} />
                <InfoRow label="Aspect ratio" value={aspectRatio} />
                <InfoRow label="Duration" value={duration} />
              </div>
            </div>

            {/* Enabled features */}
            <div className="mt-5 rounded-2xl border border-violet-400/15 bg-violet-500/[0.05] p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-violet-300" />
                  <span className="text-xs font-bold">Enabled features</span>
                </div>

                <span className="rounded-full bg-white/[0.06] px-2 py-1 text-[10px] text-white/60">
                  {enabledFeatureCount}/3
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {voiceEnabled && <FeaturePill>AI Voice</FeaturePill>}
                {musicEnabled && <FeaturePill>Music</FeaturePill>}
                {captionsEnabled && <FeaturePill>Captions</FeaturePill>}

                {enabledFeatureCount === 0 && (
                  <span className="text-[10px] text-white/40">
                    No optional features selected
                  </span>
                )}
              </div>
            </div>

            {/* API notice */}
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-black/20 p-3">
              <Video className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
              <p className="text-[10px] leading-5 text-white/45">
                This is a live settings preview, not a generated video. Connect
                your backend to create and save real videos.
              </p>
            </div>
          </aside>
        </div>

        {/* Feature strip */}
        <section
          aria-label="Video creation features"
          className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          <Feature
            icon={<WandSparkles className="h-4 w-4" />}
            title="Creative control"
            description="Shape your visual concept"
          />
          <Feature
            icon={<Volume2 className="h-4 w-4" />}
            title="Voiceover"
            description="Configure narration options"
          />
          <Feature
            icon={<Music className="h-4 w-4" />}
            title="Soundtrack"
            description="Set your music preferences"
          />
          <Feature
            icon={<Captions className="h-4 w-4" />}
            title="Captions"
            description="Configure subtitle options"
          />
        </section>
      </div>
    </main>
  );
}

type ToggleCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
  enabled: boolean;
  onClick: () => void;
  color: "cyan" | "violet" | "fuchsia";
};

function ToggleCard({
  icon,
  title,
  description,
  enabled,
  onClick,
  color,
}: ToggleCardProps) {
  const activeColors = {
    cyan: "border-cyan-400/30 bg-cyan-400/[0.05] text-cyan-300",
    violet: "border-violet-400/30 bg-violet-400/[0.05] text-violet-300",
    fuchsia: "border-fuchsia-400/30 bg-fuchsia-400/[0.05] text-fuchsia-300",
  };

  const switchColors = {
    cyan: "bg-cyan-500",
    violet: "bg-violet-500",
    fuchsia: "bg-fuchsia-500",
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={onClick}
      className={`rounded-xl border p-4 text-left transition duration-200 hover:bg-white/[0.035] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
        enabled
          ? activeColors[color]
          : "border-white/[0.08] bg-black/20 text-white/35"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        {icon}

        <div
          className={`h-5 w-9 shrink-0 rounded-full p-0.5 transition ${
            enabled ? switchColors[color] : "bg-white/10"
          }`}
        >
          <div
            className={`h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${
              enabled ? "translate-x-4" : "translate-x-0"
            }`}
          />
        </div>
      </div>

      <p className="mt-3 text-xs font-bold text-white">{title}</p>
      <p className="mt-1 text-[10px] leading-4 text-white/40">
        {description}
      </p>
    </button>
  );
}

type InfoRowProps = {
  label: string;
  value: string;
};

function InfoRow({ label, value }: InfoRowProps) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-black/20 px-3 py-3">
      <span className="text-xs text-white/45">{label}</span>
      <span className="max-w-[60%] break-words text-right text-xs font-semibold text-white/85">
        {value}
      </span>
    </div>
  );
}

type FeatureProps = {
  icon: ReactNode;
  title: string;
  description: string;
};

function Feature({ icon, title, description }: FeatureProps) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 transition hover:border-violet-400/20 hover:bg-white/[0.04]">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/10 bg-violet-500/[0.08] text-violet-300">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-xs font-bold">{title}</p>
        <p className="mt-1 text-[10px] leading-4 text-white/40">
          {description}
        </p>
      </div>
    </div>
  );
}

function FeaturePill({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-violet-400/20 bg-violet-500/[0.08] px-2.5 py-1 text-[10px] font-medium text-violet-200">
      {children}
    </span>
  );
}

export default CreateVideo;