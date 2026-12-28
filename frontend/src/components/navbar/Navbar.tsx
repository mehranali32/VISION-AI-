
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  Sparkles,
  LogIn,
  LogOut,
  UserPlus,
  ChevronDown,
  LayoutDashboard,
  Mail,
  WandSparkles,
  House,
  Layers3,
  Gem,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

type Profile = {
  name?: string;
  email?: string;
  _id?: string;
  id?: string | number;
  userId?: string | number;
  avatar?: string;
  avatarUrl?: string;
  profileImage?: string;
  profilePhoto?: string;
  profilePicture?: string;
  photoURL?: string;
  imageUrl?: string;
  photo?: string;
  image?: string;
  [key: string]: unknown;
};

// Keep this identity logic identical in Dashboard.tsx.
function getAvatarStorageKey(user: Profile | null): string | null {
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

function getSavedAvatar(user: Profile | null): string | null {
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

function ProfileAvatar({
  image,
  name,
  className,
  showStatus = false,
}: {
  image: string | null;
  name: string;
  className: string;
  showStatus?: boolean;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [image]);

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 font-black text-white ${className}`}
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

      {showStatus && (
        <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#080A14] bg-emerald-400" />
      )}
    </div>
  );
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [avatar, setAvatar] = useState<string | null>(null);

  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const profileRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { name: "Home", path: "/", icon: House },
    { name: "Create", path: "/create", icon: WandSparkles },
    { name: "Templates", path: "/templates", icon: Layers3 },
    { name: "Pricing", path: "/pricing", icon: Gem },
  ];

  // Load the currently signed-in user's own photo.
  useEffect(() => {
    const refreshProfile = () => {
      if (!isAuthenticated) {
        setProfile(null);
        setAvatar(null);
        return;
      }

      try {
        const savedUser = localStorage.getItem("visionai_user");
        const user: Profile | null = savedUser
          ? JSON.parse(savedUser)
          : null;

        setProfile(user);
        setAvatar(getSavedAvatar(user));
      } catch {
        setProfile(null);
        setAvatar(null);
      }
    };

    refreshProfile();

    window.addEventListener("visionai-profile-updated", refreshProfile);
    window.addEventListener("storage", refreshProfile);

    return () => {
      window.removeEventListener(
        "visionai-profile-updated",
        refreshProfile
      );
      window.removeEventListener("storage", refreshProfile);
    };
  }, [isAuthenticated]);

  useEffect(() => {
    setIsOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setProfileOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setProfileOpen(false);
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMenus = () => {
    setIsOpen(false);
    setProfileOpen(false);
  };

  const handleLogout = () => {
    closeMenus();
    logout();
    navigate("/", { replace: true });
  };

  const displayName = profile?.name?.trim() || "VisionAI User";
  const displayEmail = profile?.email || "Your account";

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="absolute inset-0 border-b border-white/[0.08] bg-[#080A14]/90 shadow-2xl shadow-black/30 backdrop-blur-2xl" />

      <div className="pointer-events-none absolute left-[15%] top-0 h-24 w-56 -translate-y-1/2 rounded-full bg-violet-600/20 blur-3xl" />
      <div className="pointer-events-none absolute right-[15%] top-0 h-24 w-56 -translate-y-1/2 rounded-full bg-cyan-500/15 blur-3xl" />

      <div className="relative mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenus}
          aria-label="VisionAI home"
          className="group flex shrink-0 items-center gap-2.5"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-2xl bg-violet-500/60 blur-md transition duration-500 group-hover:bg-cyan-400/50" />

            <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-violet-600 via-purple-600 to-cyan-500 shadow-lg shadow-violet-500/20 transition duration-300 group-hover:rotate-6 group-hover:scale-110">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
          </div>

          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tight text-white sm:text-[22px]">
              Vision
              <span className="bg-gradient-to-r from-cyan-300 to-sky-400 bg-clip-text text-transparent">
                AI
              </span>
            </span>

            <span className="-mt-0.5 hidden text-[9px] font-bold uppercase tracking-[0.22em] text-slate-400 sm:block">
              Create beyond limits
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 rounded-2xl border border-white/10 bg-[#111321]/95 p-1.5 shadow-xl md:flex"
        >
          {navLinks.map(({ name, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-[13px] transition-all lg:px-4 ${
                  isActive
                    ? "border-violet-300/30 bg-violet-500/20 text-white"
                    : "border-transparent text-slate-300 hover:border-white/10 hover:bg-white/[0.06] hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`h-[17px] w-[17px] ${
                      isActive ? "text-cyan-300" : "text-slate-400"
                    }`}
                  />
                  <span className="font-bold tracking-wide">{name}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop account */}
        <div className="hidden shrink-0 items-center gap-3 md:flex">
          {!isAuthenticated ? (
            <>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-white/[0.07] hover:text-white"
              >
                <LogIn className="h-4 w-4 text-violet-300" />
                Login
              </Link>

              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-violet-600/20 transition hover:-translate-y-0.5 hover:brightness-110"
              >
                <UserPlus className="h-4 w-4" />
                Get Started
                <WandSparkles className="h-4 w-4 text-cyan-200" />
              </Link>
            </>
          ) : (
            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => setProfileOpen((previous) => !previous)}
                aria-expanded={profileOpen}
                aria-haspopup="menu"
                aria-label="Open account menu"
                className={`flex items-center gap-2.5 rounded-2xl border p-1.5 pr-3 transition ${
                  profileOpen
                    ? "border-violet-400/40 bg-violet-500/10"
                    : "border-white/10 bg-white/[0.04] hover:border-violet-400/30 hover:bg-white/[0.08]"
                }`}
              >
                <ProfileAvatar
                  image={avatar}
                  name={displayName}
                  className="h-9 w-9 rounded-xl text-sm"
                  showStatus
                />

                <div className="max-w-28 text-left">
                  <p className="truncate text-xs font-bold text-white">
                    {displayName}
                  </p>
                  <p className="text-[10px] font-medium text-slate-400">
                    Personal account
                  </p>
                </div>

                <ChevronDown
                  className={`ml-1 h-4 w-4 text-slate-400 transition-transform ${
                    profileOpen ? "rotate-180 text-violet-300" : ""
                  }`}
                />
              </button>

              {profileOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-[calc(100%+14px)] w-[min(18rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-white/10 bg-[#0C0E19] p-2 shadow-2xl shadow-black/50"
                >
                  <div className="flex items-center gap-3 rounded-xl bg-gradient-to-br from-violet-500/15 to-cyan-500/[0.07] p-3">
                    <ProfileAvatar
                      image={avatar}
                      name={displayName}
                      className="h-12 w-12 rounded-2xl text-lg"
                    />

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-white">
                        {displayName}
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 truncate text-xs text-slate-400">
                        <Mail className="h-3 w-3 shrink-0" />
                        {displayEmail}
                      </p>
                    </div>
                  </div>

                  <div className="my-2 h-px bg-white/[0.08]" />

                  <Link
                    to="/dashboard"
                    role="menuitem"
                    onClick={closeMenus}
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-200 transition hover:bg-violet-500/10 hover:text-white"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/15 bg-violet-500/10 text-violet-300">
                      <LayoutDashboard className="h-4 w-4" />
                    </span>
                    <span className="flex-1">Dashboard</span>
                    <span className="text-xs text-slate-500">→</span>
                  </Link>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleLogout}
                    className="mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold text-red-300 transition hover:bg-red-500/10"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-red-400/15 bg-red-500/[0.08]">
                      <LogOut className="h-4 w-4" />
                    </span>
                    <span className="flex-1">Log out</span>
                  </button>

                  <p className="px-3 pb-1 pt-2 text-center text-[10px] text-slate-500">
                    VisionAI Studio · Your creative space
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((previous) => !previous)}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 transition hover:border-violet-400/30 hover:bg-violet-500/10 md:hidden"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation */}
      <div
        className={`relative overflow-hidden border-t border-white/[0.07] bg-[#090B15] transition-all duration-300 md:hidden ${
          isOpen
            ? "max-h-[750px] border-b border-white/10 opacity-100"
            : "pointer-events-none max-h-0 border-b-transparent opacity-0"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 pb-5 pt-4 sm:px-6">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {navLinks.map(({ name, path, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                end={path === "/"}
                onClick={closeMenus}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl border px-4 py-3.5 text-sm font-semibold transition ${
                    isActive
                      ? "border-violet-400/25 bg-violet-500/15 text-white"
                      : "border-transparent text-slate-200 hover:border-white/10 hover:bg-white/[0.05]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                          isActive
                            ? "bg-violet-500/20 text-cyan-300"
                            : "bg-white/[0.04] text-slate-400"
                        }`}
                      >
                        <Icon className="h-[17px] w-[17px]" />
                      </span>
                      {name}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 -rotate-90 ${
                        isActive ? "text-cyan-300" : "text-slate-600"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="my-4 h-px bg-white/[0.08]" />

          {!isAuthenticated ? (
            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/login"
                onClick={closeMenus}
                className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3 text-sm font-semibold text-white"
              >
                <LogIn className="h-4 w-4 text-violet-300" />
                Login
              </Link>

              <Link
                to="/register"
                onClick={closeMenus}
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-3 py-3 text-sm font-bold text-white"
              >
                <UserPlus className="h-4 w-4" />
                Get Started
              </Link>
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-3">
              <div className="flex items-center gap-3">
                <ProfileAvatar
                  image={avatar}
                  name={displayName}
                  className="h-12 w-12 rounded-2xl text-lg"
                  showStatus
                />

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-white">
                    {displayName}
                  </p>
                  <p className="truncate text-xs text-slate-400">
                    {displayEmail}
                  </p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                    Signed in
                  </p>
                </div>
              </div>

              <Link
                to="/dashboard"
                onClick={closeMenus}
                className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-violet-400/20 bg-violet-500/10 px-3 py-3 text-sm font-semibold text-violet-200"
              >
                <LayoutDashboard className="h-4 w-4" />
                Open Dashboard
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-red-400/15 bg-red-500/[0.06] px-3 py-3 text-sm font-semibold text-red-300"
              >
                <LogOut className="h-4 w-4" />
                Log out of VisionAI
              </button>
            </div>
          )}

          <p className="mt-4 text-center text-[10px] tracking-wide text-slate-600">
            VISIONAI STUDIO · CREATE BEYOND LIMITS
          </p>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
