import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  UserPlus,
  Sparkles,
  ShieldCheck,
  Check,
  ArrowRight,
  Video,
  WandSparkles,
  AlertCircle,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

type RegisterResponse = {
  message?: string;
  token?: string;
  user?: unknown;
};

function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [acceptTerms, setAcceptTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const inputClass =
    "h-12 w-full rounded-xl border border-white/10 bg-black/30 text-sm text-white outline-none transition-all duration-200 placeholder:text-white/25 hover:border-white/20 focus:border-violet-400/70 focus:bg-white/[0.04] focus:ring-4 focus:ring-violet-500/10 sm:h-[3.25rem]";

  const labelClass =
    "mb-2 block text-sm font-semibold text-white/80";

  // Password strength
  const getPasswordStrength = () => {
    if (!password) {
      return {
        label: "",
        level: 0,
        color: "bg-white/10",
      };
    }

    const checks = [
      password.length >= 8,
      /[a-z]/.test(password),
      /[A-Z]/.test(password),
      /[0-9]/.test(password),
      /[^a-zA-Z0-9]/.test(password),
    ].filter(Boolean).length;

    if (password.length < 8 || checks <= 2) {
      return {
        label: "Weak",
        level: 1,
        color: "bg-rose-400",
      };
    }

    if (checks <= 3) {
      return {
        label: "Medium",
        level: 2,
        color: "bg-amber-400",
      };
    }

    return {
      label: "Strong",
      level: 3,
      color: "bg-emerald-400",
    };
  };

  const passwordStrength = getPasswordStrength();

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setError("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (
      !trimmedName ||
      !trimmedEmail ||
      !password ||
      !confirmPassword
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (trimmedName.length < 2) {
      setError("Name must contain at least 2 characters.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!acceptTerms) {
      setError("Please accept the terms and conditions.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            password,
          }),
        }
      );

      const data = (await response
        .json()
        .catch(() => ({}))) as RegisterResponse;

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Registration failed. Please try again."
        );
      }

      if (!data.token || !data.user) {
        throw new Error(
          "Invalid server response. Please try again."
        );
      }

      // Save authentication data
      localStorage.setItem("visionai_token", data.token);

      localStorage.setItem(
        "visionai_user",
        JSON.stringify(data.user)
      );

      // Update the existing authentication context
      login();

      // Redirect to the dashboard
      navigate("/dashboard", {
        replace: true,
      });
    } catch (error) {
      if (error instanceof TypeError) {
        setError(
          "Unable to connect to VisionAI. Please check that the backend server is running."
        );
      } else {
        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#05040b] px-4 pb-10 pt-24 text-white sm:px-6 sm:pb-14 sm:pt-28 lg:px-8">
      {/* ==================== BACKGROUND EFFECTS ==================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-violet-600/15 blur-[110px] sm:h-[28rem] sm:w-[28rem]" />

        <div className="absolute -right-40 top-1/4 h-80 w-80 rounded-full bg-cyan-500/10 blur-[110px] sm:h-[30rem] sm:w-[30rem]" />

        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-fuchsia-600/10 blur-[110px]" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.09),transparent_55%)]" />
      </div>

      {/* ==================== MAIN LAYOUT ==================== */}

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-7 sm:gap-9 lg:min-h-[calc(100vh-9rem)] lg:grid-cols-[minmax(0,1fr)_minmax(400px,480px)] lg:gap-12 xl:gap-20">

        {/* ==================== BRAND / HERO SECTION ==================== */}

        <section className="mx-auto w-full max-w-md lg:max-w-none">
          {/* Compact mobile introduction */}

          <div className="mb-6 text-center lg:hidden">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/[0.08] px-3.5 py-2 text-xs font-semibold text-violet-200 sm:text-sm">
              <Sparkles className="h-4 w-4 text-violet-400" />

              Your creativity, powered by AI
            </div>

            <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
              Turn ideas into{" "}
              <span className="bg-linear-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                videos.
              </span>
            </h1>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-white/45">
              Create your account and begin your VisionAI journey.
            </p>
          </div>

          {/* Full desktop introduction */}

          <div className="hidden lg:block">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-sm font-semibold text-violet-200">
              <Sparkles className="h-4 w-4 text-violet-400" />

              Welcome to VisionAI Studio
            </div>

            <h1 className="text-5xl font-black leading-[1.12] tracking-tight xl:text-6xl">
              Your Ideas.
              <br />
              Your Vision.
              <br />

              <span className="bg-linear-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                Your Videos.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-white/50 xl:text-lg">
              Turn your imagination into engaging video content.
              Create projects, explore creative possibilities,
              and bring your ideas to life with VisionAI.
            </p>

            {/* Feature cards */}

            <div className="mt-9 max-w-lg space-y-3">
              <div className="group flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4 transition duration-300 hover:border-violet-400/25 hover:bg-white/[0.055]">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/15 bg-violet-500/10">
                  <WandSparkles className="h-5 w-5 text-violet-300" />
                </div>

                <div>
                  <h3 className="font-bold text-white">
                    AI-Powered Creativity
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-white/40">
                    Transform simple prompts into creative video
                    concepts.
                  </p>
                </div>
              </div>

              <div className="group flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4 transition duration-300 hover:border-cyan-400/25 hover:bg-white/[0.055]">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-500/10">
                  <Video className="h-5 w-5 text-cyan-300" />
                </div>

                <div>
                  <h3 className="font-bold text-white">
                    Your Creative Workspace
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-white/40">
                    Keep your account and video projects organized
                    in one place.
                  </p>
                </div>
              </div>

              <div className="group flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4 transition duration-300 hover:border-emerald-400/25 hover:bg-white/[0.055]">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/15 bg-emerald-500/10">
                  <ShieldCheck className="h-5 w-5 text-emerald-300" />
                </div>

                <div>
                  <h3 className="font-bold text-white">
                    Easy to Get Started
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-white/40">
                    Create an account and begin exploring the
                    platform.
                  </p>
                </div>
              </div>
            </div>

            {/* Small trust indicator */}

            <div className="mt-7 flex items-center gap-2 text-xs text-white/35">
              <Check className="h-4 w-4 text-emerald-400" />

              A simple starting point for your creative journey
            </div>
          </div>
        </section>

        {/* ==================== REGISTER CARD ==================== */}

        <section className="mx-auto w-full max-w-md">
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0c0a15]/85 p-5 shadow-2xl shadow-violet-950/30 backdrop-blur-2xl sm:rounded-[2rem] sm:p-7 md:p-8">
            {/* Card glow */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-violet-500/[0.09] blur-[75px]"
            />

            <div className="relative">
              {/* ==================== CARD HEADER ==================== */}

              <div className="mb-7 text-center sm:mb-8">
                <div className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-linear-to-br from-violet-600 via-purple-600 to-cyan-500 shadow-xl shadow-violet-500/20">
                  <UserPlus className="h-7 w-7 text-white" />

                  <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#0c0a15] bg-cyan-400">
                    <Sparkles className="h-3 w-3 text-slate-950" />
                  </span>
                </div>

                <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
                  Create Account
                </h2>

                <p className="mt-2 text-sm leading-6 text-white/45">
                  Join VisionAI and bring your ideas to life.
                </p>
              </div>

              {/* ==================== ERROR MESSAGE ==================== */}

              {error && (
                <div
                  id="register-error"
                  role="alert"
                  aria-live="polite"
                  className="mb-5 flex items-start gap-3 rounded-xl border border-rose-400/20 bg-rose-500/[0.08] p-3.5 text-sm leading-5 text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />

                  <span>{error}</span>
                </div>
              )}

              {/* ==================== FORM ==================== */}

              <form
                onSubmit={handleSubmit}
                aria-describedby={error ? "register-error" : undefined}
                className="space-y-4 sm:space-y-5"
              >
                {/* Full Name */}

                <div>
                  <label htmlFor="name" className={labelClass}>
                    Full Name
                  </label>

                  <div className="group relative">
                    <User className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-white/35 transition group-focus-within:text-violet-300" />

                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      autoCapitalize="words"
                      minLength={2}
                      maxLength={100}
                      required
                      disabled={loading}
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Enter your full name"
                      className={`${inputClass} pl-11 pr-4`}
                    />
                  </div>
                </div>

                {/* Email Address */}

                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email Address
                  </label>

                  <div className="group relative">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-white/35 transition group-focus-within:text-violet-300" />

                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      autoCapitalize="none"
                      spellCheck={false}
                      maxLength={254}
                      required
                      disabled={loading}
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="you@example.com"
                      className={`${inputClass} pl-11 pr-4`}
                    />
                  </div>
                </div>

                {/* Password */}

                <div>
                  <label htmlFor="password" className={labelClass}>
                    Password
                  </label>

                  <div className="group relative">
                    <Lock className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-white/35 transition group-focus-within:text-violet-300" />

                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      minLength={8}
                      required
                      disabled={loading}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="Create a strong password"
                      className={`${inputClass} pl-11 pr-12`}
                    />

                    <button
                      type="button"
                      disabled={loading}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      aria-pressed={showPassword}
                      onClick={() => setShowPassword((previous) => !previous)}
                      className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-white/40 transition hover:bg-white/[0.07] hover:text-white disabled:opacity-40"
                    >
                      {showPassword ? (
                        <EyeOff className="h-[18px] w-[18px]" />
                      ) : (
                        <Eye className="h-[18px] w-[18px]" />
                      )}
                    </button>
                  </div>

                  {/* Password Strength */}

                  {password && (
                    <div className="mt-3">
                      <div
                        className="flex gap-1.5"
                        aria-label={`Password strength: ${passwordStrength.label}`}
                      >
                        {[1, 2, 3].map((segment) => (
                          <div
                            key={segment}
                            className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                              passwordStrength.level >= segment
                                ? passwordStrength.color
                                : "bg-white/10"
                            }`}
                          />
                        ))}
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-3">
                        <span className="text-xs text-white/35">
                          Use 8+ characters with a mix of character types.
                        </span>

                        <span
                          className={`shrink-0 text-xs font-semibold ${
                            passwordStrength.level === 1
                              ? "text-rose-300"
                              : passwordStrength.level === 2
                                ? "text-amber-300"
                                : "text-emerald-300"
                          }`}
                        >
                          {passwordStrength.label}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Confirm Password */}

                <div>
                  <label
                    htmlFor="confirmPassword"
                    className={labelClass}
                  >
                    Confirm Password
                  </label>

                  <div className="group relative">
                    <Lock className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-white/35 transition group-focus-within:text-violet-300" />

                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      autoComplete="new-password"
                      minLength={8}
                      required
                      disabled={loading}
                      value={confirmPassword}
                      onChange={(event) =>
                        setConfirmPassword(event.target.value)
                      }
                      placeholder="Enter your password again"
                      aria-invalid={
                        confirmPassword.length > 0 &&
                        password !== confirmPassword
                      }
                      className={`${inputClass} pl-11 pr-12`}
                    />

                    <button
                      type="button"
                      disabled={loading}
                      aria-label={
                        showConfirmPassword
                          ? "Hide confirmation password"
                          : "Show confirmation password"
                      }
                      aria-pressed={showConfirmPassword}
                      onClick={() =>
                        setShowConfirmPassword((previous) => !previous)
                      }
                      className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-white/40 transition hover:bg-white/[0.07] hover:text-white disabled:opacity-40"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-[18px] w-[18px]" />
                      ) : (
                        <Eye className="h-[18px] w-[18px]" />
                      )}
                    </button>
                  </div>

                  {confirmPassword && password !== confirmPassword && (
                    <p className="mt-2 text-xs text-rose-300">
                      Passwords do not match.
                    </p>
                  )}

                  {confirmPassword &&
                    password === confirmPassword &&
                    password.length >= 8 && (
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-emerald-300">
                        <Check className="h-3.5 w-3.5" />
                        Passwords match.
                      </p>
                    )}
                </div>

                {/* Terms and Conditions */}

                <label className="flex cursor-pointer items-start gap-3 pt-1 text-sm text-white/50">
                  <input
                    id="acceptTerms"
                    name="acceptTerms"
                    type="checkbox"
                    required
                    disabled={loading}
                    checked={acceptTerms}
                    onChange={(event) =>
                      setAcceptTerms(event.target.checked)
                    }
                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-white/20 bg-white/5 accent-violet-500 focus:ring-2 focus:ring-violet-500/30"
                  />

                  <span className="leading-5">
                    I agree to the{" "}
                    <Link
                      to="/terms"
                      className="font-semibold text-violet-300 underline-offset-4 transition hover:text-violet-200 hover:underline"
                    >
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link
                      to="/privacy"
                      className="font-semibold text-violet-300 underline-offset-4 transition hover:text-violet-200 hover:underline"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>

                {/* ==================== SUBMIT BUTTON ==================== */}

                <button
                  type="submit"
                  disabled={loading}
                  className="group relative mt-2 flex min-h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-linear-to-r from-violet-600 via-purple-600 to-cyan-500 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-600/20 transition duration-300 hover:shadow-xl hover:shadow-violet-500/25 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-400/30 disabled:cursor-not-allowed disabled:opacity-60 sm:min-h-[3.25rem]"
                >
                  <span className="absolute inset-0 bg-white/10 opacity-0 transition duration-300 group-hover:opacity-100" />

                  <span className="relative flex items-center justify-center gap-2">
                    {loading ? (
                      <>
                        <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />

                        Creating your account...
                      </>
                    ) : (
                      <>
                        Create Account

                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </>
                    )}
                  </span>
                </button>

                {/* Small reassurance */}

                <p className="flex items-center justify-center gap-2 text-center text-xs leading-5 text-white/30">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400/70" />

                  Your account information is handled securely.
                </p>
              </form>

              {/* ==================== LOGIN LINK ==================== */}

              <div className="my-6 flex items-center gap-4 sm:my-7">
                <div className="h-px flex-1 bg-white/[0.08]" />

                <span className="text-xs text-white/30">
                  ALREADY A MEMBER?
                </span>

                <div className="h-px flex-1 bg-white/[0.08]" />
              </div>

              <p className="text-center text-sm text-white/50">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-bold text-violet-300 transition hover:text-cyan-300"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </div>

          {/* Bottom note */}

          <p className="mt-5 px-3 text-center text-xs leading-5 text-white/25">
            Start creating with VisionAI, one idea at a time.
          </p>
        </section>
      </div>
    </main>
  );
}

export default Register;