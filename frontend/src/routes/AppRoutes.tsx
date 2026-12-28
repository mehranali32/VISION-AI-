import {
  BrowserRouter,
  Link,
  Route,
  Routes,
} from "react-router-dom";

import { AuthProvider } from "../context/AuthContext";

import Navbar from "../components/navbar/Navbar";

import Home from "../pages/Home/Home";
import Dashboard from "../pages/Dashboard/Dashboard";
import CreateVideo from "../pages/CreateVideo/CreateVideo";
import Projects from "../pages/Projects/Projects";
import Templates from "../pages/Templates/Templates";
import Pricing from "../pages/Pricing/Pricing";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";

import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          {/* ==================== PUBLIC ROUTES ==================== */}

          <Route path="/" element={<Home />} />

          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />

          <Route path="/pricing" element={<Pricing />} />

          <Route path="/templates" element={<Templates />} />

          {/* ==================== PROTECTED ROUTES ==================== */}

          <Route element={<ProtectedRoute />}>
            <Route
              path="/dashboard"
              element={<Dashboard />}
            />

            <Route
              path="/create"
              element={<CreateVideo />}
            />

            <Route
              path="/projects"
              element={<Projects />}
            />
          </Route>

          {/* ==================== 404 ==================== */}

          <Route
            path="*"
            element={
              <main className="flex min-h-screen items-center justify-center bg-linear-to-br from-slate-950 via-violet-950/20 to-slate-950 px-6 text-white">
                <div className="text-center">
                  <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
                    VisionAI
                  </p>

                  <h1 className="text-6xl font-black sm:text-7xl">
                    404
                  </h1>

                  <p className="mt-4 text-lg font-semibold text-white/80">
                    Page Not Found
                  </p>

                  <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-white/40">
                    The page you are looking for does not
                    exist or may have been moved.
                  </p>

                  <Link
                    to="/"
                    className="mt-7 inline-flex items-center rounded-xl bg-linear-to-r from-violet-600 to-cyan-500 px-6 py-3 text-sm font-bold text-white transition hover:scale-[1.02]"
                  >
                    Back to Home
                  </Link>
                </div>
              </main>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default AppRoutes;