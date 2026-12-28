// import { Link } from "react-router-dom";
// import {
//   ArrowUpRight,
//   Clapperboard,
//   Github,
//   Instagram,
//   Linkedin,
//   Mail,
//   Sparkles,
//   Twitter,
//   Youtube,
// } from "lucide-react";

// function Footer() {
//   const productLinks = [
//     { name: "Create Video", path: "/create" },
//     { name: "Templates", path: "/templates" },
//     { name: "Dashboard", path: "/dashboard" },
//     { name: "Projects", path: "/projects" },
//     { name: "Pricing", path: "/pricing" },
//   ];

//   const companyLinks = [
//     { name: "About", path: "/" },
//     { name: "Contact", path: "/" },
//     { name: "Careers", path: "/" },
//   ];

//   const resourceLinks = [
//     { name: "Help Center", path: "/" },
//     { name: "Documentation", path: "/" },
//     { name: "AI Guides", path: "/" },
//   ];

//   const legalLinks = [
//     { name: "Privacy Policy", path: "/" },
//     { name: "Terms of Service", path: "/" },
//     { name: "Cookie Policy", path: "/" },
//   ];

//   return (
//     <footer className="relative overflow-hidden border-t border-white/10 bg-[#030712] text-white">
//       {/* Background Glow */}
//       <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-violet-600/10 blur-[120px]" />

//       <div className="pointer-events-none absolute -right-32 top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

//       <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         {/* ================= CTA ================= */}

//         <section className="border-b border-white/10 py-14 sm:py-16">
//           <div className="relative overflow-hidden rounded-3xl border border-violet-400/20 bg-linear-to-r from-violet-600/15 via-fuchsia-500/10 to-cyan-500/15 p-6 sm:p-10 lg:p-12">
//             {/* Decorative Glow */}
//             <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-violet-500/20 blur-[80px]" />

//             <div className="relative flex flex-col items-center justify-between gap-7 text-center md:flex-row md:text-left">
//               <div className="max-w-2xl">
//                 <div className="mb-3 flex items-center justify-center gap-2 md:justify-start">
//                   <Sparkles className="h-4 w-4 text-violet-300" />

//                   <span className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
//                     Create Without Limits
//                   </span>
//                 </div>

//                 <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
//                   Turn your ideas into{" "}
//                   <span className="bg-linear-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
//                     amazing videos.
//                   </span>
//                 </h2>

//                 <p className="mt-3 max-w-xl text-sm leading-6 text-white/45 sm:text-base">
//                   Create professional AI-powered videos from simple ideas,
//                   images, or scripts.
//                 </p>
//               </div>

//               <Link
//                 to="/create"
//                 className="group flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950 transition duration-300 hover:scale-[1.03] hover:bg-cyan-50 sm:px-6 sm:py-3.5"
//               >
//                 Start Creating

//                 <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
//               </Link>
//             </div>
//           </div>
//         </section>

//         {/* ================= MAIN FOOTER ================= */}

//         <section className="py-14 sm:py-16">
//           <div className="grid gap-12 lg:grid-cols-[1.5fr_2fr]">
//             {/* Brand */}

//             <div className="max-w-sm">
//               <Link to="/" className="inline-flex items-center gap-3">
//                 <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-violet-600 to-cyan-500 shadow-lg shadow-violet-950/30">
//                   <Clapperboard className="h-5 w-5" />
//                 </div>

//                 <div>
//                   <span className="block text-lg font-black tracking-tight">
//                     VISION
//                     <span className="text-violet-400">AI</span>
//                   </span>

//                   <span className="block text-[9px] font-semibold uppercase tracking-[0.25em] text-white/30">
//                     AI Video Studio
//                   </span>
//                 </div>
//               </Link>

//               <p className="mt-5 text-sm leading-6 text-white/40">
//                 Create, customize, and transform your ideas into professional
//                 videos with the power of artificial intelligence.
//               </p>

//               {/* Email */}

//               <a
//                 href="mailto:hello@visionai.com"
//                 className="mt-5 inline-flex items-center gap-2 text-sm text-white/45 transition hover:text-white"
//               >
//                 <Mail className="h-4 w-4 text-violet-400" />
//                 hello@visionai.com
//               </a>

//               {/* Socials */}

//               <div className="mt-6 flex items-center gap-2">
//                 <a
//                   href="#"
//                   aria-label="Twitter"
//                   className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/40 transition hover:border-violet-400/30 hover:bg-violet-500/10 hover:text-white"
//                 >
//                   <Twitter className="h-4 w-4" />
//                 </a>

//                 <a
//                   href="#"
//                   aria-label="Instagram"
//                   className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/40 transition hover:border-fuchsia-400/30 hover:bg-fuchsia-500/10 hover:text-white"
//                 >
//                   <Instagram className="h-4 w-4" />
//                 </a>

//                 <a
//                   href="#"
//                   aria-label="YouTube"
//                   className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/40 transition hover:border-red-400/30 hover:bg-red-500/10 hover:text-white"
//                 >
//                   <Youtube className="h-4 w-4" />
//                 </a>

//                 <a
//                   href="#"
//                   aria-label="GitHub"
//                   className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/40 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
//                 >
//                   <Github className="h-4 w-4" />
//                 </a>

//                 <a
//                   href="#"
//                   aria-label="LinkedIn"
//                   className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/40 transition hover:border-cyan-400/30 hover:bg-cyan-500/10 hover:text-white"
//                 >
//                   <Linkedin className="h-4 w-4" />
//                 </a>
//               </div>
//             </div>

//             {/* Links */}

//             <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
//               {/* Product */}

//               <div>
//                 <h3 className="text-sm font-semibold text-white">
//                   Product
//                 </h3>

//                 <ul className="mt-5 space-y-3">
//                   {productLinks.map((link) => (
//                     <li key={link.name}>
//                       <Link
//                         to={link.path}
//                         className="text-xs text-white/40 transition hover:text-white sm:text-sm"
//                       >
//                         {link.name}
//                       </Link>
//                     </li>
//                   ))}
//                 </ul>
//               </div>

//               {/* Company */}

//               <div>
//                 <h3 className="text-sm font-semibold text-white">
//                   Company
//                 </h3>

//                 <ul className="mt-5 space-y-3">
//                   {companyLinks.map((link) => (
//                     <li key={link.name}>
//                       <Link
//                         to={link.path}
//                         className="text-xs text-white/40 transition hover:text-white sm:text-sm"
//                       >
//                         {link.name}
//                       </Link>
//                     </li>
//                   ))}
//                 </ul>
//               </div>

//               {/* Resources */}

//               <div>
//                 <h3 className="text-sm font-semibold text-white">
//                   Resources
//                 </h3>

//                 <ul className="mt-5 space-y-3">
//                   {resourceLinks.map((link) => (
//                     <li key={link.name}>
//                       <Link
//                         to={link.path}
//                         className="text-xs text-white/40 transition hover:text-white sm:text-sm"
//                       >
//                         {link.name}
//                       </Link>
//                     </li>
//                   ))}
//                 </ul>
//               </div>

//               {/* Legal */}

//               <div>
//                 <h3 className="text-sm font-semibold text-white">
//                   Legal
//                 </h3>

//                 <ul className="mt-5 space-y-3">
//                   {legalLinks.map((link) => (
//                     <li key={link.name}>
//                       <Link
//                         to={link.path}
//                         className="text-xs text-white/40 transition hover:text-white sm:text-sm"
//                       >
//                         {link.name}
//                       </Link>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* ================= BOTTOM BAR ================= */}

//         <section className="flex flex-col gap-4 border-t border-white/10 py-6 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
//           <p className="text-xs text-white/30">
//             © 2026 VisionAI. All rights reserved.
//           </p>

//           <div className="flex items-center justify-center gap-2 text-xs text-white/25 sm:justify-end">
//             <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />

//             AI Video Studio
//           </div>
//         </section>
//       </div>
//     </footer>
//   );
// }

// export default Footer;
import {
Sparkles,
ArrowUp,
Mail,
Heart,
} from "lucide-react";

import {
FaGithub,
FaTwitter,
FaInstagram,
FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
const scrollToTop = () => {
window.scrollTo({
top: 0,
behavior: "smooth",
});
};

return ( <footer className="relative overflow-hidden border-t border-white/10 bg-slate-950">
{/* Background Glow */} <div className="pointer-events-none absolute left-1/4 top-0 h-64 w-64 rounded-full bg-violet-600/10 blur-[120px]" />


  <div className="pointer-events-none absolute right-1/4 top-0 h-64 w-64 rounded-full bg-cyan-500/5 blur-[120px]" />

  <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    {/* Main Footer */}
    <div className="grid gap-10 py-14 sm:py-16 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-12">

      {/* Brand */}
      <div className="max-w-sm">
        <a href="/" className="group inline-flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/20 bg-linear-to-br from-violet-600/20 to-cyan-500/10 text-violet-300 transition-all duration-300 group-hover:scale-105 group-hover:border-violet-400/40">
            <Sparkles className="h-5 w-5" />
          </div>

          <div>
            <span className="block text-lg font-bold text-white">
              Vision<span className="text-violet-400">AI</span>
            </span>

            <span className="text-[10px] uppercase tracking-[0.2em] text-slate-600">
              AI Video Studio
            </span>
          </div>
        </a>

        <p className="mt-5 text-sm leading-7 text-slate-400">
          Turn your ideas into engaging videos with the power of AI.
          Create, experiment, and bring your vision to life from one
          intelligent creative workspace.
        </p>

        {/* Social Links */}
        <div className="mt-6 flex items-center gap-3">
          <a
            href="#"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-all duration-300 hover:border-violet-400/30 hover:bg-violet-500/10 hover:text-white"
          >
            <FaGithub className="h-4 w-4" />
          </a>

          <a
            href="#"
            aria-label="Twitter"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-all duration-300 hover:border-violet-400/30 hover:bg-violet-500/10 hover:text-white"
          >
            <FaTwitter className="h-4 w-4" />
          </a>

          <a
            href="#"
            aria-label="Instagram"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-all duration-300 hover:border-violet-400/30 hover:bg-violet-500/10 hover:text-white"
          >
            <FaInstagram className="h-4 w-4" />
          </a>

          <a
            href="#"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-all duration-300 hover:border-violet-400/30 hover:bg-violet-500/10 hover:text-white"
          >
            <FaLinkedinIn className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Product */}
      <div>
        <h3 className="text-sm font-semibold text-white">
          Product
        </h3>

        <ul className="mt-5 space-y-3">
          <li>
            <a
              href="/create"
              className="text-sm text-slate-500 transition-colors hover:text-violet-300"
            >
              Create Video
            </a>
          </li>

          <li>
            <a
              href="/templates"
              className="text-sm text-slate-500 transition-colors hover:text-violet-300"
            >
              Templates
            </a>
          </li>

          <li>
            <a
              href="/projects"
              className="text-sm text-slate-500 transition-colors hover:text-violet-300"
            >
              My Projects
            </a>
          </li>

          <li>
            <a
              href="/pricing"
              className="text-sm text-slate-500 transition-colors hover:text-violet-300"
            >
              Pricing
            </a>
          </li>
        </ul>
      </div>

      {/* Resources */}
      <div>
        <h3 className="text-sm font-semibold text-white">
          Resources
        </h3>

        <ul className="mt-5 space-y-3">
          <li>
            <a
              href="#features"
              className="text-sm text-slate-500 transition-colors hover:text-violet-300"
            >
              Features
            </a>
          </li>

          <li>
            <a
              href="#how-it-works"
              className="text-sm text-slate-500 transition-colors hover:text-violet-300"
            >
              How It Works
            </a>
          </li>

          <li>
            <a
              href="#why-vision-ai"
              className="text-sm text-slate-500 transition-colors hover:text-violet-300"
            >
              Why Vision AI
            </a>
          </li>

          <li>
            <a
              href="/login"
              className="text-sm text-slate-500 transition-colors hover:text-violet-300"
            >
              Sign In
            </a>
          </li>
        </ul>
      </div>

      {/* Contact */}
      <div>
        <h3 className="text-sm font-semibold text-white">
          Stay Connected
        </h3>

        <p className="mt-5 text-sm leading-6 text-slate-500">
          Have an idea or want to learn more about Vision AI?
        </p>

        <a
          href="mailto:hello@visionai.com"
          className="mt-4 inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-violet-300"
        >
          <Mail className="h-4 w-4" />
          hello@visionai.com
        </a>

        {/* Mini CTA */}
        <a
          href="/create"
          className="mt-6 inline-flex items-center gap-2 rounded-lg border border-violet-400/20 bg-violet-500/10 px-4 py-2.5 text-xs font-semibold text-violet-300 transition-all duration-300 hover:border-violet-400/40 hover:bg-violet-500/20 hover:text-white"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Start Creating
        </a>
      </div>
    </div>

    {/* Bottom Bar */}
    <div className="flex flex-col gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-center text-xs text-slate-600 sm:text-left">
        © {new Date().getFullYear()} Vision AI. All rights reserved.
      </p>

      <div className="flex items-center justify-center gap-5 text-xs text-slate-600">
        <a
          href="#"
          className="transition-colors hover:text-slate-300"
        >
          Privacy
        </a>

        <a
          href="#"
          className="transition-colors hover:text-slate-300"
        >
          Terms
        </a>

        <span className="hidden h-3 w-px bg-white/10 sm:block" />

        <span className="flex items-center gap-1">
          Made with
          <Heart className="h-3 w-3 fill-current text-violet-400" />
          AI
        </span>
      </div>

      {/* Back To Top */}
      <button
        onClick={scrollToTop}
        aria-label="Back to top"
        className="mx-auto flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-500 transition-all duration-300 hover:border-violet-400/30 hover:bg-violet-500/10 hover:text-white sm:mx-0"
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </div>
  </div>
</footer>


);
};

export default Footer;
