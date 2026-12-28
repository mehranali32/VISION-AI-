import { FolderOpen, Plus, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

function Projects() {
  return (
    <main className="min-h-screen bg-linear-to-br from-slate-950 via-violet-950/20 to-slate-950 px-6 pt-32 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
              Your Workspace
            </p>

            <h1 className="text-4xl font-bold md:text-6xl">
              My{" "}
              <span className="bg-linear-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                Projects
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-white/60">
              Manage all your AI-generated videos and creative projects in one
              place.
            </p>
          </div>

          <Link
            to="/create"
            className="flex w-fit items-center gap-2 rounded-xl bg-linear-to-r from-violet-600 to-cyan-500 px-5 py-3 font-semibold shadow-lg shadow-violet-950/30 transition hover:scale-[1.02]"
          >
            <Plus className="h-5 w-5" />
            New Project
          </Link>
        </div>

        {/* Empty State */}
        <div className="mt-12 flex min-h-[400px] flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-white/5 px-6 text-center backdrop-blur-xl">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-violet-500/10">
            <FolderOpen className="h-10 w-10 text-violet-400" />
          </div>

          <h2 className="mt-6 text-2xl font-bold">
            No projects yet
          </h2>

          <p className="mt-3 max-w-md text-white/50">
            Your AI video projects will appear here once you create your first
            video.
          </p>

          <Link
            to="/create"
            className="mt-7 flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-50"
          >
            <Sparkles className="h-5 w-5" />
            Create Your First Video
          </Link>
        </div>
      </div>
    </main>
  );
}

export default Projects;