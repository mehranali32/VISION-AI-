
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clapperboard,
  Coins,
  FolderOpen,
  ImagePlus,
  LoaderCircle,
  Pencil,
  Play,
  Plus,
  Sparkles,
  Trash2,
  Upload,
  UserRound,
  Video,
  WandSparkles,
  X,
  Zap,
} from "lucide-react";

type UserProfile = {
  name?: string;
  email?: string;
  _id?: string;
  id?: string | number;
  userId?: string | number;
  credits?: number;
  plan?: string;
  avatar?: string;
  avatarUrl?: string;
  profileImage?: string;
  profilePhoto?: string;
  profilePicture?: string;
  photoURL?: string;
  imageUrl?: string;
  photo?: string;
  image?: string;
  videosCreated?: number;
  projectsCount?: number;
  templatesUsed?: number;
  [key: string]: unknown;
};

type Project = {
  _id?: string;
  id?: string | number;
  name?: string;
  title?: string;
  status?: string;
  createdAt?: string;
  thumbnail?: string;
};

type DashboardStats = {
  videosCreated: number;
  projects: number;
  credits: number;
  templates: number;
};

const DEFAULT_STATS: DashboardStats = {
  videosCreated: 0,
  projects: 0,
  credits: 0,
  templates: 0,
};

// Keep this identity logic identical in Navbar.tsx.
function getAvatarStorageKey(user: UserProfile | null): string | null {
  const identity =
    user?.email?.trim().toLowerCase() ||
    (typeof user?._id === "string" ? user._id.trim() : "") ||
    (typeof user?.id === "string" || typeof user?.id === "number"
      ? String(user.id).trim()
      : "") ||
    (typeof user?.userId === "string" ||
    typeof user?.userId === "number"
      ? String(user.userId).trim()
      : "");

  if (!identity) return null;

  return `visionai_profile_photo:${encodeURIComponent(identity.toLowerCase())}`;
}

function readSavedUser(): UserProfile | null {
  try {
    const savedUser = localStorage.getItem("visionai_user");
    return savedUser ? JSON.parse(savedUser) : null;
  } catch {
    return null;
  }
}

function getSavedAvatar(user: UserProfile | null): string | null {
  try {
    const key = getAvatarStorageKey(user);
    const savedPhoto = key ? localStorage.getItem(key) : null;

    if (savedPhoto) return savedPhoto;

    const image =
      user?.avatarUrl ||
      user?.avatar ||
      user?.profileImage ||
      user?.profilePhoto ||
      user?.profilePicture ||
      user?.photoURL ||
      user?.imageUrl ||
      user?.photo ||
      user?.image;

    return typeof image === "string" && image.trim()
      ? image
      : null;
  } catch {
    return null;
  }
}

function notifyProfileUpdated() {
  window.dispatchEvent(new Event("visionai-profile-updated"));
}

function optimizeImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = () => reject(new Error("Unable to read this image."));

    reader.onload = () => {
      const image = new Image();

      image.onerror = () => reject(new Error("Unable to open this image."));

      image.onload = () => {
        const maxDimension = 512;
        const ratio = Math.min(
          1,
          maxDimension / Math.max(image.width, image.height)
        );

        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.width * ratio));
        canvas.height = Math.max(1, Math.round(image.height * ratio));

        const context = canvas.getContext("2d");

        if (!context) {
          reject(new Error("Your browser could not process this image."));
          return;
        }

        context.drawImage(image, 0, 0, canvas.width, canvas.height);

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error("Unable to resize this image."));
              return;
            }

            const convertedReader = new FileReader();

            convertedReader.onerror = () =>
              reject(new Error("Unable to save this image."));

            convertedReader.onload = () =>
              resolve(String(convertedReader.result));

            convertedReader.readAsDataURL(blob);
          },
          "image/jpeg",
          0.82
        );
      };

      image.src = String(reader.result);
    };

    reader.readAsDataURL(file);
  });
}

function ProfileAvatar({
  image,
  name,
  size = "large",
}: {
  image: string | null;
  name: string;
  size?: "small" | "large";
}) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [image]);

  const sizeClass =
    size === "large"
      ? "h-20 w-20 rounded-3xl text-2xl"
      : "h-12 w-12 rounded-2xl text-lg";

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 font-black text-white shadow-xl shadow-violet-500/20 ${sizeClass}`}
    >
      <span>{name.trim().charAt(0).toUpperCase() || "V"}</span>

      {image && !imageFailed && (
        <img
          src={image}
          alt={`${name}'s profile`}
          className="absolute inset-0 h-full w-full object-cover"
          onError={() => setImageFailed(true)}
        />
      )}
    </div>
  );
}

function formatDate(value?: string) {
  if (!value) return "Recently";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Recently";

  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function Dashboard() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [avatar, setAvatar] = useState<string | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [stats, setStats] = useState<DashboardStats>(DEFAULT_STATS);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load the signed-in user's profile and own photo.
  useEffect(() => {
    const refreshProfile = () => {
      const user = readSavedUser();
      setProfile(user);
      setAvatar(getSavedAvatar(user));
    };

    refreshProfile();

    window.addEventListener("visionai-profile-updated", refreshProfile);
    window.addEventListener("storage", refreshProfile);

    return () => {
      window.removeEventListener("visionai-profile-updated", refreshProfile);
      window.removeEventListener("storage", refreshProfile);
    };
  }, []);

  // Load dashboard information from your backend.
  useEffect(() => {
    let active = true;

    const loadDashboard = async () => {
      const token = localStorage.getItem("visionai_token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch("http://localhost:5000/api/user/me", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          throw new Error("Could not load dashboard data.");
        }

        const payload = (await response.json()) as Record<string, unknown>;

        if (!active) return;

        const candidate =
          payload.user ??
          payload.profile ??
          (payload.email || payload.name ? payload : {});

        const apiUser = candidate as UserProfile;
        const savedUser = readSavedUser();
        const mergedUser = {
          ...savedUser,
          ...apiUser,
        } as UserProfile;

        setProfile(mergedUser);
        setAvatar(getSavedAvatar(mergedUser));

        try {
          localStorage.setItem("visionai_user", JSON.stringify(mergedUser));
        } catch {
          // Keep the current page usable if profile storage is unavailable.
        }

        const apiStats = (payload.stats ?? {}) as Record<string, unknown>;

        setStats({
          videosCreated: Number(
            apiStats.videosCreated ??
              apiStats.videos ??
              mergedUser.videosCreated ??
              0
          ),
          projects: Number(
            apiStats.projects ??
              payload.projectsCount ??
              mergedUser.projectsCount ??
              0
          ),
          credits: Number(
            apiStats.credits ?? payload.credits ?? mergedUser.credits ?? 0
          ),
          templates: Number(
            apiStats.templates ??
              apiStats.templatesUsed ??
              mergedUser.templatesUsed ??
              0
          ),
        });

        const apiProjects = payload.recentProjects ?? payload.projects;

        if (Array.isArray(apiProjects)) {
          const list = apiProjects as Project[];
          setProjects(list);

          setStats((current) => ({
            ...current,
            projects:
              typeof apiStats.projects === "number"
                ? apiStats.projects
                : Math.max(current.projects, list.length),
          }));
        }

        notifyProfileUpdated();
      } catch {
        // The dashboard layout still works if the backend is unavailable.
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadDashboard();

    return () => {
      active = false;
    };
  }, []);

  // Lock background scrolling while the profile editor is open.
  useEffect(() => {
    if (!profileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setProfileOpen(false);
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [profileOpen]);

  const displayName = profile?.name?.trim() || "VisionAI Creator";
  const displayEmail =
    typeof profile?.email === "string" ? profile.email : "Your account";

  const openProfileEditor = () => {
    setUploadMessage("");
    setUploadError("");
    setProfileOpen(true);
  };

  // Save the image only under this account's own key.
  const handleAvatarChange = async (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    // Allow selecting the same file again.
    event.target.value = "";

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setUploadError("Please select an image file.");
      setUploadMessage("");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadError("Choose an image smaller than 5 MB.");
      setUploadMessage("");
      return;
    }

    const currentUser = profile ?? readSavedUser();
    const avatarKey = getAvatarStorageKey(currentUser);

    if (!avatarKey) {
      setUploadError(
        "Your account details are missing. Please sign in again."
      );
      setUploadMessage("");
      return;
    }

    setUploading(true);
    setUploadError("");
    setUploadMessage("");

    try {
      const imageData = await optimizeImage(file);

      localStorage.setItem(avatarKey, imageData);
      setAvatar(imageData);

      // Update the Navbar immediately.
      notifyProfileUpdated();

      setUploadMessage("Photo saved! Press Done to close this window.");
    } catch (error) {
      setUploadError(
        error instanceof Error
          ? error.message
          : "Could not save your profile photo."
      );
    } finally {
      setUploading(false);
    }
  };

  // Remove only the currently signed-in user's picture.
  const handleRemoveAvatar = () => {
    const currentUser = profile ?? readSavedUser();
    const avatarKey = getAvatarStorageKey(currentUser);

    if (!avatarKey) {
      setUploadError("Account details are missing. Please sign in again.");
      setUploadMessage("");
      return;
    }

    try {
      localStorage.removeItem(avatarKey);
      setAvatar(null);
      setUploadError("");
      setUploadMessage("Photo removed. Press Done to close this window.");
      notifyProfileUpdated();
    } catch {
      setUploadError("Could not remove the photo. Please try again.");
      setUploadMessage("");
    }
  };

  const statCards = [
    {
      label: "Videos created",
      value: stats.videosCreated,
      icon: Video,
      color: "from-violet-500/20 to-purple-500/5",
      iconColor: "text-violet-300",
    },
    {
      label: "My projects",
      value: stats.projects,
      icon: FolderOpen,
      color: "from-cyan-500/20 to-blue-500/5",
      iconColor: "text-cyan-300",
    },
    {
      label: "Available credits",
      value: stats.credits,
      icon: Coins,
      color: "from-amber-500/20 to-orange-500/5",
      iconColor: "text-amber-300",
    },
    {
      label: "Templates used",
      value: stats.templates,
      icon: Clapperboard,
      color: "from-fuchsia-500/20 to-pink-500/5",
      iconColor: "text-fuchsia-300",
    },
  ];

  const recentProjects = projects.slice(0, 4);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#070811] text-white">
      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-600/[0.12] blur-[120px]" />
        <div className="absolute -right-40 top-80 h-96 w-96 rounded-full bg-cyan-500/[0.08] blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-fuchsia-600/[0.06] blur-[120px]" />
      </div>

      <main className="relative mx-auto max-w-7xl px-4 pb-12 pt-28 sm:px-6 sm:pt-32 lg:px-8">
        {/* Welcome */}
        <section className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/[0.08] px-3 py-1.5 text-xs font-semibold text-violet-200">
              <Sparkles className="h-3.5 w-3.5" />
              Your creative workspace
            </div>

            <h1 className="text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
              Welcome back,{" "}
              <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
                {displayName.split(" ")[0]}
              </span>
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
              Turn your next idea into something amazing. Your AI video studio
              is ready when you are.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={openProfileEditor}
              aria-label="Edit profile photo"
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-1.5 transition hover:border-violet-400/40 hover:bg-white/[0.08]"
            >
              <ProfileAvatar image={avatar} name={displayName} size="small" />
            </button>

            <Link
              to="/create"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-violet-600/20 transition hover:-translate-y-0.5 hover:brightness-110 sm:px-5"
            >
              <Plus className="h-4 w-4" />
              Create video
            </Link>
          </div>
        </section>

        {/* Statistics */}
        <section className="mb-8 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          {statCards.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className={`rounded-2xl border border-white/[0.08] bg-gradient-to-br ${stat.color} p-4 shadow-xl shadow-black/10 transition hover:-translate-y-0.5 hover:border-white/15 sm:p-5`}
              >
                <div className="mb-5 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-400 sm:text-sm">
                    {stat.label}
                  </span>
                  <Icon className={`h-5 w-5 shrink-0 ${stat.iconColor}`} />
                </div>

                <p className="text-2xl font-black tracking-tight sm:text-3xl">
                  {loading ? (
                    <span className="inline-block h-8 w-12 animate-pulse rounded-lg bg-white/10" />
                  ) : (
                    stat.value.toLocaleString()
                  )}
                </p>
              </div>
            );
          })}
        </section>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          {/* Main column */}
          <section className="xl:col-span-2">
            {/* Quick actions */}
            <div className="mb-6">
              <div className="mb-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-300">
                  Get started
                </p>
                <h2 className="mt-1 text-xl font-bold sm:text-2xl">
                  What will you create?
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <Link
                  to="/create"
                  className="group relative overflow-hidden rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-600/20 via-[#151329] to-[#0C0D19] p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-300/40"
                >
                  <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-violet-500/20 blur-3xl" />
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/15 text-violet-200">
                    <WandSparkles className="h-6 w-6" />
                  </div>
                  <h3 className="relative mt-5 font-bold">Text to video</h3>
                  <p className="relative mt-2 text-sm leading-6 text-slate-400">
                    Transform your prompt into an AI video idea.
                  </p>
                  <div className="relative mt-5 flex items-center gap-2 text-sm font-semibold text-violet-200">
                    Start creating
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>

                <Link
                  to="/templates"
                  className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-cyan-400/[0.04]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-500/10 text-cyan-200">
                    <Clapperboard className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-bold">Explore templates</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    Find a starting point for your next creative project.
                  </p>
                  <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-cyan-200">
                    Browse templates
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>

                <Link
                  to="/projects"
                  className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition duration-300 hover:-translate-y-1 hover:border-fuchsia-400/30 hover:bg-fuchsia-400/[0.04] sm:col-span-2 lg:col-span-1"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-fuchsia-400/20 bg-fuchsia-500/10 text-fuchsia-200">
                    <FolderOpen className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-bold">Your projects</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    Keep your creative work organized in one place.
                  </p>
                  <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-fuchsia-200">
                    View projects
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </div>
            </div>

            {/* Recent projects */}
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 sm:p-6">
              <div className="mb-5 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold sm:text-xl">
                    Recent projects
                  </h2>
                  <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                    Pick up where you left off.
                  </p>
                </div>

                <Link
                  to="/projects"
                  className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-violet-300 transition hover:text-violet-200 sm:text-sm"
                >
                  View all
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>

              {loading ? (
                <div className="space-y-3">
                  {[1, 2].map((item) => (
                    <div
                      key={item}
                      className="h-[76px] animate-pulse rounded-xl bg-white/[0.04]"
                    />
                  ))}
                </div>
              ) : recentProjects.length > 0 ? (
                <div className="space-y-3">
                  {recentProjects.map((project, index) => {
                    const title =
                      project.title || project.name || "Untitled project";
                    const projectId = project._id || project.id || index;

                    return (
                      <Link
                        key={projectId}
                        to="/projects"
                        className="group flex min-w-0 items-center gap-3 rounded-xl border border-white/[0.06] bg-black/10 p-3 transition hover:border-violet-400/20 hover:bg-white/[0.035] sm:gap-4 sm:p-4"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-violet-500/20 to-cyan-500/10 text-violet-200">
                          {project.thumbnail ? (
                            <img
                              src={project.thumbnail}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <Play className="h-5 w-5" />
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-white">
                            {title}
                          </p>
                          <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                            <CalendarDays className="h-3 w-3" />
                            {formatDate(project.createdAt)}
                          </p>
                        </div>

                        <span className="hidden rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-semibold capitalize text-slate-400 sm:inline-flex">
                          {project.status || "Project"}
                        </span>

                        <ChevronRight className="h-4 w-4 shrink-0 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-violet-300" />
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-white/10 px-5 py-9 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-300">
                    <FolderOpen className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-semibold">Your story starts here</h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-400">
                    Your recent projects will appear here once project data is
                    available.
                  </p>
                  <Link
                    to="/create"
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-violet-600/20 px-4 py-2.5 text-sm font-semibold text-violet-200 transition hover:bg-violet-600/30"
                  >
                    <Plus className="h-4 w-4" />
                    Create your first video
                  </Link>
                </div>
              )}
            </div>
          </section>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Credits */}
            <section className="relative overflow-hidden rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-600/20 via-[#11101F] to-[#0B0D17] p-5 sm:p-6">
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-violet-500/20 blur-3xl" />

              <div className="relative flex items-center justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-300/20 bg-violet-500/15 text-violet-200">
                  <Zap className="h-5 w-5" />
                </div>
                <span className="rounded-full border border-violet-300/20 bg-violet-500/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-violet-200">
                  {typeof profile?.plan === "string"
                    ? profile.plan
                    : "Your plan"}
                </span>
              </div>

              <p className="relative mt-5 text-sm font-medium text-slate-400">
                Available credits
              </p>
              <p className="relative mt-1 text-4xl font-black tracking-tight">
                {stats.credits.toLocaleString()}
              </p>
              <p className="relative mt-2 text-xs leading-5 text-slate-400">
                Credits available for the AI features supported by your account.
              </p>

              <Link
                to="/pricing"
                className="relative mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-violet-300/20 bg-violet-500/15 px-4 py-3 text-sm font-semibold text-violet-100 transition hover:bg-violet-500/25"
              >
                Explore plans
                <ArrowRight className="h-4 w-4" />
              </Link>
            </section>

            {/* Account */}
            <section className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-bold">Your account</h2>
                <button
                  type="button"
                  onClick={openProfileEditor}
                  aria-label="Edit profile photo"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-violet-400/30 hover:text-white"
                >
                  <Pencil className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 flex min-w-0 items-center gap-3">
                <ProfileAvatar image={avatar} name={displayName} />
                <div className="min-w-0">
                  <p className="truncate font-bold text-white">{displayName}</p>
                  <p className="mt-1 truncate text-xs text-slate-400">
                    {displayEmail}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Signed in
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={openProfileEditor}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-violet-400/25 hover:bg-violet-500/[0.07] hover:text-white"
              >
                <UserRound className="h-4 w-4" />
                Manage profile photo
              </button>
            </section>

            {/* Workspace links */}
            <section className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-300">
                  <Activity className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-bold">Workspace overview</h2>
                  <p className="text-xs text-slate-500">
                    Your creative tools
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-1">
                <Link
                  to="/create"
                  className="flex items-center justify-between rounded-xl px-3 py-3 text-sm text-slate-300 transition hover:bg-white/[0.04] hover:text-white"
                >
                  <span className="flex items-center gap-3">
                    <WandSparkles className="h-4 w-4 text-violet-300" />
                    Video creator
                  </span>
                  <ChevronRight className="h-4 w-4 text-slate-500" />
                </Link>

                <Link
                  to="/projects"
                  className="flex items-center justify-between rounded-xl px-3 py-3 text-sm text-slate-300 transition hover:bg-white/[0.04] hover:text-white"
                >
                  <span className="flex items-center gap-3">
                    <BarChart3 className="h-4 w-4 text-cyan-300" />
                    Project workspace
                  </span>
                  <ChevronRight className="h-4 w-4 text-slate-500" />
                </Link>

                <Link
                  to="/templates"
                  className="flex items-center justify-between rounded-xl px-3 py-3 text-sm text-slate-300 transition hover:bg-white/[0.04] hover:text-white"
                >
                  <span className="flex items-center gap-3">
                    <ImagePlus className="h-4 w-4 text-fuchsia-300" />
                    Creative templates
                  </span>
                  <ChevronRight className="h-4 w-4 text-slate-500" />
                </Link>
              </div>
            </section>
          </aside>
        </div>

        {/* Bottom CTA */}
        <section className="relative mt-8 overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-r from-violet-600/15 via-[#11101E] to-cyan-500/[0.08] p-5 sm:p-7">
          <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-cyan-400/[0.08] blur-3xl" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3 sm:items-center sm:gap-4">
              <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-violet-300/20 bg-violet-500/10 text-violet-200 sm:flex">
                <Sparkles className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-lg font-bold sm:text-xl">
                  Have a new idea?
                </h2>
                <p className="mt-1 max-w-xl text-sm leading-6 text-slate-400">
                  Start with a prompt, explore your creative options, and build
                  your next VisionAI project.
                </p>
              </div>
            </div>

            <Link
              to="/create"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#11101E] transition hover:bg-violet-100"
            >
              Start creating
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      {/* Profile editor modal */}
      {profileOpen && (
        <div className="fixed inset-0 z-[100] grid place-items-center p-3 sm:p-5">
          <button
            type="button"
            aria-label="Close profile editor"
            onClick={() => setProfileOpen(false)}
            className="absolute inset-0 cursor-default bg-black/75 backdrop-blur-sm"
          />

          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-dialog-title"
            className="relative z-10 max-h-[85dvh] w-full max-w-md overflow-y-auto rounded-2xl border border-white/10 bg-[#0C0E19] p-5 shadow-2xl shadow-black/60 sm:p-6"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-300">
                  Account settings
                </p>
                <h2
                  id="profile-dialog-title"
                  className="mt-1 text-xl font-bold text-white"
                >
                  Edit profile photo
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Personalize your VisionAI account.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setProfileOpen(false)}
                aria-label="Close profile editor"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-col items-center rounded-2xl border border-white/[0.07] bg-white/[0.025] px-4 py-6">
              <div className="relative">
                <ProfileAvatar image={avatar} name={displayName} />

                <span className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#0C0E19] bg-violet-500 text-white">
                  <Pencil className="h-3.5 w-3.5" />
                </span>
              </div>

              <h3 className="mt-4 max-w-full truncate text-base font-bold text-white">
                {displayName}
              </h3>
              <p className="mt-1 max-w-full truncate text-sm text-slate-400">
                {displayEmail}
              </p>
              <p className="mt-3 text-center text-xs leading-5 text-slate-500">
                Choose an image for your profile. It will appear in the Navbar
                too.
              </p>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-violet-600/15 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {uploading ? (
                <LoaderCircle className="h-4 w-4 animate-spin" />
              ) : (
                <Upload className="h-4 w-4" />
              )}
              {uploading
                ? "Saving photo..."
                : avatar
                  ? "Change photo"
                  : "Upload photo"}
            </button>

            {avatar && (
              <button
                type="button"
                onClick={handleRemoveAvatar}
                disabled={uploading}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-red-400/15 bg-red-500/[0.05] px-4 py-3 text-sm font-semibold text-red-300 transition hover:border-red-400/30 hover:bg-red-500/10 disabled:opacity-50"
              >
                <Trash2 className="h-4 w-4" />
                Remove photo
              </button>
            )}

            {uploadMessage && (
              <p
                role="status"
                className="mt-3 rounded-xl border border-emerald-400/15 bg-emerald-500/[0.06] px-3 py-2.5 text-center text-xs text-emerald-300"
              >
                {uploadMessage}
              </p>
            )}

            {uploadError && (
              <p
                role="alert"
                className="mt-3 rounded-xl border border-red-400/15 bg-red-500/[0.06] px-3 py-2.5 text-center text-xs text-red-300"
              >
                {uploadError}
              </p>
            )}

            {/* Done closes the modal; it does not delete the saved photo. */}
            <button
              type="button"
              onClick={() => setProfileOpen(false)}
              disabled={uploading}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white px-4 py-3 text-sm font-bold text-[#11101E] transition hover:bg-violet-100 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <CheckCircle2 className="h-4 w-4" />
              Done
            </button>

            <p className="mt-3 text-center text-[11px] leading-5 text-slate-500">
              Maximum file size: 5 MB. Your photo is saved for this account in
              this browser.
            </p>
          </section>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
