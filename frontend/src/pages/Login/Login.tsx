import {
  FormEvent,
  useState,
} from "react";
import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  LogIn,
  Sparkles,
  ShieldCheck,
  Zap,
  ArrowRight,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Login failed. Please try again."
        );
      }

      if (!data.token || !data.user) {
        throw new Error(
          "Invalid server response. Please try again."
        );
      }

      /* ==================== SAVE AUTH DATA ==================== */

      localStorage.setItem(
        "visionai_token",
        data.token
      );

      localStorage.setItem(
        "visionai_user",
        JSON.stringify({
          ...data.user,
          rememberMe,
          loginTime: new Date().toISOString(),
        })
      );

      /* ==================== UPDATE AUTH CONTEXT ==================== */

      login();

      /* ==================== REDIRECT ==================== */

      const from =
        (
          location.state as {
            from?: {
              pathname?: string;
            };
          } | null
        )?.from?.pathname || "/dashboard";

      navigate(from, {
        replace: true,
      });
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-linear-to-br from-slate-950 via-violet-950/20 to-slate-950 px-4 pb-10 pt-24 text-white sm:px-6">
      <div className="mx-auto grid min-h-[calc(100vh-7rem)] max-w-6xl items-center gap-8 lg:grid-cols-2">

        {/* ==================== LEFT SIDE ==================== */}

        <section className="hidden lg:block">
          <div className="max-w-xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-sm font-semibold text-violet-300">
              <Sparkles className="h-4 w-4" />
              Welcome Back to VisionAI
            </div>

            <h1 className="text-5xl font-black leading-tight xl:text-6xl">
              Create.
              <br />
              Imagine.
              <br />
              <span className="bg-linear-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                Bring Ideas to Life.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-7 text-white/50">
              Sign in to your VisionAI workspace and continue
              creating powerful AI-generated videos.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
                <Zap className="mb-3 h-5 w-5 text-violet-400" />

                <p className="text-sm font-bold text-white">
                  Fast Creation
                </p>

                <p className="mt-1 text-xs leading-5 text-white/40">
                  Turn ideas into videos quickly.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
                <Sparkles className="mb-3 h-5 w-5 text-cyan-400" />

                <p className="text-sm font-bold text-white">
                  AI Powered
                </p>

                <p className="mt-1 text-xs leading-5 text-white/40">
                  Create engaging visual content.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
                <ShieldCheck className="mb-3 h-5 w-5 text-emerald-400" />

                <p className="text-sm font-bold text-white">
                  Your Workspace
                </p>

                <p className="mt-1 text-xs leading-5 text-white/40">
                  Keep your projects organized.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== LOGIN CARD ==================== */}

        <section className="mx-auto w-full max-w-md">
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-2xl shadow-violet-950/30 backdrop-blur-2xl sm:p-8">

            {/* Header */}

            <div className="mb-7 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-violet-600 to-cyan-500 shadow-lg shadow-violet-500/25">
                <LogIn className="h-6 w-6 text-white" />
              </div>

              <h2 className="text-2xl font-black sm:text-3xl">
                Welcome Back
              </h2>

              <p className="mt-2 text-sm text-white/40">
                Sign in to continue to your VisionAI account.
              </p>
            </div>

            {/* Error */}

            {error && (
              <div className="mb-5 rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm leading-5 text-red-300">
                {error}
              </div>
            )}

            {/* Form */}

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              {/* Email */}

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-white/80"
                >
                  Email Address
                </label>

                <div className="relative">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/30" />

                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) =>
                      setEmail(event.target.value)
                    }
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-black/20 py-3.5 pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-violet-500/60 focus:bg-white/[0.06] focus:ring-2 focus:ring-violet-500/10"
                  />
                </div>
              </div>

              {/* Password */}

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-white/80"
                >
                  Password
                </label>

                <div className="relative">
                  <Lock className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/30" />

                  <input
                    id="password"
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) =>
                      setPassword(event.target.value)
                    }
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-white/10 bg-black/20 py-3.5 pl-12 pr-12 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-violet-500/60 focus:bg-white/[0.06] focus:ring-2 focus:ring-violet-500/10"
                  />

                  <button
                    type="button"
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                    onClick={() =>
                      setShowPassword(
                        (previous) => !previous
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-white/30 transition hover:bg-white/5 hover:text-white/70"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember + Forgot */}

              <div className="flex flex-col gap-3 text-sm min-[400px]:flex-row min-[400px]:items-center min-[400px]:justify-between">
                <label className="flex cursor-pointer items-center gap-2 text-white/50">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(event) =>
                      setRememberMe(
                        event.target.checked
                      )
                    }
                    className="h-4 w-4 rounded border-white/20 bg-white/5 accent-violet-600"
                  />

                  Remember me
                </label>

                <Link
                  to="/forgot-password"
                  className="font-semibold text-violet-400 transition hover:text-violet-300"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Login Button */}

              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-violet-600 to-cyan-500 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-500/20 transition duration-300 hover:scale-[1.01] hover:shadow-violet-500/40 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
              >
                {loading ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In

                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}

            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-white/10" />

              <span className="text-xs text-white/30">
                OR
              </span>

              <div className="h-px flex-1 bg-white/10" />
            </div>

            {/* Google */}

            <button
              type="button"
              onClick={() => {
                console.log(
                  "Google authentication will be added later."
                );
              }}
              className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-black text-slate-900">
                G
              </span>

              Continue with Google
            </button>

            {/* Register */}

            <p className="mt-7 text-center text-sm text-white/40">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-bold text-violet-400 transition hover:text-violet-300"
              >
                Create account
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Login;